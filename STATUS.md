# Sunbright Recovery — Build Status

> **Last updated:** 2026-06-27 — 🟢 **LIVE** at https://www.sunbrightrecovery.org
> **For:** Any Claude session picking this up. Read this FIRST before making changes.

---

## What this project is

The **live** community / pre-licensing site for **Sunbright Recovery Center** — a 16-bed co-ed residential addiction recovery facility in Red Bluff, CA. The building is **fully built and finished**; they're in the **equipping/preparing-to-open phase**. **Went live 2026-06-27** at **https://www.sunbrightrecovery.org** (community pages only — the full clinical site stays hidden until licensed).

- **Org:** 501(c)(3) nonprofit — **APPROVED** by IRS 2026-07-27 (effective 2026-05-23), EIN 42-2737546, public charity 509(a)(2), donations tax-deductible. Letter on file at `C:\Users\kandy\REHAB CENTER\IRS 501 C3.pdf`.
- **License wording confirmed by Kandy 2026-11-26:** "the license is approved, we are just waiting for the site visit to finalize." Keep the live "Our License Has Been Approved" wording (homepage, `SiteSchema.astro`, `llms.txt`). For the record: Linda's 2026-11-17 email to billing@ ("DHCS license Number") phrased it as "We are not approved. Our application was." — DHCS notice: license 520004AN application approved, site visit may be required before it becomes valid. Kandy has made the call; don't reopen it unless Linda sends new wording.
- **License (Kandy, 2026-11-25):** approved and almost finalized — "a few more steps" before opening. **Not final yet: the hidden `_` clinical pages stay hidden until Kandy says so.** Homepage "News, Updates & Upcoming Events" got a "NEW — Our License Has Been Approved" item on 2026-11-25 (SBR-42), in Kandy's wording; no agency or date is named because we have no document for it. Still saying licensing is in process, to update once Kandy says what steps remain: homepage FAQ "When will Sunbright open?", `about.astro`, `get-involved.astro`.
- **DHCS site inspection passed 2026-12-03 — license-fee appeal (drafted 2026-12-06, from Linda's Messenger note to Kandy):** Linda's words: "SRC passed our DHCS department of health care services on site inspection on 12/3. We need $10,304 to pay the remaining fees to obtain our state license." Homepage news item "DHCS On-Site Inspection Completed" (Kandy, 2026-12-06: do not say "we passed our inspection", keep the wording formal, and no "successfully" in the homepage item's title; the body text keeps "successfully completed") replaces the "Our License Has Been Approved" item and links to `/get-involved#license-fees`, a "Licensing Update" card (`.need-card`) above the payment methods. The homepage item is styled as a featured gold card (`.ev-feature`: "Licensing Update" label, $10,304 box, button) because Kandy wanted it to stand out like the Get Involved card. The $10,304 figure appears in the homepage item (text and amount box) and in the Get Involved card (text and amount box). **Once the fees are paid: remove the Get Involved card, and reword the news item and drop its `ev-feature` class and amount row.** No amount-raised figure is shown because we have no source for one. Not changed: the FAQ, `about.astro`, the `.dn-note` on get-involved, `SiteSchema.astro` and `llms.txt` still describe licensing as approved / in process.
- **Phone (everywhere):** **(530) 513-4294** — the main SRC line. Set 2026-09-18 per Faith ODell (SBR-33), replacing Faith's personal cell (530) 727-2211 on the live site and the retired PHW number (530) 528-2342 in the hidden clinical files. **Neither old number appears anywhere in the repo now — do not reintroduce either.**
  - **One exception (Kandy, 2026-12-14):** the gala card on `/events` (`#gala`) lists Faith's cell **(530) 727-2211** under "Ticket Inquiries & Table Reservations" because Faith's final Heart of Recovery Gala flyer does. Kandy asked for it. Leave it there; keep 513-4294 everywhere else.
- **Email:** info@sunbrightrecovery.org (Google Workspace)
- **Address:** 22425 Sunbright Ave, Red Bluff, CA 96080
- **Domain:** sunbrightrecovery.**org** (NOT .com — flyer shows .com but client confirmed .org)
- **Founder:** Linda Spyres, LCSW, LAADC-CA · 20+ years in addiction treatment
- **Currently:** Private pay only. Insurance credentialing in progress (commercial + government). **Never write "Medi-Cal accepted" or any specific insurer as accepted** — use language like "Insurance Network Expanding."

---

## ⚠️ WHICH PAGES ARE LIVE (read this first)

At the 2026-06-27 launch the homepage became the root: the old `community.astro` was
**renamed to `src/pages/index.astro`** and serves cleanly at `/` (no more `/community` in the
URL). **Edit `index.astro` for any homepage work.**

**Live, deployed (10 — `npm run build` must say 10, or 11 with `404.astro` once the seo/ai-search-readiness PR merges):** `index.astro` (homepage), `about.astro`, `events.astro`,
`get-involved.astro`, `contact.astro`, `client-rights.astro`, `workplace-safety.astro`, `privacy-policy.astro` (added 2026-11-05, SBR-38), `first-14-days.astro` (added 2026-11-16), plus `thank-you.astro` (post-form confirmation, noindex).

**Privacy Policy (`/privacy-policy`, SBR-38, 2026-11-05):** website-only policy adapted from phwcare.com/privacy-policy. Footer legal links (Kandy, 2026-11-05, SBR-39): in the brand column under the social icons + 501(c)(3) Letter, two lines — **Client Rights & Grievances**, then **IIPP | Privacy Policy** (`.f-legal`). Removed from the bottom © line. `thank-you` now uses the same full main footer as every other page (Kandy: "just use the main global footer"). PHW's SMS opt-out, "HIPAA-compliant systems" and BAA claims were left out on purpose (not true for Sunbright's site). Health records point to the Notice of Privacy Practices PDF.

**Linda's 2026-11-14 "updates to website" email — First 14 Days page and IIPP both PUBLISHED 2026-11-16 after Kandy previewed and approved each:**
- `/first-14-days` — new page "Your First 14 Days at Sunbright" (the 14-day blackout policy). Text is Linda's *Website Text - 14-Day Blackout Period* doc **verbatim**. Same plain, low-key treatment as `/client-rights`; footer link **"First 14 Days Policy"** added to `.f-legal` on every live page, between Client Rights and IIPP. Build count is now **10**.
  - The text is present tense ("when someone starts residential treatment…") while the facility is still unlicensed. Kandy previewed it and approved publishing as-is (2026-11-16). Linda's doc was headed "draft for your review" — if she sends revised wording, replace it verbatim.
- IIPP (`/workplace-safety` + PDF) — ✅ **PUBLISHED 2026-11-16** (PR #7). Linda's revised SRC-SAF-009: adds "Program Manager, or Designee" beside the Clinical Director throughout, and "SRC keeps all training records at least 7 years". Page text and PDF (converted from her .docx with Word) match her document exactly. Kandy's call: publish it **as Linda gave it**, including its version block (Version 1, effective January 1, 2027, approved 9/28/2026) even though the previous live copy said Version 2, effective October 1, 2026. Don't "correct" the version unless Linda sends a new document.
- Client Bill of Rights PDF — **NOT swapped.** The file Linda sent has the same wording as the posted one, but its footers read "Page 1 of 3 / 2 of 3" and the file only has 2 pages (page 3 is missing). Re-checked word by word 2026-11-16: all 1,242 words on pages 1–2 are identical apart from that page count — same Version 2 / Effective October 1, 2026, no doctor's name, no new text. Anything she added would be on the missing page 3. Ask Linda for the complete file, or whether page 3 is the signature page and is meant to be left off the web copy.
- Team / About items from the same email — not started, waiting on Linda: Dr. Banani as Medical Director (approved to list; photo + bio coming), Kandy as Billing Specialist, Lu Parish tribute (designed and built the building; photos of her paintings coming). **Max Parish (Substance Use Counselor) must NOT be listed until he approves.**

**Compliance pages (added 2026-10-23, from Linda's 2026-09-26 "Website" email):**
- `/client-rights` — page title "Client Bill of Rights & Grievances"; footer + contact-form links read **"Client Rights"** (Kandy, 2026-10-23). Text is Linda's *Website Text* doc **verbatim** (required by CA H&SC §11857.2 / SB 349) — don't rewrite it. Links 3 PDFs in `public/docs/`: Client Bill of Rights, Client Grievance Form, Notice of Privacy Practices.
- `/workplace-safety` — the staff IIPP (`public/docs/sunbright-injury-illness-prevention-program.pdf`). Kept separate from client documents on purpose.
- Kandy wants both **low-key**: plain styling, linked only from the small footer legal links on every page (and the contact-form note). Don't promote them in the nav or on the homepage.
- **Never add an online grievance form or "submit grievance" email button** — grievances contain PHI (HIPAA / 42 CFR Part 2). The line under the contact form ("Please do not include health or treatment information…") must stay.
- New footer links must be added to every live page's footer by hand — each page carries its own footer.

**Hidden — NOT deployed** (underscore-prefixed so Astro never builds them; preserved in the
repo for the future *licensed* full-site launch): `_index-full.astro` (old official homepage),
`_index-v2.astro`, `_design-preview.astro`, `_design-preview-v5.astro`,
`_design-preview-no-greenery.astro`, `_admissions-preview.astro`. **To bring the full clinical
site live later, drop the `_` prefix** (and review noindex/links first). These hidden files now
carry the same main line as the live pages, **(530) 513-4294** (swapped 2026-09-18, SBR-33), so
bringing them live later cannot resurface an old number.

## AI search / SEO readiness (branch `seo/ai-search-readiness`, 2026-11-25, NOT merged)

Draft PR, waiting on Kandy's approval. Adds: `<link rel="canonical">` (trailing-slash URLs, matching the sitemap) and trailing-slash `og:url` on all 9 indexable pages; site-wide JSON-LD via `src/components/SiteSchema.astro` (NGO + WebSite, plus FAQPage on the homepage built from the visible FAQ text); `public/llms.txt`; a real `src/pages/404.astro` (unknown URLs were returning the homepage with 200).
- The live robots.txt is Cloudflare's **managed robots.txt** prepended to `public/robots.txt`. It blocks training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot…). Search crawlers (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot) are not named, so they fall under `User-agent: * Allow: /`. Changing the training blocks is a Cloudflare dashboard setting, not a repo change.
- `src/schema/organization.ts` / `templates/organization.json` are NOT used by any live page. They point at `sunbrightrecovery.com` and list Medi-Cal/Medicare, IOP/PHP and sober living. Don't wire them in before licensing.

## 🚀 Post-launch open items (tracked in Jira — project **SBR**)

Launched 2026-06-27. og/sitemap/robots/canonical already flipped to `www.sunbrightrecovery.org`. Remaining work is ticketed:

- **[SBR-18] Domain redirects** — bare `sunbrightrecovery.org` + the `.com` still need to redirect to `www`. *(Update 2026-11-26: the bare .org redirect is done; Kandy says the .com is **not** moving to Cloudflare, so the Cloudflare plan below no longer applies to it.)* Both are HostGator **DNS-only** (no hosting, no Forwarding tool), so the fix is moving each domain's DNS to **Cloudflare**, then add as Pages custom domains / 301 to www. **Preserve email** (Google Workspace MX → `aspmx.l.google.com` + SPF/DKIM/DMARC) before any nameserver switch.
- **[SBR-19] Contact-form email** — decide which inbox web3forms submissions go to + set the access key.
- **[SBR-20] Mailing list** — the *"Get notified about events or updates"* form option has **no real list behind it yet** (Mailchimp/Brevo).
- **[SBR-21] Facebook feed** — add a "Latest from Facebook" widget on `/events` (3rd-party, since Meta killed the native embed).

## Where things live

| Asset | Path |
|---|---|
| **LIVE homepage (edit this)** | `src/pages/index.astro` (the renamed community page, served at `/`) |
| Live subpages | `about.astro`, `events.astro`, `get-involved.astro`, `contact.astro`, `thank-you.astro` |
| Hidden full clinical site + snapshots (underscore = NOT deployed) | `_index-full.astro`, `_index-v2.astro`, `_design-preview.astro`, `_design-preview-v5.astro`, `_design-preview-no-greenery.astro`, `_admissions-preview.astro` |
| All photos | `public/images/` |
| Logo | `public/logo.png` |
| Strategy docs | `STRATEGY.md`, `BRAND_VOICE.md`, `SITE.md`, `NEXT_STEPS.md`, `CLAUDE.md` |
| Reserved nonprofit content (for future about/donate page) | `content/page-briefs/nonprofit-content-for-about-or-donate-page.md` |
| Repo on GitHub | https://github.com/KandyPhoenix/Sunbright-Recovery |
| Live URL | **https://www.sunbrightrecovery.org** (Cloudflare Pages; `sunbright-recovery.pages.dev` still works) |

---

## Tech stack

- **Astro 4.x** + Tailwind (Tailwind used in `index.astro` only; `design-preview.astro` uses inline `<style>`)
- **Cloudflare Pages** auto-deploys on push to `main`
- Build: `npm run build`
- Dev: `npm run dev` (port 4321)

---

## Launch config (live as of 2026-06-27)

- **Canonical address:** `https://www.sunbrightrecovery.org` (primary). Bare `sunbrightrecovery.org` **301-redirects to www** (Cloudflare Redirect Rule, path-preserving) — ✅ live. **`sunbrightrecovery.com` still pending** (SBR-18) — and it is staying on HostGator DNS, not moving to Cloudflare (Kandy, 2026-11-26), so any redirect has to be done in HostGator.
- **DNS:** `sunbrightrecovery.org` is **registered at HostGator but its DNS is now on Cloudflare** (nameservers `leanna/bruce.ns.cloudflare.com`) — that's what made the bare-domain redirect possible. Email = **Google Workspace** (Gmail MX preserved through the move). **SPF + DMARC** TXT records added ✅; **DKIM still to do** (SBR-22, needs Google admin). The `.com` is still on HostGator DNS.
- **Mail records fixed 2026-11-26 (Kandy asked, after PMSEO's form emails were found to be quarantined).** One of the five Google MX records read `alt2.aspmx.l.google.co` (missing the "m"; the host does not exist) and all five had priority 0. Fixed in Cloudflare to Google's standard set: `aspmx` 1, `alt1`/`alt2` 5, `alt3`/`alt4` 10, verified through Google and Cloudflare DNS. Current state: MX ✅, SPF `v=spf1 include:_spf.google.com ~all` ✅ (leave `~all`), DMARC `p=none` (monitor only; move to quarantine only after DKIM passes), **DKIM missing** (needs a Sunbright Workspace super-admin sign-in at admin.google.com: Gmail → Authenticate email → 2048-bit key, selector `google` → add TXT in Cloudflare → Start authentication). `sunbrightrecovery.com` has no mail protection records (SPF `-all`, `_dmarc p=reject`, null MX) — do with SBR-18.
- **Contact form path:** `/contact` posts straight to Web3Forms (no script), which shows `/thank-you` as soon as it accepts the post, whether or not the email arrives. No copy is kept on our side and the site has no analytics tag, so a silent failure would not show anywhere. Web3Forms login is Kandy's Google account (verified with kandy@phwcare.com 2026-06-17); recipient set to info@ per SBR-19, not yet re-checked in the dashboard.
- **Form-send counter (live 2026-11-26, PR #18).** Hidden: nothing shows on any page; `GET /api/form-sent` answers 404 to anyone without the key. **Live count in the HIM Center (2026-12-03):** GET with header `X-Count-Key` = Pages secret `FORM_COUNT_KEY` (Production) returns numbers only (`today`, `last7`, `month`, `total`, `first`, `last`; days in Pacific time). The only caller is the HIM Center server (`GitHub/phw-rcm-command-center/phw_server.py`, route `/sb-form-count`, 60 s cache), which reads the key from `C:/Users/kandy/Work/config/sunbright-form-count-key.txt` (never in any repo). The Sunbright side of the HIM Center shows it in a "Website form sends" card on Today. To change the key: write a new one to that file, pipe it to `npx wrangler pages secret put FORM_COUNT_KEY --project-name sunbright-recovery`, then redeploy. On Send, `contact.astro` fires `navigator.sendBeacon('/api/form-sent')` (skipped if the honeypot is ticked); `functions/api/form-sent.js` stores **only the timestamp** (UTC) in D1 database `sunbright-form-count` (id `600ad74f-ec80-4890-b68f-245715213b10`, table `form_sends(id, at)`, binding `FORM_COUNT` on Production + Preview). Only counts POSTs from sunbrightrecovery.org / the pages.dev previews; always returns 204 so it can't block the form. Kandy: no privacy-policy change (nothing personal is recorded). Started at 0 on 2026-11-26 after test rows were deleted.
  - **Monthly check (do at least every 30 days; the email log only lists ~30 days):** (1) count sends: `SELECT substr(at,1,10) AS day, COUNT(*) FROM form_sends WHERE at >= '<start>' GROUP BY day` (Cloudflare D1 console or MCP); (2) Google Admin (Brave, billing@) → Reporting → Email log search → Custom, same dates, Subject `Sunbright Inquiry` → count delivered to info@. Email log shows GMT-6, D1 is UTC. Sends > deliveries = forms being lost: check Web3Forms (Kandy's Google login, kandy@phwcare.com). More deliveries than sends is normal (some browsers or ad blockers stop the counter ping); only sends > deliveries is a warning. Compare totals, not single minutes.
- **DKIM turned on 2026-11-26** ✅ (Kandy signed in to Google Admin as billing@, which is a Workspace super admin). 2048-bit key, selector `google`, TXT `google._domainkey` added in Cloudflare, "Start authentication" clicked; Admin shows "Authenticating email with DKIM." Verified with a test from billing@ to Kandy@PhoenixMethodSEO.com: Microsoft reported spf=pass, dkim=pass (d=sunbrightrecovery.org, s=google), dmarc=pass, spam score 1.
- **Delivery tests 2026-11-26** ✅: test emails from Kandy's PMSEO and Gmail arrived in the billing@ inbox within seconds (not spam). The website contact form test reached the **info@ inbox** in 0.45 s per Admin → Reporting → Email log search (not spam, left unread). Email log search is the place to check form delivery from now on. info@ is in active use (sign-in codes, CA Secretary of State, staffing replies).
- billing@ has **no forwarding**; Hotmail pulls it in on its own (IMAP sync), so copies there can lag or stall. Check billing@ directly when something is urgent.
- **Next:** after ~2 weeks of clean mail, move DMARC from `p=none` to `p=quarantine`.
- **`sunbrightrecovery.com` stays at HostGator — not moving to Cloudflare (Kandy, 2026-11-26).** Email is only set up on the .org. Anti-spoofing added in HostGator DNS 2026-11-26: TXT `@` = `v=spf1 -all`, TXT `_dmarc` = `v=DMARC1; p=reject;`. Null MX skipped: HostGator's form won't take `.` as a mail server. Both records confirmed served by HostGator's nameserver (the SPF took ~30+ minutes to appear; DMARC was instant). The .com still shows HostGator's "under construction" page (no redirect to the .org).
- **Other Sunbright domains in HostGator (all parked "under construction", no email):** `sunbrightrecoverycenter.com`, `sunbrightrecoverycenter.org`, `sunbrightrecovery.online`, `sunbrightrecoverycenter.online`. All registered to Linda Spyres, renew 2027-05-24. **Same anti-spoofing added to all four 2026-11-26** (TXT `@` `v=spf1 -all`, TXT `_dmarc` `v=DMARC1; p=reject;`), confirmed served by HostGator's nameserver. If any of these domains ever gets email, remove/replace these two records first or its mail will be rejected.
- HostGator DNS form tip: the "Type" and "Refers to" dropdowns misfire on clicks; open them and use the arrow keys + Enter, then check the field before clicking Add.
- **Note:** CLAUDE.md says Astro 4.x, but the repo runs Astro 5.18.
- **robots.txt:** crawlable (`Allow: /`); hidden clinical paths + `/thank-you` are `Disallow`ed; `Sitemap:` → `www.sunbrightrecovery.org/sitemap-index.xml`.
- **Sitemap / canonical / og:** all → `https://www.sunbrightrecovery.org`. Sitemap filtered to the 5 indexable pages (homepage + about/events/get-involved/contact).
- **Astro `site`** = `https://www.sunbrightrecovery.org`.
- The full clinical site is kept out of the build entirely (underscore-prefixed) — review noindex + links before ever un-prefixing.

---

## What's done (homepage / design-preview)

### Section order (current)
1. **Nav** — Fixed/sticky, transparent over hero, becomes solid white on scroll (>20px). Logo turns white when transparent, full color when scrolled. CTA button is white over hero, navy when scrolled.
2. **Hero** — Navy sky background, sun graphic on right (cropped from logo, golden, scaled, positioned at translateX 95px). Headline "Recovery / Starts Here." CTAs: gold "Call (530) 513-4294" + "Start Admissions" ghost. Tagline below: "Completely private · HIPAA confidential · No commitment required"
3. **What to Know band** (navy) — 4 cards with gold circular icons: Personal & Connected (16-Bed Residential), 30/60/90 Days (Programs That Fit You), Men & Women (Co-Ed Residential), Red Bluff, CA (Serving Northern California)
4. **About** — Two-column. Left: "About Sunbright" eyebrow + "A place built for healing." headline + 2 paragraphs + small italic 501(c)(3) note + stats row (16 Residential Beds / Family Inclusive Care / 30/60/90 Day Programs). Right column: Linda's quote on softer navy gradient + "Healing Today. Hope for Tomorrow. Freedom for Life." tagline in lighter blue panel below. Card spans both grid rows.
5. **Programs** (soft gold-tinted background `#fef9ee` with gold accent divider bar at top) — 3 cards: Residential Rehab (with detox referral note), Outpatient (IOP), Sober Living & Aftercare
6. **Why Sunbright** (cream, editorial style with gold numerals 01/02/03) — Merged section combining old "Our Promise" + "Why Sunbright." Three pillars: Welcomed as you are, Evidence-based and holistic, You won't walk alone
7. **What We Treat** (gold-bg) — Headline "Addiction doesn't stand alone. Neither do you." + list of 6 conditions in Lora serif (Alcohol Use, Opioid Addiction, Stimulant Use, Co-Occurring, Relapse Prevention, Mental Health Support). Right card: friends-sunset.jpg (4 silhouetted figures arm-in-arm at sunset)
8. **A Day at Sunbright** (white) ⭐ NEW — 6 cards walking through a typical day: Morning Reflection → Group Therapy → 1-on-1 Counseling → Skills & Learning → Movement & Restoration → Community & Rest
9. **Your Journey** (navy) — 4-step admissions process: Call Us, Assessment, Plan Your Path (private pay + insurance network expanding language), Begin Recovery
10. **Get Involved / Donations** (cream) — Intro paragraph + tax-deductible note. 9 cards in 3 rows: Adopt a Space (Churches: Adopt a Room featured / Adopt a Bed / Adopt a Wing) · Most Needed (16 Mattresses / 20-30 Washable Chairs / Kitchen & Cookware) · Share Your Time (Lead a Class / Beautification & Outdoor / Cash & Gift Cards). Partners callout with "Start a Conversation →" button. Facility photo strip (4 photos: wide property + 3 interior). Dark CTA banner: "Donate or Volunteer" + "Explore Ways to Help"
11. **FAQ** (cream gradient) — Two-column. Left: heading + small "Still have questions?" card with navy "Send a Message" button to /contact. Right: 7 FAQ items including new "Do you provide medical detox?"
12. **Final CTA** (gold-pale) — "You don't have to figure this out alone." Navy phone CTA + outlined "Schedule a Tour"
13. **Footer** — Navy crisis bar: "Call us: (530) 513-4294 · Medical emergency: 911". SAMHSA referral as fine print above copyright. 4-column main footer: Brand (big white logo, tagline, description) · Programs/What We Treat · About · Get in Touch (yellow phone, email, address) + Payment. Footer titles have gold underline accents. Copyright: "© 2026 Sunbright Recovery Center · Site by Phoenix Method SEO" with Sunbright linked to /, Phoenix Method to https://phoenixmethodseo.com (gold hover).

### Major design decisions made
- **Brand palette:** Navy `#1a2e5a` + Gold `#c8900a` + Cream `#ede4d0` + warm whites. Logo navy + gold drove this.
- **Typography:** Lora serif for headings + emotional moments, Inter sans for body/UI, Dancing Script for accent/tagline lines.
- **Photos used:** All in `public/images/`. Key ones:
  - `phw-about-hero.jpg` — front entrance (used in About card previously, now in BG only)
  - `facility-wide.jpg` — full property wide shot (donations strip)
  - `facility-common-room.jpg`, `facility-interior.jpg`, `facility-tile.jpg` — interior construction shots
  - `friends-sunset.jpg` — current We Treat image (4 friends silhouetted at sunset)
  - Saved alternatives in folder: `support-adults.jpg`, `support-together.jpg`, `hands-horizontal-1/2/3.jpg`, `helping-hand-1/2.jpg`, `hope-sunrise.jpg`, `hug-for-hope.png`, `group-therapy-hands.png`
- **Phone CTAs:** 9 instances total. Industry standard for rehab.
- **Cost messaging:** NEVER promise free care. Approved phrasings:
  - "Private pay accepted today"
  - "Insurance network expanding"
  - "We're actively building our insurance network"
  - "Treatment isn't free, but we work hard to make it accessible"
  - DO NOT use: "Cost is never a barrier" or "Most insurances coming soon"

---

## What's pending (pre-launch)

### Must do before going live
- [ ] **Build linked pages** — many CTAs link to /admissions, /contact, /donate, /get-involved, /programs/*, /team, /tour, /faqs. Currently 404s. Either build them OR temporarily redirect to homepage.
- [ ] **Confirm "20+ years" language** with Linda (used in About paragraph + Linda's quote)
- [ ] **License the Unsplash photos** OR confirm all photos used have free-use rights (they should — all from Unsplash CC0)
- [ ] **Set up real domain** — Cloudflare Pages → sunbrightrecovery.org

### Optional / nice-to-have
- [ ] Add a Team preview section (Linda + Faith Odell, SUDRC)
- [ ] Testimonials/composite story (with disclaimer) — common on rehab sites
- [ ] More therapy modality detail beyond what's in "Why Sunbright"
- [ ] Crisis-moment messaging — 988 line for active crisis
- [ ] Replace facility construction photos with finished-room photos once available

### Style polish / iteration
- The "We Treat" image (friends-sunset) is current pick but user said "may need changing"
- Logo size / nav balance — currently 128px tall in 110px nav (overflow hidden)
- About card zoom — current scale(1.45) on facility image (which is now hidden since quote replaced it, but CSS still there)

---

## User preferences learned

- **Token efficiency matters** — batch operations, don't retry failed approaches
- **Honest messaging** > marketing fluff. Says it directly if something's misleading.
- **No "small"** when describing the facility (avoid "Small & Personal" → use "Personal & Connected")
- **No "home"** anywhere — use "center" (had us update 3 instances)
- **Faith-integrated, never required** is a key differentiator but should not dominate
- **Sunbright is a nonprofit** but the homepage should speak to CLIENTS not donors. Nonprofit case-making content reserved for future About/Donate pages.
- **Linda's presence** should be felt but not dominate. She's the founder, has 20+ years, but the org is bigger than her.
- **Never promise free care** but never scare people off about cost. "Call us — we'll talk through options."

---

## Recent commits (rough history)

- Recent: A Day at Sunbright section added, detox FAQ, About stat changed to Family Inclusive Care
- Friends-sunset image for We Treat
- Footer section titles got gold underline accents
- Why Sunbright + Our Promise merged into one editorial section
- Linda's quote moved into About (replacing building image card)
- Standalone quote section removed
- Programs section got soft gold tint to separate from About
- Nav: transparent over hero, white on scroll
- Insurance messaging cleaned up site-wide
- Phone CTAs reduced from 11 → 9 instances

---

## Workflow notes

- **All design iteration happens on `design-preview.astro`** — that's the live preview
- **Build + push pattern:** `cd C:/Users/kandy/Projects/Sunbright-Recovery && npm run build && git add -A && git commit -m "msg" && git push`
- Cloudflare auto-deploys on push to `main` — preview URL updates in ~30 seconds
- Don't use the Playwright MCP tool — it crashes context. Use direct tools.

---

## When in doubt

1. Read the user's most recent messages — they iterate fast and often have specific aesthetic preferences
2. Match what's already on the page (palette, type hierarchy, spacing patterns)
3. If you make a change that adds visual weight, look for somewhere else to remove it (the page is intentionally not getting longer)
4. **Ask before adding unsolicited features.** User has been clear they want to iterate methodically.
