const pptxgen = require('pptxgenjs');
const path = require('path');
const { applyTheme } = require('C:/Users/kandy/AppData/Roaming/Claude/local-agent-mode-sessions/skills-plugin/36136135-ecc3-4ddb-8298-d8bf65587d8e/28511e88-70d0-4fed-a30c-362b591ec136/skills/pptx/scripts/apply_theme.js');
const IMG = 'C:/Users/kandy/GitHub/Sunbright-Recovery/public/images/';
const QR = 'C:/Users/kandy/GitHub/Sunbright-Recovery/event-flyers/gala-2027/';
const OUT = process.argv[2];

const THEME = { name: 'Heart For Recovery', headFontFace: 'Cambria', bodyFontFace: 'Calibri',
  colors: { dk1:'2A1A1E', lt1:'FFFFFF', dk2:'4A0C18', lt2:'F7EEF0',
    accent1:'7A1426', accent2:'D9B25F', accent3:'1A2E5A', accent4:'B0182F', accent5:'8C6A2E', accent6:'6B7A8D',
    hlink:'7A1426', folHlink:'4A0C18' } };
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Heart For Recovery Gala'; pres.author = 'Sunbright Recovery Center';
const C = pres.SchemeColor;
const WINE=C.accent1, GOLD=C.accent2, DARK=C.text2, INK=C.text1, TINT=C.background2, WHITE=C.background1, MUTED=C.accent6;

// Layouts
pres.defineSlideMaster({ title:'DARK', background:{ color: DARK },
  objects:[ { placeholder:{ options:{ name:'title', type:'title', x:0.6, y:0.45, w:8.8, h:0.8, fontFace:THEME.headFontFace, fontSize:34, bold:true, color:WHITE, valign:'middle' }, text:'' } } ] });
pres.defineSlideMaster({ title:'LIGHT', background:{ color: WHITE },
  objects:[ { placeholder:{ options:{ name:'title', type:'title', x:0.6, y:0.35, w:8.8, h:0.75, fontFace:THEME.headFontFace, fontSize:32, bold:true, color:WINE, valign:'middle' }, text:'' } },
    { text:{ text:'Heart For Recovery Gala  ·  Sunbright Recovery Center', options:{ x:0.6, y:5.22, w:6, h:0.25, fontSize:10, color:MUTED, margin:0 } } } ],
  slideNumber:{ x:9.0, y:5.22, w:0.4, h:0.25, fontSize:10, color:MUTED, align:'right' } });
pres.defineSlideMaster({ title:'COVER', background:{ color: DARK }, objects:[] });

const heart = (s, x, y, size, color) => s.addText('♥', { x, y, w:size, h:size, fontSize:size*40, color, align:'center', valign:'middle', margin:0, isTextBox:true, objectName:'heart' });
const label = (s, t, x, y, w, color) => s.addText(t.toUpperCase(), { x, y, w, h:0.3, fontSize:12, bold:true, charSpacing:3, color, margin:0, isTextBox:true });
const shadow = () => ({ type:'outer', blur:6, offset:2, angle:90, color:'000000', opacity:0.18 });

// 1 Cover
pres.addSection({ title:'Welcome' });
let s = pres.addSlide({ masterName:'COVER', sectionTitle:'Welcome' });
s.addImage({ path:'logo-white.png', x:3.9, y:0.35, w:2.2, h:1.47, objectName:'logo' });
s.addText('Sunbright Recovery Center proudly presents', { x:1, y:1.95, w:8, h:0.35, fontSize:14, color:GOLD, bold:true, align:'center', charSpacing:2, isTextBox:true });
s.addText('Heart For Recovery Gala', { x:0.5, y:2.3, w:9, h:1.0, fontFace:'Cambria', fontSize:50, italic:true, bold:true, color:WHITE, align:'center', isTextBox:true });
s.addText('An Evening of Love, Hope, Healing & Community Support', { x:1, y:3.3, w:8, h:0.45, fontSize:18, color:WHITE, align:'center', isTextBox:true });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x:2.3, y:4.1, w:5.4, h:0.7, rectRadius:0.35, fill:{ color:WINE }, line:{ color:GOLD, width:1.5 } });
s.addText('Saturday, February 20, 2027  ·  Rolling Hills Casino, Corning', { x:2.3, y:4.1, w:5.4, h:0.7, fontSize:15, bold:true, color:WHITE, align:'center', valign:'middle', isTextBox:true });
s.addNotes('Title slide. Leave this up as guests arrive (doors open 4:00 PM).');

