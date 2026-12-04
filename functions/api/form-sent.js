// Counts contact-form sends so they can be compared with what reaches info@
// (Google Admin > Reporting > Email log search). Stores ONLY the time a form
// was sent: no names, emails, messages, IP addresses or browser details.
// The form itself still goes straight to Web3Forms; this never touches it.
// D1 database: sunbright-form-count, bound as FORM_COUNT (Production + Preview).
//
// Reading the count (2026-12-03): GET answers ONLY when the request carries the
// secret key in the X-Count-Key header (Pages secret FORM_COUNT_KEY, Production).
// The HIM Center's local server is the one caller. Without the key, or with a
// wrong one, GET answers "Not found" exactly like before, so the address looks
// the same as it always did to anyone else. It returns numbers only.

const ALLOWED_HOSTS = new Set([
  'www.sunbrightrecovery.org',
  'sunbrightrecovery.org',
]);

const TZ = 'America/Los_Angeles';

function allowedOrigin(request) {
  const origin = request.headers.get('Origin') || request.headers.get('Referer') || '';
  try {
    const host = new URL(origin).hostname;
    return ALLOWED_HOSTS.has(host) || host.endsWith('.sunbright-recovery.pages.dev') || host === 'sunbright-recovery.pages.dev';
  } catch {
    return false;
  }
}

function notFound() {
  return new Response('Not found', { status: 404 });
}

export async function onRequestPost({ request, env }) {
  // Always answer 204 so this can never get in the way of the form.
  try {
    if (allowedOrigin(request) && env.FORM_COUNT) {
      await env.FORM_COUNT
        .prepare('INSERT INTO form_sends (at) VALUES (?)')
        .bind(new Date().toISOString())
        .run();
    }
  } catch {
    // ignore: counting is best-effort
  }
  return new Response(null, { status: 204 });
}

// Constant-time key check: hash both sides, then compare the hashes.
async function keyMatches(given, expected) {
  if (!given || !expected) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(given)),
    crypto.subtle.digest('SHA-256', enc.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

// Pacific calendar parts of an instant.
function pacificParts(date) {
  const parts = {};
  new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
  }).formatToParts(date).forEach((p) => { parts[p.type] = p.value; });
  return parts;
}

// The UTC instant of Pacific midnight on y-m-d (PST is UTC-8, PDT is UTC-7).
function pacificMidnight(y0, m0, d0) {
  const base = new Date(Date.UTC(y0, m0 - 1, d0));   // rolls d0 <= 0 back into the previous month
  const y = base.getUTCFullYear(), m = base.getUTCMonth() + 1, d = base.getUTCDate();
  for (const offset of [8, 7]) {
    const t = new Date(Date.UTC(y, m - 1, d, offset));
    const p = pacificParts(t);
    if (p.hour === '00' && Number(p.day) === d) return t;
  }
  return new Date(Date.UTC(y, m - 1, d, 8));
}

export async function onRequestGet({ request, env }) {
  if (!env.FORM_COUNT || !(await keyMatches(request.headers.get('X-Count-Key'), env.FORM_COUNT_KEY))) {
    return notFound();
  }
  const now = new Date();
  const p = pacificParts(now);
  const y = Number(p.year), m = Number(p.month), d = Number(p.day);
  const today = pacificMidnight(y, m, d);
  const week = pacificMidnight(y, m, d - 6);   // today + the 6 days before it
  const month = pacificMidnight(y, m, 1);
  const row = await env.FORM_COUNT
    .prepare(`SELECT COUNT(*) AS total,
                     SUM(at >= ?1) AS today,
                     SUM(at >= ?2) AS last7,
                     SUM(at >= ?3) AS month,
                     MIN(at) AS first,
                     MAX(at) AS last
              FROM form_sends`)
    .bind(today.toISOString(), week.toISOString(), month.toISOString())
    .first();
  const body = {
    today: row.today || 0,
    last7: row.last7 || 0,
    month: row.month || 0,
    total: row.total || 0,
    first: row.first || null,
    last: row.last || null,
    asOf: now.toISOString(),
    timeZone: TZ,
  };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// Every other method (and anyone without the key) just gets "Not found".
export function onRequest() {
  return notFound();
}
