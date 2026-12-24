/**
 * Pulls structured data out of the three guide documents.
 *
 * The guides are written to be machine-readable (that was the point of their
 * consistent per-week and per-row shapes), so these extractors assert loudly
 * when a shape changes rather than silently producing a half-empty site.
 */

import { readFileSync } from 'node:fs';
import { inline, mdToHtml, sections } from './lib-md.mjs';

export const DOCS = {
  pregnancy: readFileSync(new URL('../docs/pregnancy-guide.md', import.meta.url), 'utf8'),
  nico: readFileSync(new URL('../docs/nico-dad-guide.md', import.meta.url), 'utf8'),
  prayer: readFileSync(new URL('../docs/prayer-book.md', import.meta.url), 'utf8'),
  medical: readFileSync(new URL('../docs/medical-log.md', import.meta.url), 'utf8'),
  raising: readFileSync(new URL('../docs/raising.md', import.meta.url), 'utf8'),
  days: readFileSync(new URL('../docs/baby-days.md', import.meta.url), 'utf8'),
  buy: readFileSync(new URL('../docs/buy-list.md', import.meta.url), 'utf8'),
  checkin: readFileSync(new URL('../docs/check-in.md', import.meta.url), 'utf8'),
};

/**
 * The due date the app runs on: 22 May 2027, from the crown-rump length
 * measured at the 2 October 2026 follow-up scan.
 *
 * This is the date the whole first month of this app was waiting for. The
 * 18 September scan could only measure the sac, and sac diameter is not a
 * dating method — it was a placeholder that happened to be the best available.
 * A crown-rump length of 8.5mm at 2 October gives 6w6d, the report's own
 * ultrasound EDD of 22 May 2027, and an embryo measured head to bottom before
 * 9 weeks is the most accurate dating there is.
 *
 * It moves the date three days later than the sac estimate and one day later
 * than the LMP chart date. Everything in the app derives from this constant, so
 * changing it here moves the calendar, the countdown, the section-date options
 * and the star sign together.
 *
 * Moved to 21 May on 10 December at Dani's instruction. This is not a redating:
 * one day is far inside the margin of any method, and nothing clinical turns on
 * it — ACOG redates on a disagreement of five to seven days, not one. Two things
 * follow from it, both of them the point:
 *
 *   - 21 May 2027 is a Friday, and the LMP therefore lands on a Friday too. Every
 *     gestational week begins on the same weekday as the LMP, so the week now
 *     turns over on Friday mornings in Manila rather than Saturdays.
 *   - It puts the due date exactly on the Gemini ingress, 15:00 that day. Taurus
 *     until the afternoon, then Gemini. signFor() already returns the cusp.
 */
export const EDD = '2027-05-21';

/**
 * Check-up entries, newest first. Each is a `## <date> — <title>` section in
 * the medical log; the template block at the end of that file is skipped.
 */