// 2 Schedule
s = pres.addSlide({ masterName:'DARK', sectionTitle:'Welcome' });
s.addText('Welcome — tonight\'s schedule', { placeholder:'title' });
const sched=[['4:00 PM','Doors Open & Social Hour'],['5:00 PM','Opening Introduction & Welcome, followed by Dinner Buffet'],['6:30 PM','Live Opportunity Drawing & Sponsor Recognition'],['8:00 PM','Evening Concludes']];
sched.forEach(([t,d],i)=>{ const x=0.6+i*2.25;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x, y:1.6, w:2.0, h:2.9, rectRadius:0.12, fill:{ color:WINE }, line:{ color:GOLD, width:1 }, shadow:shadow(), objectName:'sched-card-'+i });
  s.addShape(pres.shapes.OVAL,{ x:x+0.7, y:1.85, w:0.6, h:0.6, fill:{ color:GOLD }, line:{ type:'none' } });
  s.addText('♥',{ x:x+0.7, y:1.85, w:0.6, h:0.6, fontSize:20, color:WINE, align:'center', valign:'middle', margin:0, isTextBox:true });
  s.addText(t,{ x:x+0.1, y:2.6, w:1.8, h:0.5, fontFace:'Cambria', fontSize:22, bold:true, color:WHITE, align:'center', isTextBox:true });
  s.addText(d,{ x:x+0.15, y:3.1, w:1.7, h:1.25, fontSize:14, color:WHITE, align:'center', valign:'top', isTextBox:true });
});
s.addText('Rolling Hills Casino — Main Event Room  ·  2655 Everett Freeman Way, Corning, CA', { x:0.6, y:4.8, w:8.8, h:0.35, fontSize:12, color:GOLD, align:'center', isTextBox:true });
s.addNotes('Times are from the gala flyer.');

// 3 About
pres.addSection({ title:'Our Center' });
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Our Center' });
s.addText('A center built for healing', { placeholder:'title' });
s.addImage({ path:IMG+'facility-wide.jpg', x:0.6, y:1.25, w:4.2, h:3.7, sizing:{ type:'cover', w:4.2, h:3.7 }, rounding:false, objectName:'photo-exterior' });
s.addText('Sunbright is a 16-bed residential recovery center preparing to open in Red Bluff, built by people who have walked alongside recovery for more than twenty years.', { x:5.1, y:1.25, w:4.3, h:1.2, fontSize:15, color:INK, valign:'top', margin:0, isTextBox:true });
const stats=[['16','planned residential beds'],['30 · 60 · 90','day program lengths'],['Men & Women','co-ed residential care'],['Family','inclusive from day one']];
stats.forEach(([n,l],i)=>{ const x=5.1+(i%2)*2.2, y=2.6+Math.floor(i/2)*1.2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x, y, w:2.05, h:1.05, rectRadius:0.1, fill:{ color:TINT }, line:{ type:'none' }, objectName:'stat-'+i });
  s.addText(n,{ x:x+0.1, y:y+0.08, w:1.85, h:0.5, fontFace:'Cambria', fontSize:n.length>8?17:24, bold:true, color:WINE, margin:0, valign:'middle', isTextBox:true });
  s.addText(l,{ x:x+0.1, y:y+0.58, w:1.85, h:0.4, fontSize:12, color:INK, margin:0, valign:'top', isTextBox:true });
});
s.addNotes('Facts from sunbrightrecovery.org/about. The center is still awaiting its state license, so describe services as planned / preparing to open.');

