/**
 * Builds the single-file guide site from the three documents in /docs.
 *
 * Output is one self-contained HTML file: no build step at read time, no CDN
 * dependency beyond the webfont, so it opens from a local file as happily as
 * from a URL. Re-run after editing any guide.
 */

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import {
  EDD,
  extractCheckups,
  extractVitals,
  extractCaffeine,
  extractCalendar,
  extractBudget,
  extractBuyList,
  extractCheckin,
  checkinIntro,
  DELIVERY,
  extractFoods,
  extractWeeklyPrayers,
  extractWeeks,
  renderSection,
} from './extract.mjs';

const weeks = extractWeeks();
const prayers = extractWeeklyPrayers();
const foods = extractFoods();
const caffeine = extractCaffeine();
const calendar = extractCalendar();
const checkups = extractCheckups();
const vitals = extractVitals();

/**
 * Scan images are inlined as data URIs rather than referenced as files, so the
 * page stays a single artefact that opens offline from disk. Both were
 * downscaled first; together they are under a megabyte.
 */
const image = (name) =>
  'data:image/jpeg;base64,' +
  readFileSync(new URL(`../docs/assets/${name}`, import.meta.url)).toString('base64');

const SCAN_SAC = image('scan-2026-09-18-sac.jpg');
const SCAN_FILMS = image('scan-2026-09-18-films.jpg');

/* The scan pictures, newest first. Monitor photos are cropped to the scan
   itself, which drops the patient banner as well as the room around it. */
const SCANS = [
  ['scan-2026-12-23-face.jpg', '23 December', '18w5d', 'His face in 3D, a hand up beside it. The anomaly scan — all twelve checks normal again.'],
  ['scan-2026-12-23-films.jpg', '23 December', '18w5d', 'The whole sheet from that morning: the biometry, the heartbeat trace at 161, and the 3D views along the bottom.'],
  ['scan-2026-12-23-report.jpg', '23 December', '18w5d', 'The report itself. Name, patient number and date of birth blacked out — the page is on a public link.'],
  ['scan-2026-11-27-profile.jpg', '27 November', '14w6d', 'Lying curled, head to the left. The anatomy scan — all twelve checks normal.'],
  ['scan-2026-11-27-monitor.jpg', '27 November', '14w6d', 'The same visit, from the screen in the room.'],
  ['scan-2026-11-27-films.jpg', '27 November', '14w6d', 'All six films from that morning, including the heartbeat trace at 158.'],
  ['scan-2026-10-30.jpg', '30 October', '10w6d', 'Four weeks earlier, and about the size of a lime. Heart rate 163.'],
  ['scan-2026-09-18-sac.jpg', '18 September', '4w6d', 'The very first picture — the sac, 6.1mm across, with the yolk sac inside it.'],
  ['scan-2026-09-18-films.jpg', '18 September', '4w6d', 'The full set from that first morning.'],
].map(([f, when, ga, cap]) => ({ src: image(f), when, ga, cap }));

/** Attach each feast to the week it falls in, so the week view can show it. */
const feastsByWeek = new Map();
for (const entry of calendar) {
  const w = Number(/^(\d+)w/.exec(entry.ga)?.[1] ?? -1);
  if (w < 4) continue;
  if (!feastsByWeek.has(w)) feastsByWeek.set(w, []);
  feastsByWeek.get(w).push(entry);
}

const trimesterOf = (w) => (w >= 28 ? 3 : w >= 14 ? 2 : 1);

const weekData = weeks.map((w) => ({
  ...w,
  trimester: trimesterOf(w.week),
  prayer: prayers.get(w.week) ?? null,
  feasts: feastsByWeek.get(w.week) ?? [],
}));

const prose = {
  dating: renderSection('pregnancy', '1. Dating and the key dates'),
  tests: renderSection('pregnancy', '2. Tests and appointments by stage'),
  nutrients: renderSection('pregnancy', '6. Nutrients that matter'),
  move: renderSection('pregnancy', '7. Movement and stretching'),
  travel: renderSection('pregnancy', '8. Travel'),
  money: renderSection('pregnancy', '9. Costs and benefits (PHP)'),
  shops: renderSection('pregnancy', '10. Shopping — Makati and BGC'),
  milestones: renderSection('pregnancy', '11. Filipino milestones and traditions'),
  redFlags: renderSection('pregnancy', '12. Red flags'),
  sources: renderSection('pregnancy', 'How to read the source notes'),

  nicoTrimesters: renderSection('nico', '1. The three trimesters, as stat lines'),
  nicoStages: renderSection('nico', '2. What to do, by stage'),
  nicoPlaybook: renderSection('nico', '3. Birth-partner playbook'),
  nicoHospital: renderSection('nico', '4. At Makati Medical Center'),
  nicoLeave: renderSection('nico', '5. Paternity leave — how to actually get it'),
  nicoAfter: renderSection('nico', '6. After the birth — what to watch for'),
  nicoSkills: renderSection('nico', '7. The practical skills'),
  nicoWellbeing: renderSection('nico', "8. Nico's own wellbeing"),
  nicoDontSay: renderSection('nico', '9. The "don\'t say this" deck'),
  nicoLolas: renderSection('nico', '10. Lolas, titas, and pamahiin'),
  nicoBag: renderSection('nico', "11. Nico's timeline and go-bag"),

  prayerDaily: renderSection('prayer', '1. The daily rhythm'),
  prayerMoments: renderSection('prayer', '2. Prayers for the moments'),
  prayerTraditional: renderSection('prayer', '4. The traditional prayers, in full'),
  prayerNovena: renderSection('prayer', '5. A novena to St Gerard Majella'),
  prayerRosary: renderSection('prayer', '6. The Joyful Mysteries, prayed as a pregnant woman'),
  prayerDevotions: renderSection('prayer', '7. The Philippine devotions'),
  prayerNico: renderSection('prayer', '9. Prayers for Nico'),
  prayerAfter: renderSection('prayer', '10. After the birth'),
  prayerGrief: renderSection('prayer', '11. If the news is not good'),

  actions: renderSection('medical', 'Action steps'),
  meds: renderSection('medical', 'Medications'),
  checkinIntro: checkinIntro(),
  vitals: renderSection('medical', 'Vitals'),

  daysIdeas: renderSection('days', 'The four ideas'),
  daysNewborn: renderSection('days', 'Birth to six weeks'),
  daysSix: renderSection('days', 'Six weeks to three months'),
  daysThree: renderSection('days', 'Three to six months'),
  daysDepart: renderSection('days', 'Where this departs from the book'),

  raiseCharter: renderSection('raising', 'The charter'),
  raiseStance: renderSection('raising', 'The stance: warm now, hard later'),
  raiseYaya: renderSection('raising', 'When someone else does much of the daily care'),
  raiseY1: renderSection('raising', 'Year one \u2014 months 0 to 11'),
  raiseY2: renderSection('raising', 'Year two \u2014 months 12 to 23'),
  raiseY3: renderSection('raising', 'Year three \u2014 months 24 to 35'),
  raiseWorking: renderSection('raising', 'How to tell it is working'),
  raiseEnd: renderSection('raising', 'For both of you, at the end'),
  glossary: renderSection('medical', 'Plain English'),
  birthday: renderSection('pregnancy', '13. Birth day — dates and signs'),
  birthplan: renderSection('pregnancy', '14. Birth plan — caesarean or vaginal'),
  sleep: renderSection('pregnancy', '15. Sleep'),
  weight: renderSection('pregnancy', '17. Weight, and what the range actually means'),
  runup: renderSection('pregnancy', '16. The run-up — help, the care team, and what happens when'),
};

const budget = extractBudget();
const buy = extractBuyList();
const checkin = extractCheckin();

const data = JSON.stringify({ edd: EDD, weeks: weekData, calendar, vitals, delivery: DELIVERY, buy })
  .replace(/</g, '\\u003c');