export function extractCheckups() {
  const entries = [];
  const parts = DOCS.medical.split(/^## /m).slice(1);

  for (const part of parts) {
    const newline = part.indexOf('\n');
    const heading = part.slice(0, newline).trim();
    // Accepts an ISO date or a written one, including a range such as
    // "4-5 September 2026". Anything else is the template block at the end.
    const dated = /^\d{4}-\d{2}-\d{2}|^\d{1,2}(\s*[–-]\s*\d{1,2})?\s+\w+\s+\d{4}/.test(heading);
    if (!dated) continue;
    // Each entry carries a one-line plain-English summary so the app can lead
    // with that and keep the full write-up behind a tap.
    const rest = part.slice(newline + 1).trim();
    const plainMatch = /^\*\*Plain:\*\*\s*([\s\S]*?)(?:\n\n|$)/m.exec(rest);
    const body = plainMatch ? rest.replace(plainMatch[0], '').trim() : rest;
    entries.push({
      heading: inline(heading),
      plain: plainMatch ? inline(plainMatch[1].replace(/\n/g, ' ').trim()) : '',
      html: mdToHtml(body),
    });
  }

  if (!entries.length) throw new Error('No check-up entries extracted');
  return entries;
}

/**
 * The vitals table. Status is carried as a word in the source, so the rendered
 * panel can label every row rather than relying on colour alone.
 */
export function extractVitals() {
  const section = sections(DOCS.medical).get('Vitals');
  if (!section) throw new Error('Vitals section not found');

  const rows = [];
  for (const line of section.split('\n')) {
    const m = /^\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(good|watch|pending|urgent)\s*\|\s*(.+?)\s*\|$/.exec(line);
    if (m) {
      rows.push({
        name: inline(m[1]),
        plain: inline(m[2]),
        value: inline(m[3]),
        reference: inline(m[4]),
        status: m[5],
        measured: inline(m[6]),
      });
    }
  }

  if (!rows.length) throw new Error('No vitals rows extracted');
  return rows;
}

/** Weeks 4-40, with the six fields each entry carries. */
export function extractWeeks() {
  const weeks = [];
  const blockRe = /^\*\*Week (\d+) — (.+?)\*\*\n((?:- \*.+\n?)+)/gm;
  let match;

  while ((match = blockRe.exec(DOCS.pregnancy))) {
    const [, num, size, body] = match;
    const fields = {};
    for (const line of body.trim().split('\n')) {
      const f = /^- \*(.+?):\*\s*(.+)$/.exec(line);
      if (f) fields[f[1].toLowerCase().replace(/\s+/g, '')] = inline(f[2]);
    }
    weeks.push({
      week: Number(num),
      size: inline(size),
      baby: fields.baby ?? '',
      you: fields.you ?? '',
      tests: fields.tests ?? '',
      nutrition: fields.nutrition ?? '',
      stretch: fields.stretch ?? '',
      filipino: fields.filipinolife ?? '',
    });
  }

  if (weeks.length !== 37) throw new Error(`Expected 37 weeks, extracted ${weeks.length}`);
  return weeks;
}

/** The per-week prayer and intention. */
export function extractWeeklyPrayers() {
  const prayers = new Map();
  const re = /^\*\*Week (\d+) — \*Intention: (.+?)\*\*\*\n((?:> .*\n?)+)/gm;
  let match;

  while ((match = re.exec(DOCS.prayer))) {
    const [, num, intention, quote] = match;
    prayers.set(Number(num), {
      intention: inline(intention.replace(/\.$/, '')),
      body: quote
        .trim()
        .split('\n')
        .map((l) => inline(l.replace(/^>\s?/, '')))
        .join('<br>'),
    });
  }

  if (prayers.size !== 37) throw new Error(`Expected 37 weekly prayers, got ${prayers.size}`);
  return prayers;
}

/** Every food row, tagged with the sub-heading it sat under. */
export function extractFoods() {
  const section = sections(DOCS.pregnancy).get('4. Food guide');
  if (!section) throw new Error('Food guide section not found');

  const foods = [];
  let category = 'General';

  for (const line of section.split('\n')) {
    const heading = /^### (.+)$/.exec(line);
    if (heading) {
      category = heading[1].replace(/ and /g, ' & ');
      continue;
    }
    // The status cell may be emphasised (**safe**); tolerate it, because a row
    // whose status does not match is silently dropped rather than flagged.
    const row = /^\|\s*(.+?)\s*\|\s*\**(safe|caution|avoid)\**\s*\|\s*(.+?)\s*\|$/.exec(line);
    if (row) {
      foods.push({
        name: inline(row[1]),
        plain: row[1].replace(/[*_`]/g, '').toLowerCase(),
        status: row[2],
        reason: inline(row[3]),
        category,
      });
    }
  }

  if (foods.length < 120) throw new Error(`Expected 120+ foods, extracted ${foods.length}`);

  // A row that fails the pattern above is dropped without a sound, which has
  // happened: a bolded status cell. Re-scan with a deliberately loose test --
  // second cell, letters only -- and insist every status row made it through.
  const STATUS = new Set(['safe', 'caution', 'avoid']);
  const looseRows = section.split('\n').filter((line) => {
    const cells = line.split('|');
    if (cells.length !== 5 || !line.startsWith('|')) return false;
    return STATUS.has(cells[2].replace(/[^a-z]/gi, '').toLowerCase());
  }).length;
  if (looseRows !== foods.length) {
    throw new Error(
      `Food guide: ${looseRows} rows look like food rows but ${foods.length} extracted` +
      ' \u2014 one was dropped, check the status cell formatting');
  }
  return foods;
}

/** Caffeine presets, for the 200mg reference card. */
export function extractCaffeine() {
  const section = sections(DOCS.pregnancy).get('5. Caffeine');
  const rows = [];
  for (const line of section.split('\n')) {
    const m = /^\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(\d+)\s*\|$/.exec(line);
    if (m) rows.push({ source: m[1], serving: m[2], mg: Number(m[3]) });
  }
  if (!rows.length) throw new Error('No caffeine rows extracted');
  return rows.sort((a, b) => b.mg - a.mg);
}

/** The liturgical year table, already carrying gestational ages. */
export function extractCalendar() {
  const section = sections(DOCS.prayer).get('8. The liturgical year, mapped to this pregnancy');
  const rows = [];
  for (const line of section.split('\n')) {
    const m = /^\|\s*\*{0,2}([\d-]+(?:\s*–\s*\d+)?)\*{0,2}\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|$/.exec(line);
    if (m && /^\d{4}-/.test(m[1])) {
      rows.push({ date: m[1], ga: m[2], feast: inline(m[3]), note: inline(m[4]) });
    }
  }
  if (!rows.length) throw new Error('No calendar rows extracted');
  return rows;
}

/**
 * Lines that are purely seed-pipeline annotation — `*`kind: daily`, `source:
 * original`*` and friends. They belong in the source documents, where they tell
 * the content pipeline what to build; on a page someone reads they are leftover
 * scaffolding. Annotations that carry real prose after the tag are left alone.
 */
const ANNOTATION_ONLY = /^\*`(kind|source|slug):[^`]*`(,\s*`(kind|source|slug):[^`]*`)*\.?\*$/;

/** Named sections rendered as prose, keyed by the id the site navigates to. */
export function renderSection(doc, heading) {
  const body = sections(DOCS[doc]).get(heading);
  if (!body) throw new Error(`Section not found in ${doc}: ${heading}`);
  const cleaned = body
    .split('\n')
    .filter((line) => !ANNOTATION_ONLY.test(line.trim()))
    .join('\n');
  return mdToHtml(cleaned);
}

export { mdToHtml, sections };

/**
 * The budget bands table, as numbers.
 *
 * Totals are computed from these rows at build time rather than written into
 * the document by hand: a hand-summed total silently goes wrong the moment a
 * row is edited, and this table has been edited several times already.
 *
 * `optional` marks the rows a household can decide not to spend at all —
 * NIPT, formula, a night nurse, parties, classes — so the totals can separate
 * what is committed from what is a choice.
 */
export function extractBudget() {
  const section = sections(DOCS.pregnancy).get('9. Costs and benefits (PHP)');
  if (!section) throw new Error('Costs section not found');

  const start = section.indexOf('### Budget bands by phase');
  if (start < 0) throw new Error('Budget bands table not found');

  const rows = [];
  for (const line of section.slice(start).split('\n')) {
    const m = /^\|\s*(Pregnancy|Y\d)\s*\|\s*(.+?)\s*\|\s*([\d,]+)\s*–\s*([\d,]+)\s*\|$/.exec(line);
    if (!m) continue;
    const num = (t) => Number(t.replace(/,/g, ''));
    const category = m[2];
    rows.push({
      phase: m[1],
      category: inline(category),
      low: num(m[3]),
      high: num(m[4]),
      optional: /\(optional\)|if used/i.test(category),
    });
  }

  if (rows.length < 30) throw new Error(`Expected 30+ budget rows, extracted ${rows.length}`);
  return rows;
}

/** Delivery and PhilHealth figures, for the out-of-pocket total. */
export const DELIVERY = {
  normal: { low: 120000, high: 250000, philhealth: 29000 },
  caesarean: { low: 200000, high: 400000, philhealth: 58000 },
};

/**
 * The buy list. Ten columns, one row per item, with two tags the page filters
 * on: CJ's own priority, and whether the row came from her sheet at all.
 */
export function extractBuyList() {
  const section = sections(DOCS.buy).get('Items');
  if (!section) throw new Error('Buy list items section not found');

  const items = [];
  for (const line of section.split('\n')) {
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (cells.length !== 10) continue;
    if (cells[0] === 'Item' || /^-+$/.test(cells[0])) continue;
    const [item, cat, prio, kind, brand, cost, verdict, note, link, src] = cells;
    items.push({
      item: inline(item),
      plain: `${item} ${brand} ${cat}`.toLowerCase(),
      cat,
      prio,
      kind,
      brand: inline(brand),
      cost,
      verdict,
      note: inline(note),
      link,
      src,
    });
  }

  if (items.length < 100) throw new Error(`Expected 100+ buy-list items, extracted ${items.length}`);
  return items;
}

/**
 * The check-in question bank.
 *
 * Each row carries the gestational window it applies in, which answer is the
 * concerning one, and how serious that answer is. The page filters to the
 * current week so nobody is asked about fetal movement at eight weeks or about
 * progesterone at thirty.
 */
export function extractCheckin() {
  const section = sections(DOCS.checkin).get('Questions');
  if (!section) throw new Error('Check-in questions section not found');

  const items = [];
  for (const line of section.split('\n')) {
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (cells.length !== 6) continue;
    if (cells[0] === 'From' || /^-+$/.test(cells[0])) continue;
    const [from, until, q, concern, level, meaning] = cells;
    if (!/^\d+$/.test(from)) continue;
    if (!['call', 'mention', 'fine'].includes(level)) {
      throw new Error(`Unknown check-in level "${level}" on: ${q}`);
    }
    if (!['yes', 'no'].includes(concern)) {
      throw new Error(`Check-in "concern on" must be yes or no, got "${concern}" on: ${q}`);
    }
    items.push({
      from: Number(from),
      until: Number(until),
      q: inline(q),
      concern,
      level,
      meaning: inline(meaning),
    });
  }

  if (items.length < 30) throw new Error(`Expected 30+ check-in questions, got ${items.length}`);
  return items;
}

/** The framing text, so the page does not restate it in a second place. */
export function checkinIntro() {
  const body = DOCS.checkin.split('## Questions')[0];
  return mdToHtml(body.split('\n').slice(1).join('\n').trim());
}