// 4 Photos
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Our Center' });
s.addText('Ready and waiting in Red Bluff', { placeholder:'title' });
const ph=[['room-bedroom-1.jpg','Resident room'],['room-bedroom-2.jpg','Resident room'],['room-kitchen.jpg','Kitchen']];
ph.forEach(([f,c],i)=>{ const x=0.6+i*3.0;
  s.addImage({ path:IMG+f, x, y:1.3, w:2.8, h:3.3, sizing:{ type:'cover', w:2.8, h:3.3 }, objectName:'photo-'+i });
  s.addText(c,{ x, y:4.68, w:2.8, h:0.35, fontSize:13, bold:true, color:WINE, align:'center', isTextBox:true });
});
s.addNotes('Linda is gathering more photos — swap any of these for newer ones (right-click the picture > Change Picture).');

// 5 Milestones
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Our Center' });
s.addText('How far we have come', { placeholder:'title' });
const ms=[['May 23, 2026','501(c)(3) approved','IRS public charity status, effective this date'],['June 27, 2026','Silent Auction & Donation Drive','Our community showed up for recovery'],['Dec 3, 2026','DHCS on-site inspection','Successfully completed with the California Department of Health Care Services'],['Next','State license','Remaining licensing fees: $10,304']];
s.addShape(pres.shapes.LINE,{ x:0.9, y:2.35, w:8.2, h:0, line:{ color:GOLD, width:2 } });
ms.forEach(([d,t,b],i)=>{ const x=0.6+i*2.25, last=i===3;
  s.addShape(pres.shapes.OVAL,{ x:x+0.75, y:2.1, w:0.5, h:0.5, fill:{ color:last?GOLD:WINE }, line:{ color:WHITE, width:2 } });
  s.addText(d,{ x, y:2.75, w:2.0, h:0.4, fontFace:'Cambria', fontSize:17, bold:true, color:last?C.accent5:WINE, align:'center', isTextBox:true });
  s.addText(t,{ x, y:3.15, w:2.0, h:0.6, fontSize:15, bold:true, color:INK, align:'center', valign:'top', isTextBox:true });
  s.addText(b,{ x:x+0.05, y:3.75, w:1.9, h:1.1, fontSize:12, color:MUTED, align:'center', valign:'top', isTextBox:true });
});
s.addNotes('UPDATE BEFORE THE GALA: check the remaining licensing fee amount ($10,304 as of Dec 2026) and add the license date if it has come through.');

// 6 Founder
pres.addSection({ title:'Our People' });
s = pres.addSlide({ masterName:'DARK', sectionTitle:'Our People' });
s.addImage({ path:IMG+'linda-spyres.webp', x:0.6, y:0.6, w:2.9, h:4.35, sizing:{ type:'cover', w:2.9, h:4.35 }, objectName:'photo-linda' });
label(s,'Our Founder',3.95,0.75,5,GOLD);
s.addText('Linda Spyres, LCSW, LAADC-CA', { x:3.95, y:1.05, w:5.5, h:0.6, fontFace:'Cambria', fontSize:26, bold:true, color:WHITE, margin:0, isTextBox:true });
s.addText('Founder & Funding Partner  ·  20+ years in clinical care', { x:3.95, y:1.65, w:5.5, h:0.35, fontSize:14, color:GOLD, margin:0, isTextBox:true });
s.addText('“I\'ve watched recovery happen for more than twenty years. It\'s real, it\'s possible, and it happens in safe places. So we built one — and the door is almost open.”', { x:3.95, y:2.3, w:5.5, h:2.2, fontFace:'Cambria', fontSize:20, italic:true, color:WHITE, margin:0, valign:'top', isTextBox:true });
s.addNotes('Quote and credentials from sunbrightrecovery.org/about.');