const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true" class="mark">
<circle cx="11" cy="13" r="6" fill="var(--blush)"/><circle cx="37" cy="13" r="6" fill="var(--blush)"/>
<circle cx="24" cy="26" r="15" fill="var(--blush)"/>
<g stroke="var(--blush-deep)" stroke-width="1.5" stroke-linecap="round">
${Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  const f = (n) => n.toFixed(2);
  return `<line x1="${f(24 + Math.cos(a) * 4.5)}" y1="${f(26 + Math.sin(a) * 4.5)}" x2="${f(24 + Math.cos(a) * 8.5)}" y2="${f(26 + Math.sin(a) * 8.5)}"/>`;
}).join('')}
</g><circle cx="24" cy="26" r="4" fill="var(--butter)" stroke="var(--blush-deep)" stroke-width="1.5"/></svg>`;

const TABS = [
  ['home', 'Home'],
  ['move', 'Move'],
  ['buy', 'Buy'],
  ['raise', 'Raise'],
  ['days', 'Days'],
  ['nico', 'Nico'],
  ['birth', 'Birth'],
  ['results', 'Results'],
];

const panel = (id, title, body, extra = '') =>
  `<section class="view" id="view-${id}" hidden><h2 class="view-title">${title}</h2>${extra}${body}</section>`;

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>The Cub Handbook</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Nunito:wght@400;600;700&display=swap">
<style>
:root{
  --cream:#FBF7F0; --blush:#F4D9D9; --sage:#CDE0D0; --powder:#CFE0EC; --butter:#F6EBC8;
  --blush-deep:#8C4F4F; --sage-deep:#3F6B49; --powder-deep:#3C6383; --butter-deep:#7A6222;
  --bg:var(--cream); --surface:#FFFFFF; --surface-2:#F5EFE5;
  --fg:#4A4A4A; --fg-mute:#6D6A66; --line:#E6DDD0;
  --safe-bg:#E4EFE6; --safe-fg:#35603F;
  --caution-bg:#F7EDD2; --caution-fg:#6E571C;
  --avoid-bg:#F3DEDC; --avoid-fg:#8E3A32;
  --shadow:0 1px 2px rgba(74,74,74,.04), 0 10px 28px -16px rgba(74,74,74,.18);
  --display:"Fraunces",ui-serif,Georgia,serif;
  --body:"Nunito",ui-sans-serif,system-ui,sans-serif;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  color-scheme:light;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#201D1B; --surface:#2A2624; --surface-2:#332E2B;
  --fg:#EDE7DF; --fg-mute:#B3AAA0; --line:#413A36;
  --blush:#5B4344; --sage:#3E5245; --powder:#3A4B57; --butter:#4E452C;
  --blush-deep:#F0CFCF; --sage-deep:#BCDCC3; --powder-deep:#9CC2DC; --butter-deep:#E2CE93;
  --safe-bg:#2C3F31; --safe-fg:#AFD4B8;
  --caution-bg:#413720; --caution-fg:#E4CE96;
  --avoid-bg:#432C2A; --avoid-fg:#EFB3AA;
  --shadow:0 1px 2px rgba(0,0,0,.3), 0 10px 28px -16px rgba(0,0,0,.6);
  color-scheme:dark;
}}
:root[data-theme="dark"]{
  --bg:#201D1B; --surface:#2A2624; --surface-2:#332E2B;
  --fg:#EDE7DF; --fg-mute:#B3AAA0; --line:#413A36;
  --blush:#5B4344; --sage:#3E5245; --powder:#3A4B57; --butter:#4E452C;
  --blush-deep:#F0CFCF; --sage-deep:#BCDCC3; --powder-deep:#9CC2DC; --butter-deep:#E2CE93;
  --safe-bg:#2C3F31; --safe-fg:#AFD4B8;
  --caution-bg:#413720; --caution-fg:#E4CE96;
  --avoid-bg:#432C2A; --avoid-fg:#EFB3AA;
  --shadow:0 1px 2px rgba(0,0,0,.3), 0 10px 28px -16px rgba(0,0,0,.6);
  color-scheme:dark;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font-family:var(--body);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:var(--display);font-weight:600;line-height:1.2;text-wrap:balance;margin:0}
a{color:var(--powder-deep)}
hr{border:0;border-top:1px solid var(--line);margin:2rem 0}
code{font-family:var(--mono);font-size:.85em;background:var(--surface-2);padding:.1em .35em;border-radius:4px}
:focus-visible{outline:2px solid var(--powder-deep);outline-offset:2px;border-radius:4px}

header.top{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.top-in{max-width:1080px;margin:0 auto;padding-block:.6rem;padding-inline:16px;display:flex;align-items:center;gap:.65rem}
.mark{width:34px;height:34px;flex:none}
.wordmark{font-family:var(--display);font-weight:600;font-size:1.05rem;letter-spacing:-.01em}
.top-sub{color:var(--fg-mute);font-size:.72rem;display:block;font-family:var(--body);letter-spacing:.06em;text-transform:uppercase}
.top-actions{margin-left:auto;display:flex;gap:.4rem}
.iconbtn{min-width:40px;height:40px;border:1px solid var(--line);background:var(--surface);color:var(--fg);border-radius:12px;cursor:pointer;font-size:1rem;display:grid;place-items:center;padding:0 .6rem;font-family:var(--body)}
.iconbtn.alarm{background:var(--blush);color:var(--blush-deep);border-color:transparent;font-weight:700;font-size:.8rem;gap:.35rem}

nav.tabs{position:sticky;top:calc(env(safe-area-inset-top,0px) + 52px);z-index:19;background:var(--bg);border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
nav.tabs::-webkit-scrollbar{display:none}
.tabs-in{max-width:1080px;margin:0 auto;padding-inline:16px;display:flex;gap:.15rem}
.tab{flex:none;border:0;background:none;color:var(--fg-mute);font-family:var(--body);font-weight:700;font-size:.85rem;padding:.7rem .7rem;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap}
.tab[aria-selected="true"]{color:var(--blush-deep);border-bottom-color:var(--blush-deep)}

main{max-width:1080px;margin:0 auto;padding-inline:16px;padding-block:1.5rem 4rem}
.view-title{font-size:1.75rem;margin-bottom:.25rem}
.lede{color:var(--fg-mute);margin:0 0 1.5rem;max-width:62ch}

.hero{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1.25rem;box-shadow:var(--shadow);display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin-bottom:1.5rem}
.hero-now{font-family:var(--display);font-size:2.1rem;line-height:1;letter-spacing:-.02em}
.hero-meta{color:var(--fg-mute);font-size:.9rem}
.hero-right{margin-left:auto;text-align:right}
.hero-count{font-family:var(--display);font-size:1.5rem;font-variant-numeric:tabular-nums}

.tri{margin-bottom:1.25rem}
.tri-h{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--fg-mute);margin-bottom:.45rem}
.rail{display:flex;flex-wrap:wrap;gap:.3rem}
.wk{width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font-family:var(--body);font-weight:700;font-size:.9rem;cursor:pointer;font-variant-numeric:tabular-nums;position:relative}
.wk[data-tri="1"]:hover{background:var(--blush)}
.wk[data-tri="2"]:hover{background:var(--sage)}
.wk[data-tri="3"]:hover{background:var(--powder)}
.wk[aria-pressed="true"]{background:var(--blush-deep);color:var(--bg);border-color:transparent}
.wk.is-now::after{content:"";position:absolute;inset-inline:10px;bottom:5px;height:2px;border-radius:2px;background:var(--butter-deep)}
.wk[aria-pressed="true"].is-now::after{background:var(--bg)}
.wk.has-feast{box-shadow:inset 0 3px 0 -1px var(--powder-deep)}

.wkcard{background:var(--surface);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);overflow:hidden}
.wkcard-h{padding:1.1rem 1.25rem;border-bottom:1px solid var(--line);display:flex;flex-wrap:wrap;gap:.5rem;align-items:baseline}
.wkcard-h h3{font-size:1.5rem}
.size{color:var(--fg-mute);font-size:.9rem}
.chip{font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:.25rem .55rem;border-radius:999px;background:var(--surface-2);color:var(--fg-mute)}
.chip.t1{background:var(--blush);color:var(--blush-deep)}
.chip.t2{background:var(--sage);color:var(--sage-deep)}
.chip.t3{background:var(--powder);color:var(--powder-deep)}
.fields{display:grid;gap:0}
.field{display:grid;grid-template-columns:104px 1fr;gap:1rem;padding:.85rem 1.25rem;border-bottom:1px solid var(--line)}
.field:last-child{border-bottom:0}
.field dt{font-size:.68rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg-mute);padding-top:.2rem}
.field dd{margin:0}
@media (max-width:560px){.field{grid-template-columns:1fr;gap:.2rem}}

.aside{margin-top:1rem;border-radius:20px;padding:1.1rem 1.25rem;border:1px solid var(--line)}
.aside.prayer{background:var(--surface);border-left:3px solid var(--powder-deep)}
.aside-h{font-size:.68rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--powder-deep);margin-bottom:.4rem}
.intention{font-family:var(--display);font-size:1.05rem;margin-bottom:.5rem}
.prayer-body{font-family:var(--display);font-size:1rem;line-height:1.75;color:var(--fg)}
.feast{display:flex;gap:.6rem;align-items:baseline;font-size:.9rem;padding:.3rem 0}
.feast b{font-family:var(--display)}
.feast .d{color:var(--fg-mute);font-variant-numeric:tabular-nums;font-size:.8rem;flex:none}

.tools{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem;align-items:center}
input[type=search]{flex:1 1 220px;min-width:0;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg);padding:0 .9rem;font-family:var(--body);font-size:1rem}
.filt{height:36px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--fg-mute);font-family:var(--body);font-weight:700;font-size:.78rem;padding:0 .8rem;cursor:pointer}
.filt[aria-pressed="true"]{background:var(--fg);color:var(--bg);border-color:transparent}
.filt[data-s="safe"][aria-pressed="true"]{background:var(--safe-fg);color:var(--safe-bg)}
.filt[data-s="caution"][aria-pressed="true"]{background:var(--caution-fg);color:var(--caution-bg)}
.filt[data-s="avoid"][aria-pressed="true"]{background:var(--avoid-fg);color:var(--avoid-bg)}
.count{color:var(--fg-mute);font-size:.82rem;margin-left:auto}

.foods{display:grid;gap:.4rem}
.food{display:grid;grid-template-columns:1fr auto;gap:.2rem .8rem;background:var(--surface);border:1px solid var(--line);border-left-width:3px;border-radius:12px;padding:.7rem .9rem}
.food[data-s="safe"]{border-left-color:var(--safe-fg)}
.food[data-s="caution"]{border-left-color:var(--caution-fg)}
.food[data-s="avoid"]{border-left-color:var(--avoid-fg)}
.food b{font-weight:700}
.food .why{grid-column:1/-1;color:var(--fg-mute);font-size:.88rem}
.pill{font-size:.66rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:.2rem .5rem;border-radius:999px;height:fit-content}
.pill.safe{background:var(--safe-bg);color:var(--safe-fg)}
.pill.caution{background:var(--caution-bg);color:var(--caution-fg)}
.pill.avoid{background:var(--avoid-bg);color:var(--avoid-fg)}
.cat{font-size:.66rem;letter-spacing:.07em;text-transform:uppercase;color:var(--fg-mute);margin:.9rem 0 .1rem;font-weight:700}
.empty{color:var(--fg-mute);padding:2rem 0;text-align:center}

.caf{display:grid;grid-template-columns:1fr auto;gap:.15rem .8rem;align-items:center;padding:.5rem .9rem;border-bottom:1px solid var(--line)}
.caf:last-child{border-bottom:0}
.caf .s{color:var(--fg-mute);font-size:.82rem;grid-column:1}
.caf .mg{font-family:var(--mono);font-variant-numeric:tabular-nums;font-weight:700;grid-row:1/3}
.bar{grid-column:1/-1;height:4px;border-radius:2px;background:var(--surface-2);overflow:hidden}
.bar i{display:block;height:100%;background:var(--butter-deep)}
.bar.over i{background:var(--avoid-fg)}

.prose{max-width:68ch}
.prose h3{font-size:1.25rem;margin:2rem 0 .5rem}
.prose h4{font-size:1rem;margin:1.4rem 0 .35rem}
.prose p{margin:.7rem 0}
.prose ul,.prose ol{margin:.7rem 0;padding-left:1.2rem}
.prose li{margin:.3rem 0}
.prose blockquote{margin:1rem 0;padding:.85rem 1.1rem;background:var(--surface);border-left:3px solid var(--blush-deep);border-radius:0 14px 14px 0}
.prose blockquote p{margin:.35rem 0}
.prose em{color:var(--fg-mute)}
.tw{overflow-x:auto;margin:1rem 0;border:1px solid var(--line);border-radius:14px;background:var(--surface)}
table{border-collapse:collapse;width:100%;font-size:.9rem;min-width:420px}
th,td{text-align:left;padding:.55rem .75rem;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:.68rem;letter-spacing:.07em;text-transform:uppercase;color:var(--fg-mute);white-space:nowrap}
tr:last-child td{border-bottom:0}
.statline{font-family:var(--mono);font-size:.78rem;line-height:1.7;background:var(--surface-2);padding:.9rem 1rem;border-radius:14px;overflow-x:auto;border:1px solid var(--line)}

.nico .prose blockquote{border-left-color:var(--sage-deep)}
.nico .view-title{color:var(--sage-deep)}
.prayers .prose blockquote{border-left-color:var(--powder-deep);font-family:var(--display);font-size:1.02rem;line-height:1.75}
.flags .prose blockquote{border-left-color:var(--blush-deep)}
.flags .prose ul li::marker{color:var(--blush-deep)}

details.grief{margin-top:2rem;border:1px dashed var(--line);border-radius:14px;padding:.9rem 1.1rem;background:var(--surface)}
details.grief summary{cursor:pointer;font-weight:700;color:var(--fg-mute);font-size:.92rem}
details.grief[open] summary{margin-bottom:.5rem}

.sub{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:1.25rem}
.subtab{border:1px solid var(--line);background:var(--surface);color:var(--fg-mute);border-radius:999px;padding:.35rem .75rem;font-family:var(--body);font-weight:700;font-size:.78rem;cursor:pointer}
.subtab[aria-selected="true"]{background:var(--surface-2);color:var(--fg);border-color:var(--fg-mute)}

.actions{background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--butter-deep);border-radius:20px;padding:1.1rem 1.25rem;margin-bottom:1.5rem;box-shadow:var(--shadow)}
.actions-h{display:flex;flex-wrap:wrap;gap:.5rem .7rem;align-items:center;margin-bottom:.35rem}
.actions-h h2{font-size:1.2rem}
.deadline{font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--butter-deep);background:var(--butter);padding:.25rem .55rem;border-radius:999px}
.deadline.past{color:var(--avoid-fg);background:var(--avoid-bg)}
.actions-body h3{font-size:.72rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg-mute);margin:1.1rem 0 .3rem;font-family:var(--body)}
.actions-body > p:first-child{font-size:.88rem;color:var(--fg-mute);margin-top:.2rem}
.actions-body ul{margin:.3rem 0;padding-left:1.2rem}
.actions-body li.task{margin:.45rem 0}
.actions-body hr{display:none}
.installtip{margin-top:1.5rem;padding:.75rem 1rem;border:1px dashed var(--line);border-radius:14px;font-size:.85rem;color:var(--fg-mute);text-align:center}
.wtcard{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1rem;box-shadow:var(--shadow)}
.wtcard h3{font-size:1.2rem;margin-bottom:.15rem}
.wtcard .sub{font-size:.8rem;color:var(--fg-mute);margin-bottom:.9rem}
.wtform{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;align-items:end}
.wtform label{display:flex;flex-direction:column;gap:.2rem;font-size:.7rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--fg-mute)}
.wtsub{text-transform:none;letter-spacing:0;font-weight:400;color:var(--fg-mute);opacity:.85}
.useg{display:flex;gap:.4rem;margin-bottom:.8rem}
.useg-b{min-height:38px;padding:0 .9rem;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--fg-mute);font-family:var(--body);font-weight:700;font-size:.8rem;cursor:pointer}
.useg-b[aria-pressed="true"]{background:var(--blush);border-color:var(--blush-deep);color:var(--blush-deep)}
.wterr{font-size:.84rem;line-height:1.5;color:var(--blush-deep);font-weight:700;margin:.6rem 0 0}
.wterr:empty{margin:0}
.wtform input{min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg);padding:0 .7rem;font-family:var(--body);font-size:1rem}
.wtbtn{min-height:44px;border:0;border-radius:12px;background:var(--blush-deep);color:#fff;font-family:var(--body);font-weight:700;font-size:.85rem;cursor:pointer;padding:0 1rem}
.wtbtn.ghost{background:transparent;color:var(--fg-mute);border:1px solid var(--line)}
.wtnow{display:flex;flex-wrap:wrap;gap:.3rem 1.4rem;align-items:baseline;margin-bottom:.2rem}
.wtnow .big{font-family:var(--display);font-size:2rem;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums}
.wtnow .unit{font-size:.9rem;color:var(--fg-mute)}
.wtverdict{font-size:.92rem;line-height:1.55;margin-top:.5rem}
.wtverdict b{color:var(--fg)}
.wtchart{margin:.4rem -.3rem .2rem}
.wtchart svg{width:100%;height:auto;display:block;overflow:visible}
.wtaxis{font-size:9px;fill:var(--fg-mute);font-family:var(--body)}
.wtbandlabel{font-size:9.5px;font-weight:700;fill:var(--fg-mute);font-family:var(--body)}
.wtendlabel{font-size:10.5px;font-weight:700;fill:var(--fg);font-family:var(--body)}
.wtrows{margin-top:.4rem}
.wtrow{display:grid;grid-template-columns:auto auto 1fr auto;gap:.2rem .7rem;align-items:baseline;padding:.45rem 0;border-bottom:1px solid var(--line);font-size:.88rem}
.wtrow:last-child{border-bottom:0}
.wtrow .d{font-variant-numeric:tabular-nums;font-weight:700}
.wtrow .g{font-size:.72rem;color:var(--powder-deep);font-weight:700}
.wtrow .k{font-variant-numeric:tabular-nums;font-weight:700;justify-self:end}
.wtcard .x{border:0;background:none;color:var(--fg-mute);cursor:pointer;font-size:.72rem;font-family:var(--body);text-decoration:underline;padding:.2rem 0}
.wtnote{font-size:.76rem;color:var(--fg-mute);border-top:1px solid var(--line);padding-top:.7rem;margin:1rem 0 0}
.fold{border:1px solid var(--line);border-radius:16px;background:var(--surface);margin-bottom:.7rem;overflow:hidden}
.fold>summary{padding:.9rem 1rem;cursor:pointer;font-size:.92rem;line-height:1.45;color:var(--fg-mute);list-style:none;display:flex;gap:.6rem;align-items:baseline}
.fold>summary::-webkit-details-marker{display:none}
.fold>summary::before{content:"›";font-size:1.1rem;color:var(--fg-mute);transition:transform .15s;flex:none;line-height:1}
.fold[open]>summary::before{transform:rotate(90deg)}
.fold>summary b{color:var(--fg)}
.fold>*:not(summary){padding:0 1rem 1rem}
.fold .prose{padding-top:0}
.fc{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1.25rem;box-shadow:var(--shadow)}
.fc h3{font-size:1.2rem;margin-bottom:.15rem}
.fc .sub{font-size:.8rem;color:var(--fg-mute);margin-bottom:.9rem}
.fcbar{display:flex;gap:.5rem;align-items:stretch}
.fcbar input{flex:1;min-width:0;min-height:48px;border-radius:14px;border:1px solid var(--line);background:var(--bg);color:var(--fg);padding:0 .85rem;font-family:var(--body);font-size:1rem}
.fcbtn{min-height:48px;padding:0 1.1rem;border:0;border-radius:14px;background:var(--blush-deep);color:#fff;font-family:var(--body);font-weight:700;font-size:.9rem;cursor:pointer;white-space:nowrap}
.fcbtn[disabled]{opacity:.5;cursor:default}
.fccam{min-height:48px;width:48px;flex:none;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--fg-mute);cursor:pointer;display:grid;place-items:center;padding:0}
.fccam[hidden]{display:none}
.fccam svg{width:21px;height:21px;display:block}
.fcnote{font-size:.78rem;color:var(--fg-mute);margin:.7rem 0 0;line-height:1.55}
.fcres{margin-top:.9rem}
.fccard{border:1px solid var(--line);border-radius:16px;padding:.85rem .95rem;margin-bottom:.6rem;background:var(--bg)}
.fccard.safe{border-left:4px solid var(--safe-fg)}
.fccard.caution{border-left:4px solid var(--caution-fg)}
.fccard.avoid{border-left:4px solid var(--avoid-fg)}
.fch{display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;margin-bottom:.5rem}
.fcname{font-weight:700;font-size:1.02rem;flex:1;min-width:140px}
.fcverdict{font-size:.68rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:.22rem .5rem;border-radius:999px;white-space:nowrap}
.fcverdict.safe{background:var(--safe-bg);color:var(--safe-fg)}
.fcverdict.caution{background:var(--caution-bg);color:var(--caution-fg)}
.fcverdict.avoid{background:var(--avoid-bg);color:var(--avoid-fg)}
.fcscore{display:flex;align-items:baseline;gap:.25rem;font-variant-numeric:tabular-nums}
.fcscore b{font-family:var(--display);font-size:1.5rem;line-height:1}
.fcscore span{font-size:.72rem;color:var(--fg-mute)}
.fcmeter{height:5px;border-radius:999px;background:var(--surface-2);overflow:hidden;margin:.1rem 0 .55rem}
.fcmeter i{display:block;height:100%;border-radius:999px;background:var(--powder-deep)}
.fcwhy{font-size:.9rem;line-height:1.55;margin:0 0 .35rem}
.fctip{font-size:.85rem;line-height:1.5;color:var(--fg-mute);margin:0}
.fclimit{font-size:.82rem;line-height:1.5;color:var(--caution-fg);background:var(--caution-bg);border-radius:10px;padding:.4rem .6rem;margin:.5rem 0 0}
.fcsrc{font-size:.7rem;color:var(--fg-mute);margin-top:.55rem;display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}
.fcflag{font-size:.66rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:.18rem .42rem;border-radius:999px;background:var(--surface-2);color:var(--fg-mute)}
.fcflag.unv{background:var(--caution-bg);color:var(--caution-fg)}
.fclog{margin-top:.5rem}
.fclogrow{display:flex;gap:.6rem;align-items:baseline;padding:.45rem 0;border-bottom:1px solid var(--line);font-size:.88rem}
.fclogrow:last-child{border-bottom:0}
.fclogrow .d{font-size:.72rem;color:var(--fg-mute);font-variant-numeric:tabular-nums;flex:none;width:3.1rem}
.fclogrow .n{flex:1}
.fclogrow .s{font-variant-numeric:tabular-nums;font-weight:700;flex:none}
.fcx{border:0;background:none;color:var(--fg-mute);cursor:pointer;font-size:.72rem;text-decoration:underline;padding:.2rem 0;font-family:var(--body);flex:none}
.cigroup{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1rem;box-shadow:var(--shadow)}
.cigroup h3{font-size:1.1rem;margin-bottom:.15rem}
.cigroup .sub{font-size:.8rem;color:var(--fg-mute);margin-bottom:.9rem}
.citem{display:flex;gap:.7rem;align-items:flex-start;padding:.6rem 0;border-bottom:1px solid var(--line);cursor:pointer}
.citem:last-of-type{border-bottom:0}
.citem input{width:22px;height:22px;margin-top:.1rem;accent-color:var(--blush-deep);flex:none;cursor:pointer}
.citem span{font-size:.95rem;line-height:1.5}
.citem.on span{font-weight:700}
.ciask{padding:.6rem 0;border-bottom:1px solid var(--line)}
.ciask:last-of-type{border-bottom:0}
.ciask p{font-size:.95rem;line-height:1.5;margin:0 0 .5rem}
.ciyn{display:flex;gap:.5rem}
.ciyn button{min-height:40px;padding:0 1.1rem;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--fg-mute);font-family:var(--body);font-weight:700;font-size:.85rem;cursor:pointer}
.ciyn button[aria-pressed="true"]{background:var(--blush);border-color:var(--blush-deep);color:var(--blush-deep)}
.cibtn{width:100%;min-height:52px;border:0;border-radius:14px;background:var(--blush-deep);color:#fff;font-family:var(--body);font-weight:700;font-size:1rem;cursor:pointer;margin:.3rem 0 1rem}
.cibtn.ghost{background:transparent;color:var(--fg-mute);border:1px solid var(--line);min-height:44px;font-size:.85rem}
.ciout{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1.1rem 1.15rem;margin-bottom:1rem;box-shadow:var(--shadow)}
.ciout.urgent{border-color:var(--blush-deep);border-width:2px}
.civerdict{font-family:var(--display);font-size:1.3rem;line-height:1.35;margin-bottom:.5rem}
.cilead{font-size:.95rem;line-height:1.6;color:var(--fg-mute);margin-bottom:1rem}
.ciblock{margin-bottom:1.2rem}
.ciblock h4{font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--fg-mute);margin-bottom:.5rem}
.ciblock.call h4{color:var(--blush-deep)}
.cirow{padding:.55rem 0;border-bottom:1px solid var(--line)}
.cirow:last-child{border-bottom:0}
.cirow b{display:block;font-size:.93rem;line-height:1.45;margin-bottom:.15rem}
.cirow span{font-size:.84rem;line-height:1.5;color:var(--fg-mute)}
.cicav{font-size:.84rem;line-height:1.6;color:var(--fg-mute);border-top:1px solid var(--line);padding-top:.8rem;margin:0}
.cicav b{color:var(--fg)}
.buys{display:grid;gap:.6rem}
.buy{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:.75rem .9rem;box-shadow:var(--shadow);display:grid;grid-template-columns:auto 1fr;gap:.2rem .75rem;align-items:start}
.buy.done{opacity:.5}
.buy.done .bn{text-decoration:line-through}
.buy input[type=checkbox]{grid-row:1/3;width:22px;height:22px;margin-top:.15rem;accent-color:var(--blush-deep);cursor:pointer;flex:none}
.buy .bh{display:flex;flex-wrap:wrap;gap:.4rem;align-items:baseline}
.buy .bn{font-weight:700;font-size:.98rem}
.buy .bbrand{font-size:.8rem;color:var(--fg-mute)}
.buy .bmeta{grid-column:2;display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;margin-top:.35rem}
.tag{font-size:.66rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;padding:.16rem .45rem;border-radius:999px;border:1px solid transparent;white-space:nowrap}
.tag.p-High{background:var(--blush);color:var(--blush-deep)}
.tag.p-Medium{background:var(--butter);color:var(--butter-deep)}
.tag.p-Low{background:var(--surface-2);color:var(--fg-mute);border-color:var(--line)}
.tag.cat{background:var(--surface-2);color:var(--fg-mute);border-color:var(--line)}
.tag.v-must{background:var(--sage);color:var(--sage-deep)}
.tag.v-skip{background:var(--avoid-bg);color:var(--avoid-fg)}
.tag.src-Added{background:var(--powder);color:var(--powder-deep)}
.tag.cost{background:transparent;border-color:var(--line);color:var(--fg-mute);font-variant-numeric:tabular-nums}
.buy .bnote{grid-column:2;font-size:.82rem;color:var(--fg-mute);margin-top:.4rem;line-height:1.5}
.buy .blinks{grid-column:2;display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem}
.buy .blinks a{font-size:.78rem;font-weight:700;color:var(--powder-deep);text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:1px}
.buy .blinks a.orig{color:var(--fg-mute)}
.buysum{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:.8rem .9rem;margin-bottom:.9rem;font-size:.85rem;color:var(--fg-mute);box-shadow:var(--shadow)}
.buysum b{color:var(--fg)}
.tot{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1.5rem;box-shadow:var(--shadow)}
.tot h3{font-size:1.2rem;margin-bottom:.15rem}
.tot .sub{font-size:.8rem;color:var(--fg-mute);margin-bottom:.9rem}
.totrow{display:grid;grid-template-columns:1fr auto;gap:.15rem .7rem;align-items:baseline;padding:.5rem 0;border-bottom:1px solid var(--line)}
.totrow:last-child{border-bottom:0}
.totrow.grand{border-top:2px solid var(--blush-deep);border-bottom:0;margin-top:.3rem;padding-top:.7rem}
.totrow .lbl{font-weight:700;font-size:.92rem}
.totrow.grand .lbl{font-size:1rem}
.totrow .amt{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}
.totrow.grand .amt{font-size:1.1rem;color:var(--blush-deep)}
.totrow .note{grid-column:1/-1;font-size:.76rem;color:var(--fg-mute)}
.totrow.opt .lbl,.totrow.opt .amt{font-weight:400;color:var(--fg-mute)}
.tot .seg{display:flex;gap:.4rem;margin-bottom:.9rem;flex-wrap:wrap}
.tot .seg button{min-height:40px;padding:0 .85rem;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--fg);font-family:var(--body);font-size:.82rem;font-weight:700;cursor:pointer}
.tot .seg button[aria-pressed="true"]{background:var(--blush);border-color:var(--blush-deep);color:var(--blush-deep)}
.tot .cav{font-size:.76rem;color:var(--fg-mute);border-top:1px solid var(--line);padding-top:.7rem;margin:1rem 0 0}
.yform{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.6rem;margin-bottom:1rem}
.yform label{display:flex;flex-direction:column;gap:.2rem;font-size:.7rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--fg-mute)}
.yform input{min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg);padding:0 .7rem;font-family:var(--body);font-size:1rem}
.slog{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1.5rem;box-shadow:var(--shadow)}
.slog-h{display:flex;flex-wrap:wrap;gap:.5rem;align-items:baseline;margin-bottom:.7rem}
.slog-h h3{font-size:1.2rem}
.slog-h span{font-size:.8rem;color:var(--fg-mute)}
.slog-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-bottom:1rem}
.slog-form label{display:flex;flex-direction:column;gap:.2rem;font-size:.7rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--fg-mute)}
.slog-form input{min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg);padding:0 .7rem;font-family:var(--body);font-size:1rem}
.slogbtn{min-height:44px;align-self:end;border:0;border-radius:12px;background:var(--blush-deep);color:#fff;font-family:var(--body);font-weight:700;font-size:.85rem;cursor:pointer}
.sbars{display:flex;align-items:flex-end;gap:3px;height:92px;padding:.4rem 0 0;border-bottom:1px solid var(--line);margin-bottom:.3rem}
.sbar{flex:1;min-width:6px;border-radius:4px 4px 0 0;background:var(--powder);position:relative}
.sbar[data-band="low"]{background:var(--caution-bg)}
.sbar[data-band="poor"]{background:var(--avoid-bg)}
.sbar.last{background:var(--powder-deep)}
.sbar span{position:absolute;top:-1.05rem;left:50%;transform:translateX(-50%);font-size:.62rem;font-weight:700;color:var(--fg-mute);font-variant-numeric:tabular-nums}
.saxis{display:flex;justify-content:space-between;font-size:.62rem;color:var(--fg-mute);margin-bottom:.9rem}
.srow{display:grid;grid-template-columns:auto 1fr auto;gap:.2rem .7rem;align-items:baseline;padding:.45rem 0;border-bottom:1px solid var(--line)}
.srow:last-of-type{border-bottom:0}
.srow .sd{font-variant-numeric:tabular-nums;font-size:.85rem;font-weight:700}
.srow .sw{font-size:.7rem;color:var(--powder-deep);font-weight:700}
.srow .ss{font-variant-numeric:tabular-nums;font-weight:700}
.srow .sfoot{grid-column:1/-1;display:flex;gap:.7rem;align-items:baseline;justify-content:space-between;font-size:.78rem;color:var(--fg-mute)}
.sdel{border:0;background:none;color:var(--fg-mute);cursor:pointer;font-size:.72rem;padding:.2rem 0;text-decoration:underline;flex:none}
.slog-empty{color:var(--fg-mute);font-size:.9rem;padding:.6rem 0 1rem}
.slog-note{font-size:.76rem;color:var(--fg-mute);border-top:1px solid var(--line);padding-top:.7rem;margin:1rem 0 0}
.vitals{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1.5rem;box-shadow:var(--shadow)}
.vitals-h{display:flex;flex-wrap:wrap;gap:.5rem;align-items:baseline;margin-bottom:.6rem}
.vitals-h .subtab{margin-left:auto}
.vitals-h h3{font-size:1.2rem}
.vitals-h span{font-size:.8rem;color:var(--fg-mute)}
.vgroup{font-size:.66rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg-mute);margin:.9rem 0 .35rem}
.vrow{display:grid;grid-template-columns:1fr auto;gap:.1rem .7rem;align-items:baseline;padding:.45rem 0;border-bottom:1px solid var(--line)}
.vrow:last-child{border-bottom:0}
.vrow .vn{font-weight:700;font-size:.92rem}
.vrow .vv{font-variant-numeric:tabular-nums;text-align:right;font-size:.92rem}
.vrow .vp{grid-column:1/-1;font-size:.86rem;margin-top:.05rem}
.vrow .vr{grid-column:1/-1;font-size:.74rem;color:var(--fg-mute);margin-top:.1rem}
.vpill{display:inline-flex;align-items:center;gap:.3rem;font-size:.62rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:.15rem .45rem;border-radius:999px;margin-left:.4rem;vertical-align:.08em}
.vpill.good{background:var(--safe-bg);color:var(--safe-fg)}
.vpill.watch{background:var(--caution-bg);color:var(--caution-fg)}
.vpill.urgent{background:var(--avoid-bg);color:var(--avoid-fg)}
.vpill.pending{background:var(--surface-2);color:var(--fg-mute)}
.firstlook{margin:0 0 1.5rem;background:var(--surface);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:var(--shadow)}
.firstlook img{display:block;width:100%;height:auto}
.firstlook figcaption{padding:.9rem 1.1rem;font-size:.9rem;color:var(--fg-mute);border-top:1px solid var(--line)}
.firstlook figcaption b{color:var(--fg);font-family:var(--display);font-weight:600}
details.films{margin-top:1.5rem;border:1px solid var(--line);border-radius:16px;padding:.8rem 1rem;background:var(--surface)}
details.films summary{cursor:pointer;font-weight:700;font-size:.9rem;color:var(--fg-mute)}
details.films img{display:block;width:100%;height:auto;margin-top:.8rem;border-radius:10px}
.prose li.task{list-style:none;margin-left:-1.25rem;display:flex;gap:.55rem;align-items:flex-start}
.prose li.task input{margin-top:.45rem;flex:none;accent-color:var(--blush-deep)}
.stage{margin-top:1rem;border-top:1px solid var(--line);padding-top:.9rem}
.stage h3{font-size:1rem;margin-bottom:.2rem}
.stage p{margin:.2rem 0 .6rem;font-size:.9rem;color:var(--fg-mute)}
.bd-summary{display:flex;flex-wrap:wrap;gap:.75rem;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:1rem 1.15rem;box-shadow:var(--shadow);margin-bottom:1rem}
.bd-summary div{flex:1 1 130px}
.bd-summary dt{font-size:.66rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg-mute)}
.bd-summary dd{margin:.1rem 0 0;font-family:var(--display);font-size:1.15rem}
.bd-detail{background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--blush-deep);border-radius:20px;padding:1rem 1.15rem;margin-bottom:1rem;box-shadow:var(--shadow)}
.bd-detail h3{font-size:1.3rem;margin-bottom:.15rem}
.bd-detail .ga{color:var(--fg-mute);font-size:.9rem;margin-bottom:.6rem}
.bd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:.55rem}
.bd-grid div{background:var(--surface-2);border-radius:12px;padding:.5rem .7rem}
.bd-grid dt{font-size:.62rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg-mute)}
.bd-grid dd{margin:.1rem 0 0;font-weight:700}
.band{display:inline-block;font-size:.66rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:.2rem .5rem;border-radius:999px}
.band.pre{background:var(--surface-2);color:var(--fg-mute)}
.band.early{background:var(--caution-bg);color:var(--caution-fg)}
.band.full{background:var(--safe-bg);color:var(--safe-fg)}
.band.late{background:var(--powder);color:var(--powder-deep)}
.band.post{background:var(--avoid-bg);color:var(--avoid-fg)}
.bd-legend{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.9rem}
.bd-month{margin-bottom:1.25rem}
.bd-month h3{font-size:.8rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg-mute);margin-bottom:.4rem;font-family:var(--body)}
.bd-dow,.bd-days{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.bd-dow span{text-align:center;font-size:.62rem;font-weight:700;color:var(--fg-mute);padding-bottom:.2rem}
.bd-day{aspect-ratio:1;border:1px solid var(--line);border-radius:10px;background:var(--surface);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;font-family:var(--body);color:var(--fg);padding:0;min-width:0}
.bd-day:disabled{cursor:default;opacity:.45}
.bd-day .n{font-size:.82rem;font-weight:700;font-variant-numeric:tabular-nums}
.bd-day .g{font-size:.54rem;color:var(--fg-mute);font-variant-numeric:tabular-nums}
.bd-day[data-band="early"]{background:var(--caution-bg);border-color:transparent}
.bd-day[data-band="full"]{background:var(--safe-bg);border-color:transparent}
.bd-day[data-band="late"]{background:var(--powder);border-color:transparent}
.bd-day[data-band="post"]{background:var(--avoid-bg);border-color:transparent}
.bd-day.edd{outline:2px solid var(--blush-deep);outline-offset:-2px}
.bd-day[aria-pressed="true"]{box-shadow:0 0 0 3px var(--blush-deep) inset}
.bd-blank{aspect-ratio:1}
.cal{display:grid;gap:.4rem}
.calrow{display:grid;grid-template-columns:96px 62px 1fr;gap:.8rem;align-items:baseline;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:.6rem .85rem}
.calrow .d{font-variant-numeric:tabular-nums;font-size:.82rem;color:var(--fg-mute)}
.calrow .g{font-family:var(--mono);font-size:.78rem;color:var(--powder-deep);font-weight:700}
.calrow .n{grid-column:1/-1;color:var(--fg-mute);font-size:.86rem}
@media (max-width:560px){.calrow{grid-template-columns:96px 1fr}}

footer{border-top:1px solid var(--line);margin-top:3rem;padding-top:1.25rem;color:var(--fg-mute);font-size:.84rem;max-width:68ch}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}

/* ---- rebuilt UI: home cards, weight, prayer, buy phases ---------------- */
.card{background:var(--surface);border:1px solid var(--line);border-radius:16px;
  padding:1rem 1rem 1.1rem;margin:1rem 0;box-shadow:var(--shadow)}
.card-h{font-family:var(--display);font-size:1.15rem;margin:0 0 .7rem;
  letter-spacing:-.01em;color:var(--fg)}

.hw-big{font-family:var(--display);font-size:2.1rem;line-height:1.05;
  letter-spacing:-.02em;color:var(--blush-deep)}
.hw-sub{margin-top:.25rem;font-size:.93rem;color:var(--fg)}
.hw-rule{margin-top:1.5rem;font-size:.85rem;color:var(--fg-mute)}
.hw-table{margin-top:.9rem;border-top:1px solid var(--line);padding-top:.6rem}
.hw-table summary{cursor:pointer;font-size:.88rem;color:var(--fg-mute)}
.hw-t{width:100%;border-collapse:collapse;margin-top:.6rem;font-size:.86rem}
.hw-t th{text-align:left;font-weight:700;color:var(--fg-mute);font-size:.72rem;
  text-transform:uppercase;letter-spacing:.06em;padding:.3rem .4rem}
.hw-t td{padding:.32rem .4rem;border-top:1px solid var(--line)}
.hw-t tr.is-now{background:var(--blush)}
.hw-t tr.is-now td{font-weight:700;color:var(--blush-deep)}

.pray h3{font-family:var(--display);font-size:1.05rem;margin:0 0 .5rem;
  color:var(--sage-deep);font-weight:500}
.pray .prose p{margin:.4rem 0}
.praymeta{margin-top:.7rem;font-size:.8rem;color:var(--fg-mute)}
.macarthur{margin-top:1rem;border-top:1px solid var(--line);padding-top:.7rem}
.macarthur summary{cursor:pointer;font-family:var(--display);font-size:.95rem;
  color:var(--powder-deep)}
.mac p{margin:.55rem 0;font-size:.92rem;line-height:1.6}
.mac p:first-child{margin-top:.7rem}

.buyphase{margin:1.4rem 0 0}
.buyphase-h{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;
  font-family:var(--display);font-size:1.02rem;font-weight:500;margin:0 0 .25rem;
  color:var(--fg)}
.buyn{display:inline-grid;place-items:center;width:1.5rem;height:1.5rem;
  border-radius:50%;background:var(--blush-deep);color:#fff;font-size:.78rem;
  font-weight:700;flex:none}
.buyct{font-size:.72rem;color:var(--fg-mute);border:1px solid var(--line);
  border-radius:999px;padding:.08rem .45rem}
.buywhy{margin:.1rem 0 .65rem;font-size:.85rem;color:var(--fg-mute);
  padding-left:2rem}

.gallery{display:grid;gap:.9rem}
.shot{margin:0}
.shot img{width:100%;border-radius:12px;display:block;background:#2b2b2b}
.shot figcaption{margin-top:.4rem;font-size:.84rem;color:var(--fg-mute)}
.shot figcaption b{color:var(--fg)}
.shot figcaption span{display:block;margin-top:.15rem}
.chklist{display:grid;gap:.2rem}
.chk{padding:.8rem 0;border-top:1px solid var(--line)}
.chk:first-child{border-top:0;padding-top:0}
.chk h3{font-family:var(--display);font-size:1rem;font-weight:500;margin:0 0 .3rem;
  color:var(--fg);line-height:1.3}
.chk-plain{margin:0 0 .5rem;font-size:.95rem;line-height:1.5;color:var(--fg)}
.chk details summary{cursor:pointer;font-size:.82rem;color:var(--powder-deep)}
.chk details[open] summary{margin-bottom:.5rem}

/* ---- warmer, bigger, more colour --------------------------------------- */
.hero{background:linear-gradient(145deg,#FDEFE4 0%,#F8DEE2 55%,#EFE2F0 100%);
  border:0;border-radius:22px;padding:1.25rem 1.15rem 1.1rem;display:block;
  box-shadow:0 10px 30px -18px rgba(140,79,79,.45)}
.hero-top{display:block}
.hero .hero-now{font-family:var(--display);font-size:2.35rem;line-height:1.02;
  letter-spacing:-.025em;color:#6B3550}
.hero .hero-meta{color:#8C4F6B;font-size:.92rem;margin-top:.15rem;opacity:.95}
.hero-bar{margin:.95rem 0 .55rem;height:9px;border-radius:999px;
  background:rgba(140,79,79,.16);overflow:hidden}
.hero-bar span{display:block;height:100%;border-radius:999px;
  background:linear-gradient(90deg,#E8A0A8,#C97B93 70%,#A86A8E);
  transition:width .6s cubic-bezier(.2,.7,.2,1)}
.hero-foot{display:flex;justify-content:space-between;align-items:baseline;
  gap:.6rem;font-size:.86rem;color:#8C4F6B}
.hero-foot b{font-size:1rem;color:#6B3550}

.hw{display:block}
.hw-bar{position:relative;display:block;width:100%;height:8px;border-radius:999px;margin:.75rem 0 .3rem;
  background:linear-gradient(90deg,#F4D9D9,#CDE0D0 50%,#F4D9D9)}
.hw-bar-fill{position:absolute;inset:0;border-radius:999px;
  box-shadow:inset 0 0 0 1px rgba(74,74,74,.06)}
.hw-bar-lo,.hw-bar-hi{position:absolute;top:11px;font-size:.72rem;color:var(--fg-mute)}
.hw-bar-lo{left:0}
.hw-bar-hi{right:0}

.card{border-radius:20px}
.card-h{font-size:1.2rem}
.view-title{letter-spacing:-.02em}

/* trimester colour, carried through the week grid */
.rail .wk[data-tri="1"]{background:#FDF0E6;border-color:#F0D9C4}
.rail .wk[data-tri="2"]{background:#EAF3EC;border-color:#CDE0D0}
.rail .wk[data-tri="3"]{background:#EDF1F7;border-color:#CFE0EC}
.rail .wk.is-now{background:#8C4F4F;border-color:#8C4F4F;color:#fff;
  transform:scale(1.08);box-shadow:0 6px 14px -6px rgba(140,79,79,.6)}
.rail .wk{transition:transform .15s ease, box-shadow .15s ease}
.rail .wk:active{transform:scale(.94)}

.moredetail{margin-top:1rem;border-top:1px solid var(--line);padding-top:.75rem}
.moredetail summary{cursor:pointer;font-family:var(--display);font-size:1rem;
  color:var(--powder-deep)}
.moredetail[open] summary{margin-bottom:.6rem}

.sizeart{display:flex;align-items:center;gap:1rem;padding:1rem .9rem;
  background:linear-gradient(135deg,#FDF2E7,#F8E4E6);border-radius:16px;
  margin:.1rem 0 .9rem}
.sizeart svg{flex:none;display:block;overflow:visible}
.sz{fill:#E3A08F}
.sz .leaf{fill:#8FB39A}
.sz .rib{fill:none;stroke:rgba(255,255,255,.55);stroke-width:3;stroke-linecap:round}
.sz-seed,.sz-berry{fill:#C98B7A}
.sz-plum{fill:#C2798C}
.sz-lemon{fill:#E8B761}
.sz-pear{fill:#A9BE7E}
.sz-long{fill:#E9A95C}
.sz-round{fill:#D98F7E}
.sz-gourd{fill:#D98453}
.sz-big{fill:#86A878}
.sizeart-t{line-height:1.3}
.sizeart-t b{display:block;font-family:var(--display);font-size:1.5rem;
  color:#8C4F4F;letter-spacing:-.01em}
.sizeart-t span{font-size:.82rem;color:var(--fg-mute)}

/* ---- seven tabs have to fit a 390px phone ------------------------------ */
.tabs-in{overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.tabs-in::-webkit-scrollbar{display:none}
@media (max-width:430px){
  .tabs-in{padding-inline:10px;gap:0}
  .tab{font-size:.78rem;padding:.7rem .42rem;letter-spacing:-.01em}
}

/* ---- the month tables read as cards on a phone ------------------------- */
/* Three columns of prose do not fit 390px; the third was being cut off. */
@media (max-width:620px){
  #r-y1 table,#r-y2 table,#r-y3 table,
  #r-y1 tbody,#r-y2 tbody,#r-y3 tbody,
  #r-y1 tr,#r-y2 tr,#r-y3 tr,
  #r-y1 td,#r-y2 td,#r-y3 td{display:block;width:auto}
  #r-y1 thead,#r-y2 thead,#r-y3 thead{display:none}
  /* table has a global min-width:420px for the scrolling wrapper; the card
     layout must drop it or the rows stay 420px wide inside a 390px phone. */
  #r-y1 table,#r-y2 table,#r-y3 table{border:0;background:none;min-width:0;width:100%}
  #r-y1 .tw,#r-y2 .tw,#r-y3 .tw{overflow-x:visible;border:0;background:none;border-radius:0}
  #r-y1 tr,#r-y2 tr,#r-y3 tr{background:var(--surface);border:1px solid var(--line);
    border-radius:16px;padding:.85rem .95rem 1rem;margin:0 0 .7rem;
    box-shadow:var(--shadow)}
  #r-y1 td,#r-y2 td,#r-y3 td{border:0;padding:0}
  #r-y1 td:first-child,#r-y2 td:first-child,#r-y3 td:first-child{
    font-family:var(--display);font-size:1.45rem;line-height:1;color:#8C4F4F;
    margin-bottom:.5rem}
  /* A label before the number reads correctly at every value; "1 months"
     does not. */
  #r-y1 td:first-child::before,#r-y2 td:first-child::before,#r-y3 td:first-child::before{
    content:"Month ";font-family:var(--body);font-size:.72rem;font-weight:700;
    letter-spacing:.08em;text-transform:uppercase;color:var(--fg-mute)}
  #r-y1 td:nth-child(2),#r-y2 td:nth-child(2),#r-y3 td:nth-child(2),
  #r-y1 td:nth-child(3),#r-y2 td:nth-child(3),#r-y3 td:nth-child(3){
    font-size:.93rem;line-height:1.5}
  #r-y1 td:nth-child(2)::before,#r-y2 td:nth-child(2)::before,#r-y3 td:nth-child(2)::before,
  #r-y1 td:nth-child(3)::before,#r-y2 td:nth-child(3)::before,#r-y3 td:nth-child(3)::before{
    display:block;font-size:.68rem;font-weight:700;letter-spacing:.09em;
    text-transform:uppercase;color:var(--fg-mute);margin:.55rem 0 .15rem}
  #r-y1 td:nth-child(2)::before,#r-y2 td:nth-child(2)::before,#r-y3 td:nth-child(2)::before{
    content:"He can"}
  #r-y1 td:nth-child(3)::before,#r-y2 td:nth-child(3)::before,#r-y3 td:nth-child(3)::before{
    content:"What that asks of you"}
}

.buydl{background:linear-gradient(135deg,#FDF2E7,#F8E4E6);border-radius:14px;
  padding:.8rem .9rem;margin:0 0 .9rem;font-size:.9rem;line-height:1.5;color:#6B3550}
.buydl b{color:#8C4F4F}
.buywhen{margin:.15rem 0 .1rem;padding-left:2rem;font-size:.82rem;
  color:var(--blush-deep);letter-spacing:.01em}
.buywhen b{font-weight:700}

/* ---- the Days tables are two columns and get read daily ----------------- */
/* The global min-width:420px puts them in a side-scroller, which is the wrong
   gesture for a timetable you scan down. Two columns fit 390px fluidly. */
@media (max-width:620px){
  #view-days table{min-width:0;width:100%}
  #view-days .tw{overflow-x:visible}
  #view-days td:first-child,#view-days th:first-child{width:30%}
  #view-days td{padding-block:.55rem;vertical-align:top}
}
</style>

<header class="top">
  <div class="top-in">
    ${LOGO}
    <div><span class="wordmark">The Cub Handbook</span><span class="top-sub">Dani &amp; Nico &middot; Makati</span></div>
    <div class="top-actions">
      <button class="iconbtn" id="theme" type="button" aria-label="Switch theme">&#9681;</button>
      <button class="iconbtn alarm" id="toflags" type="button">When to call</button>
    </div>
  </div>
</header>

<nav class="tabs"><div class="tabs-in" role="tablist">
${TABS.map(([id, label], n) => `<button class="tab" role="tab" id="tab-${id}" data-view="${id}" aria-selected="${n === 0}">${label}</button>`).join('')}
</div></nav>

<main>
<section class="view" id="view-home">
  <div class="hero">
    <div class="hero-top">
      <div class="hero-now" id="now-week">&nbsp;</div>
      <div class="hero-meta" id="now-meta">&nbsp;</div>
    </div>
    <div class="hero-bar"><span id="now-bar"></span></div>
    <div class="hero-foot">
      <span id="now-day">&nbsp;</span>
      <span><b id="now-count">&nbsp;</b> until ${new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(EDD + 'T00:00:00Z'))}</span>
    </div>
  </div>

  <section class="card" aria-labelledby="wt-h">
    <h2 id="wt-h" class="card-h">Weight this week</h2>
    <div id="home-weight"></div>
  </section>

  <section class="card" aria-labelledby="cal-h">
    <h2 id="cal-h" class="card-h">The pregnancy, week by week</h2>
    <div id="rails"></div>
    <div id="weekcard"></div>
  </section>

  <section class="card" aria-labelledby="pray-h">
    <h2 id="pray-h" class="card-h">Prayer for today</h2>
    <div id="prayer-today"></div>
    <details class="macarthur" open>
      <summary>Build Me A Son &mdash; General Douglas MacArthur</summary>
      <div class="prose mac">
        <p>Build me a son, O Lord, who will be strong enough to know when he is weak, and brave enough to face himself when he is afraid; one who will be proud and unbending in honest defeat, and humble and gentle in victory.</p>
        <p>Build me a son whose wishes will not take the place of deeds; a son who will know Thee&mdash;and that to know himself is the foundation-stone of knowledge.</p>
        <p>Lead him, I pray, not in the path of ease and comfort, but under the stress and spur of difficulties and challenge. Here let him learn to stand up in the storm; here let him learn compassion for those who fail.</p>
        <p>Build me a son whose heart will be clean, whose goal will be high, a son who will master himself before he seeks to master other men, one who will reach into the future, yet never forget the past.</p>
        <p>And after all these things are his, give him, I pray, enough of a sense of humor, so that he may always be serious, yet never take himself too seriously. Give him humility, so that he may always remember the simplicity of true greatness, the open mind of true wisdom, and the meekness of true strength.</p>
      </div>
    </details>
  </section>

  <p class="installtip">On iPhone: <b>Share &rarr; Add to Home Screen</b> puts this one tap away, and the week updates itself each morning.</p>
</section>

${panel('move', 'Move', `<div class="prose">${prose.move}</div>`,
  `<p class="lede">Written routines first &mdash; they need no internet. Links below them, for when you want someone counting you through it.</p>`)}

${panel('buy', 'Buy', `<div id="buylist" class="buys"></div>`,
  `<p class="lede">In the order it makes sense to buy. Tick as you go &mdash; saved on this device only.</p>`)}

${panel('raise', 'Raise', `
  <div class="sub" role="tablist">
    <button class="subtab" role="tab" data-sub="r-why" aria-selected="true">The charter</button>
    <button class="subtab" role="tab" data-sub="r-y1" aria-selected="false">Year 1</button>
    <button class="subtab" role="tab" data-sub="r-y2" aria-selected="false">Year 2</button>
    <button class="subtab" role="tab" data-sub="r-y3" aria-selected="false">Year 3</button>
    <button class="subtab" role="tab" data-sub="r-check" aria-selected="false">Is it working</button>
  </div>
  <div class="prose subview" id="r-why">${prose.raiseCharter}${prose.raiseStance}${prose.raiseYaya}</div>
  <div class="prose subview" id="r-y1" hidden>${prose.raiseY1}</div>
  <div class="prose subview" id="r-y2" hidden>${prose.raiseY2}</div>
  <div class="prose subview" id="r-y3" hidden>${prose.raiseY3}</div>
  <div class="prose subview" id="r-check" hidden>${prose.raiseWorking}${prose.raiseEnd}</div>`,
  `<p class="lede">What MacArthur asked for, turned into what it means before he can walk or talk.</p>`)}

${panel('days', 'Days', `
  <div class="sub" role="tablist">
    <button class="subtab" role="tab" data-sub="d-ideas" aria-selected="true">The four ideas</button>
    <button class="subtab" role="tab" data-sub="d-new" aria-selected="false">0–6 wk</button>
    <button class="subtab" role="tab" data-sub="d-six" aria-selected="false">6 wk–3 mo</button>
    <button class="subtab" role="tab" data-sub="d-three" aria-selected="false">3–6 mo</button>
    <button class="subtab" role="tab" data-sub="d-depart" aria-selected="false">Caveats</button>
  </div>
  <div class="prose subview" id="d-ideas">${prose.daysIdeas}</div>
  <div class="prose subview" id="d-new" hidden>${prose.daysNewborn}</div>
  <div class="prose subview" id="d-six" hidden>${prose.daysSix}</div>
  <div class="prose subview" id="d-three" hidden>${prose.daysThree}</div>
  <div class="prose subview" id="d-depart" hidden>${prose.daysDepart}</div>`,
  `<p class="lede">What a day looks like, nought to six months — the French rhythm, with the places it needs correcting marked.</p>`)}

${panel('nico', 'Nico', `
  <div class="sub" role="tablist">
    <button class="subtab" role="tab" data-sub="n-now" aria-selected="true">Right now</button>
    <button class="subtab" role="tab" data-sub="n-birth" aria-selected="false">At the birth</button>
    <button class="subtab" role="tab" data-sub="n-after" aria-selected="false">After</button>
  </div>
  <div class="prose subview" id="n-now">${prose.nicoStages}</div>
  <div class="prose subview" id="n-birth" hidden>${prose.nicoPlaybook}${prose.nicoBag}</div>
  <div class="prose subview" id="n-after" hidden>${prose.nicoAfter}${prose.nicoSkills}</div>`,
  `<p class="lede">What to do, when. Three screens, nothing else.</p>`)}

${panel('birth', 'Birth', `
  <div class="sub" role="tablist">
    <button class="subtab" role="tab" data-sub="b-flags" aria-selected="true">When to call</button>
    <button class="subtab" role="tab" data-sub="b-plan" aria-selected="false">The plan</button>
    <button class="subtab" role="tab" data-sub="b-date" aria-selected="false">The date &amp; signs</button>
  </div>
  <div class="subview" id="b-flags">${(() => {
    const [urgent, detail] = prose.redFlags.split('<h3>More on each of these</h3>');
    return `<div class="prose">${urgent}</div>` + (detail
      ? `<details class="moredetail"><summary>More on each of these</summary><div class="prose">${detail}</div></details>`
      : '');
  })()}</div>
  <div class="prose subview" id="b-plan" hidden>${prose.birthplan}</div>
  <div class="subview" id="b-date" hidden>
    <div id="bd-summary" class="bd-summary"></div>
    <div id="bd-detail"></div>
    <div class="bd-legend" id="bd-legend"></div>
    <div id="bd-cal"></div>
    <div class="prose">${prose.birthday}</div>
  </div>`)}

${panel('results', 'Results', `
  <section class="card">
    <h2 class="card-h">The pictures</h2>
    <div class="gallery">${SCANS.map((s) => `
      <figure class="shot">
        <img src="${s.src}" alt="Ultrasound, ${s.when} 2026, ${s.ga}." loading="lazy">
        <figcaption><b>${s.when}</b> &middot; ${s.ga}<span>${s.cap}</span></figcaption>
      </figure>`).join('')}</div>
  </section>

  <section class="card">
    <h2 class="card-h">Every visit</h2>
    <div class="chklist">${checkups.map((c) => `
      <article class="chk">
        <h3>${c.heading}</h3>
        ${c.plain ? `<p class="chk-plain">${c.plain}</p>` : ''}
        <details><summary>All the detail</summary><div class="prose">${c.html}</div></details>
      </article>`).join('')}</div>
  </section>

  <section class="card">
    <h2 class="card-h">What you are taking</h2>
    <div class="prose">${prose.meds}</div>
  </section>

  <section class="vitals card" aria-labelledby="vitals-h">
    <div class="vitals-h"><h2 id="vitals-h" class="card-h">Every number</h2><span id="vitals-count"></span></div>
    <div id="vitals-list"></div>
  </section>`,
  `<p class="lede">Newest first. One line each &mdash; open any of them for the whole story.</p>`)}

<footer>
  <p>General information, not medical advice &mdash; Dra. Villafria&rsquo;s guidance comes first, and in an emergency go to the Makati Med ER.</p>
</footer>
</main>

<script>
const DATA = ${data};
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const MS = 86400000;
const TRI_NAME = {1:"First trimester \\u00b7 weeks 4\\u201313", 2:"Second trimester \\u00b7 weeks 14\\u201327", 3:"Third trimester \\u00b7 weeks 28\\u201340"};

/* ---- theme ------------------------------------------------------------- */
try {
  const saved = localStorage.getItem('cub-theme');
  if (saved) document.documentElement.dataset.theme = saved;
} catch (e) { /* private window; system theme still applies */ }

$('#theme').addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('cub-theme', root.dataset.theme); } catch (e) {}
});

/* ---- dating ------------------------------------------------------------ */
const civil = (s) => new Date(s + 'T00:00:00Z').getTime();
function gestation(onDate) {
  const daysToGo = Math.round((civil(DATA.edd) - onDate) / MS);
  const total = Math.max(280 - daysToGo, 0);
  return { weeks: Math.floor(total / 7), days: total % 7, daysToGo };
}
const todayIso = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const todayManila = () =>
  civil(new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Manila', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date()));

const now = gestation(todayManila());
$('#now-week').textContent = now.weeks < 4 ? 'Not long now' : 'Week ' + now.weeks + ', Day ' + now.days;
$('#now-meta').textContent = now.daysToGo < 0
  ? Math.abs(now.daysToGo) + ' days past the due date'
  : 'Trimester ' + (now.weeks >= 28 ? 3 : now.weeks >= 14 ? 2 : 1);
$('#now-count').textContent = now.daysToGo >= 0 ? now.daysToGo + ' days' : '\\u2014';
(() => {
  const done = Math.min(Math.max(280 - now.daysToGo, 0), 280);
  $('#now-bar').style.width = (done / 280 * 100).toFixed(1) + '%';
  $('#now-day').textContent = 'Day ' + done + ' of 280';
})();

/* ---- the one live deadline --------------------------------------------- */
/* This slot carries whatever is closest to running out. It counted down to the
   repeat scan, then forward from the heartbeat, then down to the NT window,
   which closed on 20 November without one. The anomaly scan is now the thing
   with a clock on it: it counts down to the window opening, then to it closing,
   then falls back to the last scan, because "how long since" is what is worth
   knowing when nothing is pending. */
// Derived from the due date rather than written down, so that moving the EDD
// moves the window with it. These two went stale the moment the date shifted by
// a day; a scan date is a calendar fact, but a window is arithmetic.
const atWeek = (w) => new Date(civil(DATA.edd) - (40 - w) * 7 * MS).toISOString().slice(0, 10);
const ANOMALY_OPENS = atWeek(18);
const ANOMALY_CLOSES = atWeek(22);
const LAST_SCAN = '2026-12-23';
const LAST_SCAN_NOTE = '155 bpm, all twelve structures normal';
(() => {
  const el = $('#scan-deadline');
  if (!el) return;
  const days = (d) => Math.round((civil(d) - todayManila()) / MS);
  const plural = (n) => n + ' day' + (n === 1 ? '' : 's');
  const toOpen = days(ANOMALY_OPENS);
  const toClose = days(ANOMALY_CLOSES);
  if (toOpen > 0) {
    el.textContent = '\u23f3 Anomaly scan window opens in ' + plural(toOpen);
    return;
  }
  if (toClose > 0) {
    el.textContent = '\u23f3 Anomaly scan window closes in ' + plural(toClose);
    return;
  }
  if (toClose === 0) {
    el.textContent = '\u23f3 Anomaly scan window closes today';
    return;
  }
  const since = days(LAST_SCAN) * -1;
  el.textContent = since <= 0
    ? '\u2665 Scan today \u2014 ' + LAST_SCAN_NOTE
    : '\u2665 Last scan ' + plural(since) + ' ago \u2014 ' + LAST_SCAN_NOTE;
})();

/* ---- week rails -------------------------------------------------------- */
const rails = $('#rails');
[1,2,3].forEach(t => {
  const wrap = document.createElement('div');
  wrap.className = 'tri';
  wrap.innerHTML = '<div class="tri-h">' + TRI_NAME[t] + '</div><div class="rail"></div>';
  const rail = $('.rail', wrap);
  DATA.weeks.filter(w => w.trimester === t).forEach(w => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'wk' + (w.week === now.weeks ? ' is-now' : '') + (w.feasts.length ? ' has-feast' : '');
    b.dataset.tri = t;
    b.dataset.week = w.week;
    b.setAttribute('aria-pressed', 'false');
    b.textContent = w.week;
    b.title = 'Week ' + w.week;
    b.addEventListener('click', () => showWeek(w.week));
    rail.appendChild(b);
  });
  rails.appendChild(wrap);
});

/* ---- size illustration -------------------------------------------------- */
/* Lengths are the usual averages: crown-to-rump to week 20, crown-to-heel from
   week 21, which is how the measurement is actually taken. The jump between
   them is real, so the drawing scales on a gentle curve and the honest number
   is printed beside it. */
const SIZE_CM = {
  4: 0.1, 5: 0.2, 6: 0.5, 7: 1.0, 8: 1.6, 9: 2.3, 10: 3.1, 11: 4.1, 12: 5.4,
  13: 7.4, 14: 8.7, 15: 10.1, 16: 11.6, 17: 13.0, 18: 14.2, 19: 15.3, 20: 16.4,
  21: 26.7, 22: 27.8, 23: 28.9, 24: 30.0, 25: 34.6, 26: 35.6, 27: 36.6,
  28: 37.6, 29: 38.6, 30: 39.9, 31: 41.1, 32: 42.4, 33: 43.7, 34: 45.0,
  35: 46.2, 36: 47.4, 37: 48.6, 38: 49.8, 39: 50.7, 40: 51.2,
};

const SHAPES = {
  seed:   '<ellipse cx="50" cy="52" rx="16" ry="12" transform="rotate(-18 50 52)"/>',
  berry:  '<circle cx="50" cy="56" r="26"/><path d="M50 30c2-9 8-13 15-14-1 8-6 13-15 14z" class="leaf"/>',
  plum:   '<ellipse cx="50" cy="55" rx="28" ry="32"/><path d="M50 23c1-8 7-12 14-13-1 7-5 12-14 13z" class="leaf"/>',
  lemon:  '<path d="M50 20c18 0 30 14 30 32S68 86 50 86 20 70 20 52 32 20 50 20z"/><path d="M50 16c3-6 9-8 14-8-2 6-7 9-14 8z" class="leaf"/>',
  pear:   '<path d="M50 88c-16 0-26-12-26-24 0-10 7-15 10-22 3-6 4-14 16-14s13 8 16 14c3 7 10 12 10 22 0 12-10 24-26 24z"/><path d="M50 26c1-8 7-12 13-13-1 7-5 12-13 13z" class="leaf"/>',
  long:   '<path d="M38 18c14 0 26 16 28 38 2 20-4 32-14 32S32 74 30 52C28 32 28 18 38 18z" transform="rotate(12 50 52)"/>',
  round:  '<circle cx="50" cy="53" r="33"/><path d="M50 18c2-9 8-13 15-14-1 8-6 13-15 14z" class="leaf"/>',
  gourd:  '<path d="M50 90c-18 0-28-13-28-26 0-12 8-17 11-26 3-8 3-18 17-18s14 10 17 18c3 9 11 14 11 26 0 13-10 26-28 26z"/><path d="M50 20c1-8 7-12 13-13-1 7-5 12-13 13z" class="leaf"/>',
  big:    '<circle cx="50" cy="54" r="36"/><path d="M26 42c14-7 34-7 48 0" class="rib"/><path d="M24 56c16-6 36-6 52 0" class="rib"/>',
};

const shapeFor = (w) =>
  w <= 6 ? 'seed' : w <= 9 ? 'berry' : w <= 13 ? 'plum' : w <= 16 ? 'lemon'
  : w <= 18 ? 'pear' : w <= 21 ? 'long' : w <= 27 ? 'round'
  : w <= 38 ? 'gourd' : 'big';

function sizeArt(w) {
  const cm = SIZE_CM[w] || 0;
  // A cube root keeps a poppy seed visible and a pumpkin on the page.
  const span = Math.max(0.18, Math.min(1, Math.cbrt(cm / 51.2)));
  const px = Math.round(34 + span * 86);
  const how = w <= 20 ? 'head to bottom' : 'head to heel';
  const inch = (cm / 2.54).toFixed(cm < 2.5 ? 2 : 1);
  return '<div class="sizeart">' +
    '<svg viewBox="0 0 100 100" width="' + px + '" height="' + px + '" aria-hidden="true" class="sz sz-' + shapeFor(w) + '">' +
      SHAPES[shapeFor(w)] +
    '</svg>' +
    '<div class="sizeart-t"><b>' + (cm < 1 ? cm.toFixed(1) : cm.toFixed(cm < 10 ? 1 : 0)) + ' cm</b>' +
    '<span>' + inch + ' in &middot; ' + how + '</span></div></div>';
}

function showWeek(n) {
  const w = DATA.weeks.find(x => x.week === n);
  if (!w) return;
  $$('.wk').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.week) === n)));

  const field = (label, val) => val ? '<div class="field"><dt>' + label + '</dt><dd>' + val + '</dd></div>' : '';
  const feasts = w.feasts.length
    ? '<div class="aside"><div class="aside-h" style="color:var(--fg-mute)">Falls in this week</div>' +
      w.feasts.map(f => '<div class="feast"><span class="d">' + f.date + '</span><span><b>' + f.feast + '</b> &mdash; ' + f.note + '</span></div>').join('') +
      '</div>'
    : '';
  $('#weekcard').innerHTML =
    '<div class="wkcard"><div class="wkcard-h">' +
      '<h3>Week ' + w.week + '</h3>' +
      '<span class="chip t' + w.trimester + '">Trimester ' + w.trimester + '</span>' +
      '<span class="size">roughly the size of ' + w.size + '</span>' +
    '</div>' + sizeArt(w.week) + '<dl class="fields">' +
      field('Baby', w.baby) + field('You', w.you) + field('Tests', w.tests) +
      field('Nutrition', w.nutrition) + field('Stretch', w.stretch) + field('Filipino life', w.filipino) +
    '</dl></div>' + feasts;
}
showWeek(Math.min(Math.max(now.weeks, 4), 40));

/* ---- weight ------------------------------------------------------------- */
/*
 * IOM 2009 bands, drawn as a shaded range rather than a line to stay on the
 * right side of. The guide is explicit that this is never a pass/fail and never
 * red: the band is a calm wash, the reading is one series over it, and the
 * wording for a point outside the band says what to do, not what went wrong.
 *
 * Setup (height, pre-pregnancy weight) and every reading are localStorage —
 * this is the most personal data on the page and it does not leave the device.
 */
const WT_KEY = 'cub-weight-v1';

const GAIN_BANDS = [
  { max: 18.5, label: 'Under 18.5', total: [12.5, 18], weekly: [0.44, 0.58] },
  { max: 25, label: '18.5 to 24.9', total: [11.5, 16], weekly: [0.35, 0.5] },
  { max: 30, label: '25 to 29.9', total: [7, 11.5], weekly: [0.23, 0.33] },
  { max: Infinity, label: '30 and above', total: [5, 9], weekly: [0.17, 0.27] },
];
const T1_GAIN = [0.5, 2];
const STEADY_FROM = 13;

/* Dani's own figures, given 21 Nov 2026. Seeded as the defaults so the tracker
   works on a fresh device without a setup step; anything saved on the device
   still wins, so editing them in the app is never overwritten from here. */
const KNOWN = { height: 160, pre: 50 };

const loadWt = () => {
  const base = () => ({ height: KNOWN.height, pre: KNOWN.pre, units: 'metric', log: [] });
  try {
    const raw = localStorage.getItem(WT_KEY);
    const v = raw ? JSON.parse(raw) : null;
    if (!v || typeof v !== 'object') return base();
    return {
      height: v.height ?? KNOWN.height,
      pre: v.pre ?? KNOWN.pre,
      units: v.units === 'imperial' ? 'imperial' : 'metric',
      log: Array.isArray(v.log) ? v.log : [],
    };
  } catch (e) {
    return base();
  }
};
let wt = loadWt();

/*
 * Height in feet and weight in pounds are how plenty of people here actually
 * know their own numbers, so both are first-class rather than something to
 * convert in your head before typing. Everything is stored in cm and kg; the
 * unit choice only decides what the form asks for.
 */
const LB_PER_KG = 2.2046226218;
const toKg = (v, units) => (units === 'imperial' ? v / LB_PER_KG : v);
const fromKg = (v, units) => (units === 'imperial' ? v * LB_PER_KG : v);
const cmFromFtIn = (ft, inch) => (ft * 12 + inch) * 2.54;
const ftInFromCm = (cm) => {
  const total = Math.round(cm / 2.54);
  return { ft: Math.floor(total / 12), inch: total % 12 };
};
const wUnit = () => (wt.units === 'imperial' ? 'lb' : 'kg');

/** A number from a field, or null — never a silent NaN posing as zero. */
const fieldNum = (sel) => {
  const el = $(sel);
  if (!el) return null;
  const raw = el.value.trim().replace(',', '.');
  if (raw === '') return null;
  const v = Number(raw);
  return Number.isFinite(v) ? v : null;
};

/** Says what is wrong, where the reader can see it. */
const showWtError = (sel, msg) => {
  const el = $(sel);
  if (el) el.textContent = msg || '';
};
const saveWt = () => {
  try { localStorage.setItem(WT_KEY, JSON.stringify(wt)); return true; } catch (e) { return false; }
};

const gainBandFor = (bmi) => GAIN_BANDS.find((b) => bmi < b.max);

/** Recommended cumulative gain at a gestational week, as [low, high] kg. */
function gainRange(week, band) {
  if (week <= 0) return [0, 0];
  if (week <= STEADY_FROM) {
    const f = week / STEADY_FROM;
    return [T1_GAIN[0] * f, T1_GAIN[1] * f];
  }
  const extra = week - STEADY_FROM;
  return [T1_GAIN[0] + band.weekly[0] * extra, T1_GAIN[1] + band.weekly[1] * extra];
}

/** Gestational week as a decimal, for plotting a reading against the band. */
function weekOn(dateStr) {
  const total = 280 - Math.round((civil(DATA.edd) - civil(dateStr)) / MS);
  return total / 7;
}

const kg = (n) => (Math.round(n * 10) / 10).toFixed(1);

function weightChart(band, readings) {
  // One conversion at the edge: everything inside the chart is in display units.
  const u = (v) => fromKg(v, wt.units);
  const W = 340, H = 190, L = 30, R = 12, T = 12, B = 22;
  const iw = W - L - R, ih = H - T - B;
  const wkMax = 41;
  const yMax = Math.max(u(gainRange(wkMax, band)[1]), ...readings.map((r) => u(r.gain)), 2) + (wt.units === 'imperial' ? 4 : 1.5);
  const yMin = Math.min(0, ...readings.map((r) => u(r.gain))) - (wt.units === 'imperial' ? 1.5 : 0.5);
  const x = (w) => L + (w / wkMax) * iw;
  const y = (g) => T + ih - ((g - yMin) / (yMax - yMin)) * ih;

  const steps = [];
  for (let w = 0; w <= wkMax; w += 0.5) steps.push(w);
  const lo = steps.map((w) => [x(w), y(u(gainRange(w, band)[0]))]);
  const hi = steps.map((w) => [x(w), y(u(gainRange(w, band)[1]))]);
  const areaPath = 'M' + hi.map((p) => p.join(' ')).join(' L ') +
    ' L ' + [...lo].reverse().map((p) => p.join(' ')).join(' L ') + ' Z';

  // Hairline solid gridlines, one step off the surface, and clean tick numbers.
  // Ticks anchored on zero, so they read 0/4/8 rather than whatever the lowest
  // reading happened to round to.
  const yTicks = [];
  const step = yMax > 25 ? 10 : yMax > 14 ? 4 : 2;
  for (let g = Math.ceil(yMin / step) * step; g <= yMax; g += step) yTicks.push(g);
  const xTicks = [0, 10, 20, 30, 40];

  const pts = readings.map((r) => [x(r.week), y(u(r.gain))]);
  const line = pts.length > 1 ? 'M' + pts.map((p) => p.join(' ')).join(' L ') : '';
  const last = readings[readings.length - 1];

  return '<div class="wtchart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" ' +
    'aria-label="Weight gain against the recommended range, by gestational week.">' +
    yTicks.map((g) =>
      '<line x1="' + L + '" y1="' + y(g) + '" x2="' + (W - R) + '" y2="' + y(g) +
      '" stroke="var(--line)" stroke-width="1"/>' +
      '<text class="wtaxis" x="' + (L - 5) + '" y="' + (y(g) + 3) + '" text-anchor="end">' + g + '</text>').join('') +
    '<path d="' + areaPath + '" fill="var(--sage)" fill-opacity="0.55"/>' +
    '<path d="M' + hi.map((p) => p.join(' ')).join(' L ') + '" fill="none" stroke="var(--sage-deep)" stroke-width="1" stroke-opacity="0.45"/>' +
    '<path d="M' + lo.map((p) => p.join(' ')).join(' L ') + '" fill="none" stroke="var(--sage-deep)" stroke-width="1" stroke-opacity="0.45"/>' +
    '<text class="wtbandlabel" x="' + (W - R) + '" y="' + (y(u(gainRange(wkMax, band)[1])) - 7) +
      '" text-anchor="end">Recommended range</text>' +
    xTicks.map((w) =>
      '<text class="wtaxis" x="' + x(w) + '" y="' + (H - 6) + '" text-anchor="middle">' +
      (w === 0 ? 'wk 0' : w) + '</text>').join('') +
    '<line x1="' + L + '" y1="' + y(0) + '" x2="' + (W - R) + '" y2="' + y(0) +
    '" stroke="var(--line)" stroke-width="1"/>' +
    (line ? '<path d="' + line + '" fill="none" stroke="var(--blush-deep)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' : '') +
    pts.map((p, i) => {
      const isLast = i === pts.length - 1;
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (isLast ? 5 : 3.5) + '" ' +
        'fill="var(--blush-deep)" stroke="var(--surface)" stroke-width="2"><title>Week ' +
        readings[i].week.toFixed(1) + ': ' + (readings[i].gain >= 0 ? '+' : '') +
        kg(u(readings[i].gain)) + wUnit() + '</title></circle>';
    }).join('') +
    (last ? '<text class="wtendlabel" x="' + Math.min(x(last.week) + 9, W - R - 26) + '" y="' +
      (y(u(last.gain)) - 9) + '">' + (last.gain >= 0 ? '+' : '') + kg(u(last.gain)) + wUnit() + '</text>' : '') +
    '</svg></div>';
}

function renderWeight() {
  const el = $('#wt');
  if (!el) return;

  const ready = wt.height > 0 && wt.pre > 0;

  if (!ready) {
    const imperial = wt.units === 'imperial';
    el.innerHTML =
      '<section class="wtcard">' +
        '<h3>Set this up once</h3>' +
        '<div class="sub">Your range depends on where you started. Both stay on this device.</div>' +
        '<div class="useg">' +
          '<button type="button" class="useg-b" data-u="metric" aria-pressed="' + (!imperial) + '">cm / kg</button>' +
          '<button type="button" class="useg-b" data-u="imperial" aria-pressed="' + imperial + '">ft / lb</button>' +
        '</div>' +
        '<div class="wtform">' +
          (imperial
            ? '<label>Height <span class="wtsub">feet</span><input type="number" id="w-ft" min="3" max="7" step="1" inputmode="numeric" placeholder="5"></label>' +
              '<label>and <span class="wtsub">inches</span><input type="number" id="w-in" min="0" max="11" step="1" inputmode="numeric" placeholder="4"></label>'
            : '<label>Height <span class="wtsub">cm</span><input type="number" id="w-h" min="120" max="220" step="0.5" inputmode="decimal" placeholder="160"></label>') +
          '<label>Weight before pregnancy <span class="wtsub">' + wUnit() + '</span>' +
            '<input type="number" id="w-p" step="0.1" inputmode="decimal" placeholder="' +
            (imperial ? '120' : '55') + '"></label>' +
          '<button class="wtbtn" type="button" id="w-save">Save</button>' +
        '</div>' +
        '<p class="wterr" id="w-err" role="status"></p>' +
        '<p class="wtnote">If you do not know your pre-pregnancy weight, the closest reading from the few months before is fine \u2014 the band is wide and a kilo either way rarely moves it. Dra. Villafria will have a booking weight too.</p>' +
      '</section>';

    $$('#wt .useg-b').forEach((btn) => btn.addEventListener('click', () => {
      wt.units = btn.dataset.u;
      saveWt();
      renderWeight();
    }));

    $('#w-save').addEventListener('click', () => {
      const imp = wt.units === 'imperial';
      let cm;
      if (imp) {
        const ft = fieldNum('#w-ft');
        const inch = fieldNum('#w-in') ?? 0;
        if (ft === null) return showWtError('#w-err', 'Add your height in feet.');
        if (ft < 3 || ft > 7) return showWtError('#w-err', 'Feet should be between 3 and 7.');
        if (inch < 0 || inch > 11) return showWtError('#w-err', 'Inches should be between 0 and 11.');
        cm = cmFromFtIn(ft, inch);
      } else {
        cm = fieldNum('#w-h');
        if (cm === null) return showWtError('#w-err', 'Add your height in centimetres.');
        if (cm > 3 && cm < 8) {
          return showWtError('#w-err',
            'That looks like feet. Switch to ft / lb above, or type it in centimetres \u2014 ' +
            'five foot four is about 163cm.');
        }
        if (cm < 120 || cm > 220) return showWtError('#w-err', 'Height should be between 120 and 220cm.');
      }

      const entered = fieldNum('#w-p');
      if (entered === null) return showWtError('#w-err', 'Add your weight before pregnancy.');
      const preKg = toKg(entered, wt.units);
      if (preKg < 30 || preKg > 200) {
        return showWtError('#w-err', 'That weight looks out of range. Check the unit above is right.');
      }

      showWtError('#w-err', '');
      wt.height = cm;
      wt.pre = preKg;
      if (!saveWt()) return showWtError('#w-err', 'Could not save \u2014 this browser is blocking storage.');
      renderWeight();
    });

    return;
  }

  const bmi = wt.pre / ((wt.height / 100) ** 2);
  const band = gainBandFor(bmi);
  const readings = [...wt.log]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((r) => ({ ...r, week: weekOn(r.date), gain: r.kg - wt.pre }));
  const last = readings[readings.length - 1];

  let verdict;
  if (!last) {
    verdict = 'No readings yet. One a week is plenty — the same day, the same time, before breakfast.';
  } else {
    const [lo, hi] = gainRange(last.week, band);
    const w = last.week;
    // The bands are stored in kilograms; the reader sees their own unit.
    const d = (v) => kg(fromKg(v, wt.units));
    const span = (a, b) => d(a) + '&ndash;' + d(b) + wUnit();
    const range = span(lo, hi);
    if (w < 14) {
      verdict = '<b>Too early to read anything into.</b> Expected gain across the whole first trimester is ' +
        span(T1_GAIN[0], T1_GAIN[1]) + ', which is less than a normal day-to-day swing. ' +
        'Losing a little is common with nausea and is not a problem on its own.';
    } else if (last.gain >= lo - 0.4 && last.gain <= hi + 0.4) {
      verdict = '<b>Inside the range for week ' + Math.floor(w) + '</b>, which at this point is ' +
        range + '. Nothing to do.';
    } else if (last.gain > hi) {
      verdict = '<b>Above the range for week ' + Math.floor(w) + '</b> (' + range + '). ' +
        'One reading is not a finding — weight moves a kilo on fluid alone. If three or four in a row ' +
        'sit the same way, mention it at your next appointment. <b>Do not respond by eating less</b>: ' +
        'restricting is not recommended in pregnancy at any stage.';
    } else {
      verdict = '<b>Below the range for week ' + Math.floor(w) + '</b> (' + range + '). ' +
        'One reading is not a finding. If the trend holds over a few weeks, or eating is difficult, ' +
        'that is worth raising with Dra. Villafria — it is the kind of thing she would rather know early.';
    }
  }

  el.innerHTML =
    '<section class="wtcard">' +
      '<div class="wtnow">' +
        '<span><span class="big">' + (last ? (last.gain >= 0 ? '+' : '') + kg(fromKg(last.gain, wt.units)) : '—') +
          '</span> <span class="unit">' + wUnit() + ' gained</span></span>' +
        '<span><span class="big">' + (Math.round(bmi * 10) / 10) + '</span> <span class="unit">starting BMI · band ' + band.label + '</span></span>' +
      '</div>' +
      '<div class="sub">Range for this band: <b>' + kg(fromKg(band.total[0], wt.units)) + '–' +
        kg(fromKg(band.total[1], wt.units)) + wUnit() + ' over the pregnancy</b> · ' +
        kg(fromKg(band.weekly[0], wt.units)) + '–' + kg(fromKg(band.weekly[1], wt.units)) +
        wUnit() + ' a week from week 14</div>' +
      weightChart(band, readings) +
      '<p class="wtverdict">' + verdict + '</p>' +
    '</section>' +
    '<section class="wtcard">' +
      '<h3>Add a reading</h3>' +
      '<div class="sub">Once a week is plenty. Same day, same time, before breakfast.</div>' +
      '<div class="wtform">' +
        '<label>Date <input type="date" id="w-date"></label>' +
        '<label>Weight <span class="wtsub">' + wUnit() + '</span><input type="number" id="w-kg" step="0.1" inputmode="decimal" placeholder="' +
          kg(fromKg(wt.pre, wt.units)) + '"></label>' +
        '<button class="wtbtn" type="button" id="w-add">Save reading</button>' +
      '</div>' +
      '<p class="wterr" id="w-err2" role="status"></p>' +
      '<div class="wtrows" id="w-rows"></div>' +
      '<p class="wtnote">Height ' + (wt.units === 'imperial'
          ? ftInFromCm(wt.height).ft + '\u2032' + ftInFromCm(wt.height).inch + '\u2033'
          : Math.round(wt.height) + 'cm') +
        ', starting weight ' + kg(fromKg(wt.pre, wt.units)) + wUnit() + '. ' +
        '<button class="x" type="button" id="w-reset">Change these</button><br>' +
        'Everything here is saved on this device only, in this browser. Not synced, not shared. ' +
        'The tracker is optional — if weighing yourself is not good for you, hand it to the clinic and skip this tab.</p>' +
    '</section>';

  $('#w-date').value = todayIso();
  $('#w-rows').innerHTML = [...readings].reverse().slice(0, 12).map((r) => {
    const g = Math.floor(r.week) + 'w' + Math.round((r.week % 1) * 7) + 'd';
    return '<div class="wtrow"><span class="d">' + r.date + '</span><span class="g">' + g + '</span>' +
      '<button class="x" type="button" data-date="' + r.date + '">Remove</button>' +
      '<span class="k">' + kg(fromKg(r.kg, wt.units)) + wUnit() + ' <span class="g">' +
        (r.gain >= 0 ? '+' : '') + kg(fromKg(r.gain, wt.units)) + '</span></span></div>';
  }).join('');

  $('#w-add').addEventListener('click', () => {
    const date = $('#w-date').value;
    if (!date) return showWtError('#w-err2', 'Pick a date for this reading.');
    const entered = fieldNum('#w-kg');
    if (entered === null) return showWtError('#w-err2', 'Add a weight in ' + wUnit() + '.');
    const v = toKg(entered, wt.units);
    if (v < 30 || v > 200) {
      return showWtError('#w-err2', 'That looks out of range for ' + wUnit() + '. Check the unit on the card above.');
    }
    if (date > todayIso()) return showWtError('#w-err2', 'That date is in the future.');
    showWtError('#w-err2', '');
    wt.log = [...wt.log.filter((r) => r.date !== date), { date, kg: v }];
    if (!saveWt()) return showWtError('#w-err2', 'Could not save \u2014 this browser is blocking storage.');
    renderWeight();
  });
  $('#w-reset').addEventListener('click', () => { wt.height = null; wt.pre = null; saveWt(); renderWeight(); });
  $$('#w-rows .x').forEach((b) => b.addEventListener('click', () => {
    wt.log = wt.log.filter((r) => r.date !== b.dataset.date);
    saveWt(); renderWeight();
  }));
}

renderWeight();

/* ---- buy list ------------------------------------------------------------ */
/*
 * CJ's registry, made workable: her priority and her after-the-fact verdict are
 * both carried as tags, and rows we added ourselves are tagged as ours rather
 * than folded in silently.
 *
 * Every row gets a freshly built store search. Her own 2022 links are kept
 * beside it where they exist, but a four-year-old Shopee URL is as likely to be
 * dead as alive, so the search is the one that leads.
 */
const BUY_KEY = 'cub-buy-v1';

const loadBought = () => {
  try {
    const raw = localStorage.getItem(BUY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    return new Set();
  }
};
let bought = loadBought();
const saveBought = () => {
  try { localStorage.setItem(BUY_KEY, JSON.stringify([...bought])); } catch (e) {}
};

const buyFilters = { q: '', prio: new Set(), verdict: new Set(), src: new Set(), todo: false };

/*
 * The brand column is CJ's own shorthand, and half of it is prose rather than a
 * brand — "Newborn Set in Shopee includes all", "1 for wet items, 1 for dry".
 * Useful to read, useless in a search box, so the keyword takes the first named
 * brand only and falls back to the item name when there isn't one.
 */
const NOT_A_BRAND = /^(lazada|shopee|amazon|ikea|foldable|newborn set|1 for|recommended)/i;

function searchKeyword(b) {
  let brand = (b.brand || '')
    .split(/\\s*[,;]\\s*|\\s+or\\s+|\\s+and\\s+/)[0]
    .replace(/^\\d+\\s*\\.\\s*/, '')
    .replace(/\\([^)]*\\)/g, '')
    .replace(/[@#].*$/, '')
    .trim();
  if (!brand || brand.split(/\\s+/).length > 3 || NOT_A_BRAND.test(brand)) brand = '';
  // A brand that already contains the item name does not want it twice.
  const item = brand && brand.toLowerCase().includes(b.item.toLowerCase().split(/[\\s(/]/)[0])
    ? '' : b.item;
  return (brand + ' ' + item).trim().replace(/\\s+/g, ' ');
}

const searchUrl = (b) => 'https://shopee.ph/search?keyword=' + encodeURIComponent(searchKeyword(b));

function renderBuy() {
  const q = buyFilters.q.trim().toLowerCase();
  const hits = DATA.buy.filter((b) => !q || b.plain.includes(q));

  // Costs arrive as strings with thousands separators, and many are blank.
  const num = (v) => {
    const n = parseFloat(String(v == null ? '' : v).replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  const high = DATA.buy.filter((b) => b.prio === 'High');
  const highDone = high.filter((b) => bought.has(b.item)).length;
  if ($('#buycount')) $('#buycount').textContent = hits.length + ' of ' + DATA.buy.length;

  // Buying order, not priority order. Lead-time items first, consumables last
  // on purpose: stockpiling nappies in the second trimester is how people end
  // up with a cupboard full of the wrong size.
  const PHASES = [
    { name: 'Buy now — these have a lead time',
      when: 'December to February', weeks: 'by 28 weeks',
      why: 'Big, delivered, or assembled. Lead times are real and you will be less inclined to shop in April.',
      test: (b) => b.prio === 'High' && b.kind !== 'Consumable' && num(b.cost) >= 3000 },
    { name: 'Next — the ones she swore by',
      when: 'January to March', weeks: 'by 32 weeks',
      why: 'CJ marked these MUST after actually living with them.',
      test: (b) => b.verdict === 'must' },
    { name: 'Then — the rest of the first wave',
      when: 'February to mid-April', weeks: 'by 36 weeks',
      why: 'High priority, one-time. Wanted before the birth, spread over whichever paydays suit.',
      test: (b) => b.prio === 'High' && b.kind !== 'Consumable' },
    { name: 'Closer to the time — consumables',
      when: 'from mid-April', weeks: '34 weeks onward',
      why: 'Deliberately last. Nappy sizes depend on his birth weight, and a stockpile bought in January is a cupboard of the wrong size.',
      test: (b) => b.kind === 'Consumable' },
    { name: 'When you get to it',
      when: 'no deadline', weeks: '',
      why: 'Medium priority. Useful, not urgent, and nothing here blocks coming home.',
      test: (b) => b.prio === 'Medium' },
    { name: 'Only if you want to',
      when: 'any time, or never', weeks: '',
      why: 'Low priority. Easier to judge once he is here and you know what you actually reach for.',
      test: (b) => b.prio === 'Low' },
  ];

  const placed = new Set();
  const groups = [];
  for (const ph of PHASES) {
    const items = hits.filter((b) => !placed.has(b.item) && b.verdict !== 'skip' && ph.test(b));
    items.forEach((b) => placed.add(b.item));
    if (items.length) {
      items.sort((x, y) => num(y.cost) - num(x.cost) || x.item.localeCompare(y.item));
      groups.push([ph, items]);
    }
  }
  const rest = hits.filter((b) => !placed.has(b.item) && b.verdict !== 'skip');
  if (rest.length) groups.push([{ name: 'Everything else', why: '' }, rest]);
  const skips = hits.filter((b) => b.verdict === 'skip');
  if (skips.length) groups.push([{ name: 'She regretted these', when: 'never, ideally', weeks: '',
    why: 'Bought, then wished she had not. Here so that skipping them is a deliberate choice.' }, skips]);

  const peso = (n) => '₱' + Math.round(n).toLocaleString('en-PH');
  const firstCost = DATA.buy
    .filter((b) => b.verdict !== 'skip' && b.prio === 'High')
    .reduce((t, b) => t + num(b.cost), 0);

  // 36 weeks is the honest deadline rather than the due date: babies arrive
  // early, and the car seat in particular has to exist before he does.
  // 36 weeks is 28 days before the due date, not 28 weeks.
  const dl = new Date(civil(DATA.edd) - 28 * MS);
  const dlTxt = dl.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const weeksLeft = Math.max(0, Math.round((dl - todayManila()) / MS / 7));

  const deadline = '<div class="buydl"><b>Everything essential wants to be done by ' +
    dlTxt + '</b> — 36 weeks, and ' + weeksLeft + ' weeks from today. ' +
    'Not the due date: about one baby in ten comes early, and you cannot leave ' +
    'the hospital without a car seat.</div>';

  const summary = '<div class="buysum"><b>' + highDone + ' of ' + high.length +
    '</b> of the first wave ticked off. The whole first wave ran to about <b>' +
    peso(firstCost * 1.2) + '</b> at today’s prices, and <b>' +
    DATA.buy.filter((b) => b.verdict === 'skip').length +
    '</b> things here she wishes she had skipped.</div>';

  const item = (b) => {
    const done = bought.has(b.item);
    const id = 'buy-' + b.item.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    return '<label class="buy' + (done ? ' done' : '') + '" for="' + id + '">' +
      '<input type="checkbox" id="' + id + '" data-item="' + b.item.replace(/"/g, '&quot;') + '"' +
        (done ? ' checked' : '') + '>' +
      '<span class="bh"><span class="bn">' + b.item + '</span>' +
        (b.brand ? '<span class="bbrand">' + b.brand + '</span>' : '') + '</span>' +
      '<span class="bmeta">' +
        '<span class="tag cat">' + b.cat + '</span>' +
        (b.kind === 'Consumable' ? '<span class="tag cat">Repeat buy</span>' : '') +
        (b.verdict === 'must' ? '<span class="tag v-must">Her MUST</span>' : '') +
        (b.verdict === 'skip' ? '<span class="tag v-skip">She’d skip</span>' : '') +
        (b.src === 'Added' ? '<span class="tag src-Added">Not CJ’s</span>' : '') +
        (num(b.cost) ? '<span class="tag cost">' + peso(num(b.cost) * 1.2) + '</span>' : '') +
      '</span>' +
      (b.note ? '<span class="bnote">' + b.note + '</span>' : '') +
      '<span class="blinks">' +
        '<a href="' + searchUrl(b) + '" target="_blank" rel="noopener">Search Shopee</a>' +
      '</span>' +
    '</label>';
  };

  $('#buylist').innerHTML = deadline + summary + groups.map(([ph, items], n) =>
    '<section class="buyphase"><h3 class="buyphase-h"><span class="buyn">' + (n + 1) + '</span>' +
    ph.name + ' <span class="buyct">' + items.length + '</span></h3>' +
    (ph.when ? '<p class="buywhen"><b>' + ph.when + '</b>' +
      (ph.weeks ? ' \u00b7 ' + ph.weeks : '') + '</p>' : '') +
    (ph.why ? '<p class="buywhy">' + ph.why + '</p>' : '') +
    items.map(item).join('') + '</section>').join('');

  $$('#buylist input[type=checkbox]').forEach((cb) => cb.addEventListener('change', () => {
    if (cb.checked) bought.add(cb.dataset.item); else bought.delete(cb.dataset.item);
    saveBought();
    renderBuy();
  }));
}

if ($('#buyq')) $('#buyq').addEventListener('input', (e) => { buyFilters.q = e.target.value; renderBuy(); });
$$('#view-buy .filt').forEach((btn) => btn.addEventListener('click', () => {
  const on = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(on));
  if (btn.dataset.todo) buyFilters.todo = on;
  else {
    const [key, val] = btn.dataset.p ? ['prio', btn.dataset.p]
      : btn.dataset.v ? ['verdict', btn.dataset.v]
      : ['src', btn.dataset.s];
    if (on) buyFilters[key].add(val); else buyFilters[key].delete(val);
  }
  renderBuy();
}));

renderBuy();

/* ---- vitals ------------------------------------------------------------ */
/* Status is labelled as well as coloured: colour alone is not an encoding. */
const STATUS_MARK = { good: '\u2713', watch: '\u25B3', urgent: '\u25B3', pending: '\u00B7' };

(() => {
  const measured = DATA.vitals.filter((v) => v.status !== 'pending');
  const waiting = DATA.vitals.filter((v) => v.status === 'pending');
  const flagged = measured.filter((v) => v.status !== 'good').length;

  $('#vitals-count').textContent =
    measured.length + ' measured \u00b7 ' +
    (flagged ? flagged + ' to watch' : 'all in range') +
    (waiting.length ? ' \u00b7 ' + waiting.length + ' outstanding' : '');

  const row = (v) =>
    '<div class="vrow"><span class="vn">' + v.name +
      '<span class="vpill ' + v.status + '">' + STATUS_MARK[v.status] + ' ' + v.status + '</span></span>' +
      '<span class="vv">' + v.value + '</span>' +
      '<span class="vp">' + v.plain + '</span>' +
      '<span class="vr">Normal is ' + v.reference + ' \u00b7 ' + v.measured + '</span>' +
    '</div>';

  $('#vitals-list').innerHTML =
    '<div class="vgroup">Measured</div>' + measured.map(row).join('') +
    (waiting.length ? '<div class="vgroup">Not yet taken</div>' + waiting.map(row).join('') : '');
})();

/* ---- birth day --------------------------------------------------------- */
/* Sun-sign boundaries drift up to a day a year, so these are the computed
   2027 ingress moments in Manila time rather than a generic table. */
const SIGNS = [
  { name: 'Taurus', glyph: '\u2649', from: '2027-04-20T16:00', trait: 'steady, stubborn, fond of comfort' },
  { name: 'Gemini', glyph: '\u264A', from: '2027-05-21T15:00', trait: 'curious, quick, two minds at once' },
  { name: 'Cancer', glyph: '\u264B', from: '2027-06-21T23:00', trait: 'tender, homebound, long memory' },
];
const BANDS = [
  { id: 'pre',   label: 'Preterm',    max: 258, note: 'Before 37 weeks — early enough to carry added risk.' },
  { id: 'early', label: 'Early term', max: 272, note: 'More respiratory, temperature and glucose trouble than full term. A planned section here needs an indication.' },
  { id: 'full',  label: 'Full term',  max: 286, note: 'The lowest-risk window, and where an elective section is timed.' },
  { id: 'late',  label: 'Late term',  max: 293, note: 'Monitoring usually steps up.' },
  { id: 'post',  label: 'Post-term',  max: 9999, note: 'Induction is normally discussed well before here.' },
];
const STONES = {
  3: ['Diamond', 'Daisy, sweet pea'],
  4: ['Emerald', 'Lily of the valley, hawthorn'],
  5: ['Pearl, moonstone', 'Rose, honeysuckle'],
};

const bandFor = (days) => BANDS.find((b) => days <= b.max);
/**
 * The sign for a calendar day.
 *
 * A sign changes at a moment, not at midnight, so the ingress date belongs to
 * both signs — and 21 May 2027 is exactly that day here. Returning the cusp
 * explicitly matters more than usual: the due date is two days before it.
 */
const signFor = (iso) => {
  let current = { name: 'Aries', glyph: '\u2648', trait: 'headlong, impatient, brave' };
  for (const s of SIGNS) {
    const day = s.from.slice(0, 10);
    if (iso === day) return { ...s, cusp: { before: current, at: s.from.slice(11) } };
    if (iso > day) current = s;
  }
  return current;
};
const signLabel = (s) =>
  s.cusp
    ? s.cusp.before.glyph + ' ' + s.cusp.before.name + ' until ' + s.cusp.at + ', then ' + s.glyph + ' ' + s.name
    : s.glyph + ' ' + s.name;

const bdLmp = civil(DATA.edd) - 280 * MS;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const gaDays = (t) => Math.round((t - bdLmp) / MS);
const gaLabel = (t) => { const d = gaDays(t); return Math.floor(d / 7) + 'w' + (d % 7) + 'd'; };
const longDate = (t) => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(t));

$('#bd-legend').innerHTML = BANDS.map((b) => '<span class="band ' + b.id + '">' + b.label + '</span>').join('');

(() => {
  const edd = civil(DATA.edd);
  const sign = signFor(DATA.edd);
  const cusp = SIGNS.find((s) => s.from.slice(0, 10) > DATA.edd);
  const toCusp = cusp ? Math.round((civil(cusp.from.slice(0, 10)) - edd) / MS) : null;
  $('#bd-summary').innerHTML =
    '<div><dt>Due date</dt><dd>' + new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(edd)) + '</dd></div>' +
    '<div><dt>On the day</dt><dd>' + signLabel(sign) + '</dd></div>' +
    (toCusp !== null ? '<div><dt>' + cusp.name + ' from</dt><dd>' + toCusp + ' days later</dd></div>' : '') +
    '<div><dt>Chinese year</dt><dd>Fire Goat</dd></div>';
})();

function showDay(t) {
  const band = bandFor(gaDays(t));
  const date = new Date(t);
  const sign = signFor(iso(t));
  const [stone, flower] = STONES[date.getUTCMonth()] ?? ['\u2014', '\u2014'];
  const isEdd = iso(t) === DATA.edd;

  $$('.bd-day').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.t) === t)));
  $('#bd-detail').innerHTML =
    '<div class="bd-detail"><h3>' + longDate(t) + (isEdd ? ' \u2014 the due date' : '') + '</h3>' +
    '<p class="ga">' + gaLabel(t) + ' \u00b7 <span class="band ' + band.id + '">' + band.label + '</span></p>' +
    '<p>' + band.note + '</p>' +
    '<div class="bd-grid">' +
      '<div><dt>Star sign</dt><dd' + (sign.cusp ? ' style="font-size:.9rem"' : '') + '>' + signLabel(sign) + '</dd></div>' +
      '<div><dt>Said to be</dt><dd style="font-weight:400">' + (sign.cusp ? 'A cusp day \u2014 it depends on the hour' : sign.trait) + '</dd></div>' +
      '<div><dt>Chinese year</dt><dd>Fire Goat \u4e01\u672a</dd></div>' +
      '<div><dt>Birthstone</dt><dd>' + stone + '</dd></div>' +
      '<div><dt>Birth flower</dt><dd style="font-weight:400">' + flower + '</dd></div>' +
    '</div></div>';
}

(() => {
  const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  let html = '';
  for (const month of [3, 4, 5]) {
    const first = Date.UTC(2027, month, 1);
    const days = new Date(Date.UTC(2027, month + 1, 0)).getUTCDate();
    const lead = (new Date(first).getUTCDay() + 6) % 7; // Monday-first
    html += '<div class="bd-month"><h3>' +
      new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(first)) +
      '</h3><div class="bd-dow">' + DOW.map((d) => '<span>' + d + '</span>').join('') + '</div><div class="bd-days">';
    html += '<div class="bd-blank"></div>'.repeat(lead);
    for (let day = 1; day <= days; day += 1) {
      const t = Date.UTC(2027, month, day);
      const g = gaDays(t);
      const band = bandFor(g);
      // 22w0d to 42w6d. Outside that range a date is not a birth day anyone is
      // planning for — nobody is still pregnant at 46 weeks, and showing it
      // implies the calendar means something it does not.
      const reachable = g >= 154 && g <= 300;
      html += '<button type="button" class="bd-day' + (iso(t) === DATA.edd ? ' edd' : '') + '"' +
        ' data-t="' + t + '" data-band="' + (reachable ? band.id : '') + '" aria-pressed="false"' +
        (reachable ? '' : ' disabled') +
        ' aria-label="' + longDate(t) + ', ' + gaLabel(t) + '">' +
        '<span class="n">' + day + '</span>' +
        (reachable ? '<span class="g">' + gaLabel(t) + '</span>' : '') +
        '</button>';
    }
    html += '</div></div>';
  }
  $('#bd-cal').innerHTML = html;
  $$('.bd-day').forEach((b) => {
    if (!b.disabled) b.addEventListener('click', () => showDay(Number(b.dataset.t)));
  });
  showDay(civil(DATA.edd));
})();

/* ---- home: weight for this week ----------------------------------------- */
/* Dani asked for the gain expected per week and the weight to expect on the
   scale. Her figures are seeded in KNOWN, so this needs no setup. */
(() => {
  const el = $('#home-weight');
  if (!el || !(wt.pre > 0 && wt.height > 0)) return;
  const bmi = wt.pre / Math.pow(wt.height / 100, 2);
  const band = gainBandFor(bmi);
  const lb = (k) => Math.round(k * 2.2046226218);
  const one = (k) => (Math.round(k * 10) / 10).toFixed(1);
  const w = Math.min(Math.max(now.weeks, 14), 40);
  const [lo, hi] = gainRange(w, band);

  let rows = '';
  for (let k = 14; k <= 40; k++) {
    const [a, c] = gainRange(k, band);
    const d = new Date(civil(DATA.edd) - (280 - k * 7) * MS);
    const when = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
    rows += '<tr' + (k === w ? ' class="is-now"' : '') + '><td>' + k + '</td><td>' + when +
      '</td><td><b>' + lb(wt.pre + a) + '\u2013' + lb(wt.pre + c) + '</b></td><td>' +
      one(wt.pre + a) + '\u2013' + one(wt.pre + c) + '</td></tr>';
  }

  el.innerHTML =
    '<div class="hw"><div class="hw-big">' + lb(wt.pre + lo) + ' \u2013 ' + lb(wt.pre + hi) + ' lb</div>' +
    '<div class="hw-sub">' + one(wt.pre + lo) + ' \u2013 ' + one(wt.pre + hi) + ' kg &middot; week ' + w +
    ' &middot; that is ' + one(lo) + '\u2013' + one(hi) + 'kg gained so far</div>' +
    '<div class="hw-bar"><span class="hw-bar-fill"></span>' +
      '<span class="hw-bar-lo">' + lb(wt.pre + lo) + '</span>' +
      '<span class="hw-bar-hi">' + lb(wt.pre + hi) + '</span></div>' +
    '<div class="hw-rule">About a pound a week. Weigh in the morning, before breakfast.</div></div>' +
    '<details class="hw-table"><summary>Every week to the due date</summary>' +
    '<table class="hw-t"><thead><tr><th>Wk</th><th>Date</th><th>lb</th><th>kg</th></tr></thead><tbody>' +
    rows + '</tbody></table></details>';
})();

/* ---- home: prayer for today --------------------------------------------- */
/* Rotates every third day, deterministically from the date, so it is the same
   prayer on the same day on every device and does not jump about on reload. */
(() => {
  const el = $('#prayer-today');
  if (!el) return;
  const pool = DATA.weeks.filter((w) => w.prayer && w.prayer.body);
  if (!pool.length) return;
  const epoch = Math.floor(todayManila() / MS);
  const slot = Math.floor(epoch / 3);
  const p = pool[((slot % pool.length) + pool.length) % pool.length].prayer;
  const until = 3 - (epoch - slot * 3);
  el.innerHTML = '<div class="pray"><h3>A prayer ' + (p.intention || '') + '</h3>' +
    '<div class="prose">' + p.body + '</div>' +
    '<p class="praymeta">A different one in ' + until + ' day' + (until === 1 ? '' : 's') + '.</p></div>';
})();

/* ---- navigation -------------------------------------------------------- */
function show(view) {
  $$('.view').forEach(v => { v.hidden = v.id !== 'view-' + view; });
  $$('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.view === view)));
  document.body.className = view === 'nico' ? 'nico' : view === 'prayers' ? 'prayers' : view === 'flags' ? 'flags' : '';
  scrollTo({ top: 0, behavior: 'instant' });
}
$$('[data-view]').forEach(b => b.addEventListener('click', () => show(b.dataset.view)));
$('#toflags').addEventListener('click', () => {
  show('birth');
  const t = $('[data-sub="b-flags"]');
  if (t) t.click();
});

$$('.subtab[data-sub]').forEach(b => b.addEventListener('click', () => {
  const group = b.closest('.sub');
  $$('.subtab', group).forEach(o => o.setAttribute('aria-selected', String(o === b)));
  const views = group.parentElement;
  $$('.subview', views).forEach(v => { v.hidden = v.id !== b.dataset.sub; });
}));
</script>`;

mkdirSync(new URL('../docs/site/', import.meta.url), { recursive: true });
const out = new URL('../docs/site/index.html', import.meta.url);
writeFileSync(out, html);
console.log(
  `wrote docs/site/index.html — ${(html.length / 1024).toFixed(0)}KB, ` +
    `${weekData.length} weeks, ${foods.length} foods, ${calendar.length} feasts`,
);