// 7 Faith
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Our People' });
s.addText('The heart behind tonight', { placeholder:'title' });
s.addImage({ path:IMG+'faith-odell.webp', x:6.4, y:1.2, w:3.0, h:3.85, sizing:{ type:'cover', w:3.0, h:3.85 }, objectName:'photo-faith' });
s.addText('Faith O\'Dell', { x:0.6, y:1.3, w:5.5, h:0.5, fontFace:'Cambria', fontSize:24, bold:true, color:WINE, margin:0, isTextBox:true });
s.addText('Program Manager  ·  Founding Chair, Advisory Board  ·  SUD Registered Counselor (SUDRC)', { x:0.6, y:1.8, w:5.5, h:0.55, fontSize:13, color:MUTED, margin:0, isTextBox:true });
s.addText([
  { text:'Five years working beside Linda to carry Sunbright from an idea to a finished building', options:{ bullet:true, breakLine:true } },
  { text:'Secures the donations that furnish each room', options:{ bullet:true, breakLine:true } },
  { text:'Creates and runs our fundraisers and community events — including tonight', options:{ bullet:true } } ],
  { x:0.6, y:2.5, w:5.5, h:2.3, fontSize:16, color:INK, paraSpaceAfter:10, valign:'top', margin:0, isTextBox:true });
s.addNotes('From sunbrightrecovery.org/about.');

// 8 Board
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Our People' });
s.addText('Our Advisory Board', { placeholder:'title' });
for(let i=0;i<6;i++){ const x=0.6+(i%3)*3.0, y=1.25+Math.floor(i/3)*1.95;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x, y, w:2.8, h:1.75, rectRadius:0.1, fill:{ color:TINT }, line:{ type:'none' }, objectName:'board-card-'+i });
  s.addShape(pres.shapes.OVAL,{ x:x+0.2, y:y+0.38, w:1.0, h:1.0, fill:{ color:WHITE }, line:{ color:GOLD, width:1.5, dashType:'dash' }, objectName:'board-photo-'+i });
  s.addText('Photo',{ x:x+0.2, y:y+0.38, w:1.0, h:1.0, fontSize:11, color:MUTED, align:'center', valign:'middle', margin:0, isTextBox:true });
  const nm = i===0 ? 'Faith O\'Dell' : '[Name]'; const rl = i===0 ? 'Founding Chair' : '[Role]';
  s.addText(nm,{ x:x+1.35, y:y+0.5, w:1.35, h:0.4, fontSize:15, bold:true, color:WINE, margin:0, isTextBox:true });
  s.addText(rl,{ x:x+1.35, y:y+0.9, w:1.35, h:0.4, fontSize:12, color:INK, margin:0, isTextBox:true });
}
s.addNotes('TO FILL IN: Linda is collecting board member names and photos. Replace [Name]/[Role] and drop a photo onto each circle. Delete any unused cards.');

// 9 Speakers
s = pres.addSlide({ masterName:'DARK', sectionTitle:'Our People' });
s.addText('Tonight\'s speakers', { placeholder:'title' });
for(let i=0;i<3;i++){ const x=0.6+i*3.0;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x, y:1.5, w:2.8, h:3.3, rectRadius:0.12, fill:{ color:WINE }, line:{ color:GOLD, width:1 }, objectName:'speaker-card-'+i });
  s.addShape(pres.shapes.OVAL,{ x:x+0.75, y:1.75, w:1.3, h:1.3, fill:{ color:DARK }, line:{ color:GOLD, width:1.5, dashType:'dash' } });
  s.addText('Photo',{ x:x+0.75, y:1.75, w:1.3, h:1.3, fontSize:11, color:GOLD, align:'center', valign:'middle', margin:0, isTextBox:true });
  s.addText('[Speaker name]',{ x:x+0.15, y:3.25, w:2.5, h:0.45, fontFace:'Cambria', fontSize:18, bold:true, color:WHITE, align:'center', isTextBox:true });
  s.addText('[Title or story topic]',{ x:x+0.15, y:3.7, w:2.5, h:0.8, fontSize:13, color:GOLD, align:'center', valign:'top', isTextBox:true });
}
s.addNotes('TO FILL IN: Faith is lining up speakers. Add names, photos and a few words on each.');

// 10 Sponsors
pres.addSection({ title:'Thank You' });
s = pres.addSlide({ masterName:'DARK', sectionTitle:'Thank You' });
s.addText('Thank you to our gala sponsors', { placeholder:'title' });
const tiers=[['Miracle Heart Sponsor','$10,000'],['Presenting Heart Sponsor','$5,000'],['Champion of the Heart Sponsor','$2,500'],['Heartbeat Partner Table','$1,250'],['Friend of Recovery Table','$1,000']];
const SPONSORS={'Heartbeat Partner Table':'Shasta View Care Center'};
tiers.forEach(([t,p],i)=>{ const y=1.4+i*0.72;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x:0.6, y, w:8.8, h:0.6, rectRadius:0.1, fill:{ color:WINE }, line:{ type:'none' }, objectName:'tier-'+i });
  s.addText([{ text:'♥  ', options:{ color:GOLD } },{ text:t, options:{ color:WHITE, bold:true } }],{ x:0.8, y, w:3.4, h:0.6, fontSize:15, valign:'middle', margin:0, isTextBox:true });
  const named=SPONSORS[t]; s.addText(named||'[Sponsor names / logos]',{ x:4.3, y, w:5.0, h:0.6, fontSize:named?16:14, bold:!!named, color:GOLD, italic:!named, valign:'middle', margin:0, isTextBox:true });
});
s.addNotes('TO FILL IN: add each sponsor under their level as they sign on (Faith has the list). Logos can replace the text. Use this slide during the 6:30 PM sponsor recognition.');

// 11 Supporters
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Thank You' });
s.addText('Thank you to everyone who has given', { placeholder:'title' });
label(s,'Founding supporters',0.6,1.2,4.2,C.accent5);
s.addText([{ text:'Linda Spyres', options:{ bold:true, color:WINE, breakLine:true } },{ text:'Gift of one year\'s facility rent', options:{ color:INK, breakLine:true } },
  { text:'Parish Health & Wellness', options:{ bold:true, color:WINE, breakLine:true } },{ text:'Founding community partner', options:{ color:INK } }],
  { x:0.6, y:1.5, w:4.2, h:1.4, fontSize:14, margin:0, valign:'top', isTextBox:true });
label(s,'Adopt-a-Room champions',0.6,3.05,4.2,C.accent5);
s.addText([{ text:'Stability Solutions LLC', options:{ bold:true, color:WINE, breakLine:true } },{ text:'Toby Crum & Andrea Edwards', options:{ color:INK, breakLine:true } },
  { text:'Daniele & Anthony Eyestone', options:{ bold:true, color:WINE } }],
  { x:0.6, y:3.35, w:4.2, h:1.2, fontSize:14, margin:0, valign:'top', isTextBox:true });
const biz=['Bob\'s Tires','NAMHS','Main Street Productions','Turn the Page Book Shop','Ana\'s Salon','Lariat Bowl','Avanti Garde','Red Bluff Motorsports','Restpadd','High Point Church','First Love Tattoo','Tremont Café','Cornerstone Church of God','Carlene Pearson','Araceli Gutierrez','Miss Rene Michelle','La Corona','Boho Blondes Salon','Grocery Outlet','Baskin-Robbins','Gwen Miracle','Tractor Supply','Luigi\'s Pizza','Red Bluff Physical Therapy'];
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x:5.1, y:1.2, w:4.3, h:3.85, rectRadius:0.1, fill:{ color:TINT }, line:{ type:'none' }, objectName:'biz-panel' });
label(s,'Community donors',5.3,1.3,4,C.accent5);
const half=Math.ceil(biz.length/2);
[biz.slice(0,half),biz.slice(half)].forEach((col,j)=> s.addText(col.map((n,k)=>({ text:n, options:{ breakLine:k<col.length-1 } })),{ x:5.3+j*2.05, y:1.65, w:2.0, h:3.3, fontSize:11, color:INK, margin:0, valign:'top', paraSpaceAfter:2, isTextBox:true }));
s.addNotes('From the supporter wall on sunbrightrecovery.org/get-involved. Add anyone new before the gala.');

// 12 Sponsor recognition divider
s = pres.addSlide({ masterName:'COVER', sectionTitle:'Thank You' });
heart(s,4.5,0.9,1.0,GOLD);
s.addText('Live Opportunity Drawing & Sponsor Recognition', { x:0.5, y:1.7, w:9, h:1.3, valign:'middle', fontFace:'Cambria', fontSize:30, bold:true, color:WHITE, align:'center', isTextBox:true });
s.addText('6:30 PM', { x:0.5, y:2.9, w:9, h:0.5, fontSize:20, color:GOLD, bold:true, align:'center', isTextBox:true });
s.addText('Thank you to every sponsor who made tonight possible', { x:1, y:3.6, w:8, h:0.5, fontSize:16, color:WHITE, align:'center', isTextBox:true });

// 13 Give
s = pres.addSlide({ masterName:'LIGHT', sectionTitle:'Thank You' });
s.addText('Give tonight', { placeholder:'title' });
s.addText('Contributions toward our remaining licensing fees are greatly appreciated.', { x:0.6, y:1.25, w:4.6, h:0.9, fontSize:18, bold:true, color:INK, margin:0, valign:'top', isTextBox:true });
s.addText('Sunbright Recovery Center is a registered 501(c)(3) public charity (EIN 42-2737546). Donations are tax-deductible to the extent allowed by law.', { x:0.6, y:2.25, w:4.6, h:1.0, fontSize:14, color:MUTED, margin:0, valign:'top', isTextBox:true });
s.addText('sunbrightrecovery.org', { x:0.6, y:3.5, w:4.6, h:0.5, fontFace:'Cambria', fontSize:22, bold:true, color:WINE, margin:0, isTextBox:true });
[['qr-square.png','Card (Square)'],['qr-venmo.png','Venmo']].forEach(([f,c],i)=>{ const x=5.6+i*2.0;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{ x, y:1.25, w:1.8, h:2.6, rectRadius:0.1, fill:{ color:WHITE }, line:{ color:WINE, width:1.5 }, shadow:shadow(), objectName:'qr-card-'+i });
  s.addImage({ path:QR+f, x:x+0.15, y:1.4, w:1.5, h:1.5, objectName:'qr-'+i });
  s.addText(c,{ x, y:3.05, w:1.8, h:0.5, fontSize:15, bold:true, color:WINE, align:'center', isTextBox:true });
});
s.addNotes('QR codes are the same ones on the gala flyer: Square card payments and Venmo @sunbrightrecovery. Update the fee wording if the license has been paid by the gala.');

// 14 Close
s = pres.addSlide({ masterName:'COVER', sectionTitle:'Thank You' });
s.addImage({ path:'logo-white.png', x:3.9, y:0.5, w:2.2, h:1.47, objectName:'logo' });
s.addText('Thank you for being here tonight', { x:0.5, y:2.3, w:9, h:1.0, fontFace:'Cambria', fontSize:38, italic:true, bold:true, color:WHITE, align:'center', isTextBox:true });
s.addText('Healing Today. Hope for Tomorrow. Freedom for Life.', { x:1, y:3.35, w:8, h:0.45, fontSize:17, color:GOLD, align:'center', isTextBox:true });
s.addText('sunbrightrecovery.org  ·  info@sunbrightrecovery.org  ·  (530) 513-4294', { x:1, y:4.4, w:8, h:0.4, fontSize:14, color:WHITE, align:'center', isTextBox:true });

(async()=>{ await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log('wrote', OUT); })();
