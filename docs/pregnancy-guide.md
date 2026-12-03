# Pregnancy guide — Nics and Dan's Cub

Source content for the app. Everything here is written to be converted into
structured seed data (`weeks`, `foods`, `stretch_routines`, `shops`,
`red_flags`, expense bands), not rendered as prose.

**Compiled 18 September 2026, redated 2 October 2026.** Dani's EDD is 22 May 2027 (Makati Med scan, crown-rump length, 2 Oct 2026); care is with
Dra. Fe Villafria at Makati Medical Center.

> **This is general information, not medical advice.** Every clinical item
> below is guidance from published bodies, not a decision about Dani's care.
> Dra. Villafria's instructions override anything in this file. In an
> emergency, go to the Makati Med ER.

## How to read the source notes

Every clinical, legal and price item carries a source and a `verified` date.
The `confidence` field is doing real work — read it before putting a number in
front of anyone:

| Confidence | Meaning |
| --- | --- |
| `high` | Traced to a named guideline body or statute. Safe to display. |
| `medium` | Consistent across several secondary sources, no primary source reached. Display with the source note visible. |
| `low` | Single secondary source, or sources disagreed. **Display as an estimate and prompt the user to confirm.** |

### A limitation worth stating plainly

This guide was compiled with search access only. The egress policy on the
machine blocked direct access to `sss.gov.ph`, `philhealth.gov.ph`, `pcw.gov.ph`
and `who.int`, so **no Philippine government primary source was read directly**.
Every statutory figure below is from secondary reporting and is marked `medium`
or `low` accordingly. Before Dani or Nico files anything, the numbers need
confirming against the agency itself.

One concrete example of why: search results for the SSS maternity maximum
returned **₱70,000** alongside an average daily salary credit of **₱1,166.67**.
Those two cannot both be right — ₱1,166.67 × 105 days is ₱122,500. The ₱70,000
figure belongs to the old ₱20,000 salary-credit ceiling. See the benefits
section for how this is handled.

---

## 1. Dating and the key dates

**Settled 2 October 2026 by crown-rump length.** The due date is **22 May
2027**. This is the measurement everything before it was waiting for, and it is
not provisional in the way the earlier dates were.

**Challenged on 30 October, and settled on 27 November — in favour of 22 May.**
The 30 October scan had offered **14 May**, eight days earlier, and the handbook
kept 22 May on the reasoning set out below. **The chart header of the
27 November scan now reads `LMP Aug 15, 2026` and `EDC May 22, 2027`**, with the
age of gestation at 14w6d — the handbook's date, to the day. The clinic's
recorded LMP was also corrected from the 14th to **the 15th, which is what Dani
said from the beginning**.

**The two scans converged rather than diverged.** The 27 November scan's own
biometry gives 19 May — a **three-day** gap against 22 May, where the redating
threshold at 14–15 weeks is seven days. The October gap was eight days; this one
is three. **Nothing more needs deciding.**

### How the date was reached

| Field | Value | Source |
| --- | --- | --- |
| **EDD in use** | **2027-05-22** | Crown-rump length 8.5mm, scan of 2 Oct 2026 |
| Crown-rump length | **8.5mm → 6w6d** | Makati Med, Dr. Enghog |
| Implied LMP | 2026-08-15 | Derived from the scan |
| Implied conception | 2026-08-29 | Derived from the scan |

**Why this one is different from the two before it.** The 18 September scan
could only measure the gestational sac, because at 5w2d there was no embryo to
measure. **Mean sac diameter is not a dating method** — it is an estimate of
last resort, and the app used it only because nothing better existed. A
crown-rump length measured before 9 weeks is the most accurate dating in
obstetrics, accurate to within about five days, and it supersedes everything
else including the last menstrual period.

### Every date this pregnancy has had, and what happened to each

| Method | EDD | Status |
| --- | --- | --- |
| **Crown-rump length, 2 Oct** | **2027-05-22** | **In use, and now confirmed on the chart.** |
| **Chart header, 27 Nov — LMP 15 Aug** | **2027-05-22** | **Agrees. The clinic and the handbook now run on the same date.** |
| Average biometry, 27 Nov | 2027-05-19 | Three days out, inside the threshold. Not adopted. |
| Average biometry, 30 Oct | 2027-05-14 | Eight days earlier. Not adopted — see below. |
| Chart header, LMP 14 Aug + 280 | 2027-05-21 | One day out. Superseded. |
| Mean sac diameter, 18 Sept | 2027-05-19 | Three days out. Superseded. |
| Dani's recalled LMP, 15 Aug | 2027-05-22 | **Matches the 2 Oct scan exactly.** |

**The last row is worth a moment.** Dani said from the beginning that her last
period began on **15 August**. The clinic chart recorded the 14th, and the app
followed the chart. The crown-rump length now implies an LMP of **15 August** —
her own recollection, confirmed seven weeks later by a measurement that had no
knowledge of it.

It also lands the implied conception on **29 August**, which is the first day of
the window the couple independently recall. Three independent routes to the same
few days.

### Why the 30 October scan did not move the date

**Three reasons, and the first is the strongest.**

**One: the two scans cannot both be right, and the arithmetic shows which.** The
2 October scan measured a crown-rump length of **8.5 mm**. If the 30 October
dating were correct, 2 October would have been **8w0d**, and an embryo at eight
weeks measures roughly **14–18 mm**. One at 6w6d measures about **8–10 mm**.
8.5 mm is about half the size an eight-week embryo would be. The measurement
actually on paper fits the date in use.

**Two: the 30 October scan disagrees with itself by the same eight days.** Femur
length says 11w0d; head circumference says 12w1d. At eleven weeks these
measurements are at the bottom of their useful range — the femur was
**3 millimetres long**, where a single millimetre is worth about three days. A
crown-rump length before 9 weeks is accurate to about ±5–7 days and is the most
accurate dating in obstetrics; late-first-trimester biometry is not.

**Three: an unstable due date is itself a problem.** This pregnancy has now had
four candidate dates. Moving to a weaker measurement, having already settled on
a stronger one, would be the larger of the two available errors.

**The honest limitation.** [ACOG Committee Opinion
700](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date)
sets the thresholds for when a later scan should replace an existing date — more
than 7 days at this stage, and this gap is 8, so **the threshold is technically
crossed.** acog.org is blocked by this app's network, so its full text could not
be read here; secondary sources give the thresholds consistently, but the
stronger claim that a first-trimester date should *never* be revised later could
not be verified in ACOG's own words. **Which is exactly why this is a question
for Dra. Villafria and not a decision the handbook should make.**

### Does that mean the legs are behind and the head is ahead?

**No — and it is worth separating out, because the numbers invite exactly that
reading.**

**Those "weeks" figures are not grades.** The machine measured four lengths and
looked each one up in a table that converts a length into an age. Four tables,
four slightly different answers, one baby. **Nothing in the scan compared the
head to the legs.** Put a ruler and a bathroom scale on the same person and they
will give you two different estimates of their height; that is not the person
being lopsided.

**The femur is the one measurement that cannot carry that weight yet.** It was
**3 millimetres long**, and the report writes it as `0.3 cm` — rounded to the
nearest millimetre. At this stage a femur grows roughly two to three millimetres
a week, so **one millimetre is worth about three days**. The rounding alone
accounts for a day or two before anyone's hand on the calipers is counted. The
head circumference was 5.8 cm, where the same rounding is under 1% of the
number. **That is the whole gap, and it sits in the smallest measurement on the
page.** It is also why femur-based dating charts generally do not begin until
about 12–14 weeks — at eleven weeks the machine is reading off the bottom edge
of its own table.

**"Behind schedule" is also not really a thing yet.** In the first trimester
almost all difference in size is difference in *dating*, not growth — babies
have barely begun to differ from one another. Growth that genuinely runs ahead
or behind, and limbs that are genuinely short for the body, are second- and
third-trimester findings. **They are looked for at the anomaly scan, 18 to 22
weeks**, where the femur is about **3 centimetres** instead of 3 millimetres and
the measurement carries real information. Nobody calls a short-limb finding off
an eleven-week femur, and this scan did not try to.

**A scan where all four measurements agreed to the day would be the surprising
one.** Eight days of spread, at a stage where the smallest of the four is three
millimetres long, is a tight result rather than a worrying one.

**One thing not to lean on here.** The report's "46 g, 56th percentile,
appropriate for gestational age" looks like the reassurance that settles this,
and it is not usable — the weight formula does not work at eleven weeks, for the
same reason the femur chart does not. The check-up entry for 30 October shows the
arithmetic. **The reassurance that does hold needs no formula:** a live baby, a
normal heart rate, normal fluid, and nothing structurally flagged.

### What moved, and what it means practically

The date is **three days later** than the app has been running on since
September. Everything derived from it moved with it — the countdown, the
calendar, the caesarean windows, and the star sign.

**The star sign changed.** On 19 May the baby was a Taurus. The Sun enters
Gemini on 21 May 2027 at about 15:00 Manila time, and the new date is the 22nd.
**It is a Gemini**, with no cusp ambiguity.

*Source: Makati Medical Center first-trimester ultrasound, 2 October 2026, Dr. Sharon Leah R. Enghog. Redating standard: [ACOG Committee Opinion 700](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date). Verified 2026-10-02. Confidence: high.*

### Where the pregnancy stands

On **30 October 2026**: **10 weeks 6 days**, with 204 days to go. The second
scan put the heart rate at **163 beats per minute**, with normal fluid and
nothing structurally flagged. (It also reports a weight of 46 g on the 56th
percentile; **that number is not usable at eleven weeks** and the 30 October
check-up entry shows why.) The small subchorionic hemorrhage is on the scan again at
**0.1 mL**, essentially unchanged from September and too small to be a concern
in itself.

The app computes gestational age as `280 − (EDD − today)` on Manila calendar
dates. The per-pregnancy `dating_offset_days` is zero and should stay there:
the EDD itself now carries the right answer.

### Milestone dates

Recomputed from the 22 May date. Everything below moved three days later than
the version this app ran on through September.

| Milestone | Gestational age | Date |
| --- | --- | --- |
| Implied LMP | 0w0d | 2026-08-15 |
| Implied conception | 2w0d | 2026-08-29 |
| **Heartbeat seen — 128 bpm** | **6w6d** | **2026-10-02** |
| NIPT available from | 10w0d | 2026-10-24 |
| **Second scan — 163 bpm, fluid normal** | **10w6d** | **2026-10-30** |
| **NT scan window — not yet booked** | **11w0d – 13w6d** | **2026-10-31 – 2026-11-20** |
| End of first trimester | 13w6d | 2026-11-20 |
| Anomaly scan window | 18w0d – 22w0d | 2026-12-19 – 2027-01-16 |
| OGTT window | 24w0d – 28w0d | 2027-01-30 – 2027-02-27 |
| Tdap window | 27w0d – 36w0d | 2027-02-20 – 2027-04-24 |
| Third trimester begins | 28w0d | 2027-02-27 |
| RSV vaccine window opens | 32w0d | 2027-03-27 |
| GBS swab window | 35w0d – 37w0d | 2027-04-17 – 2027-05-01 |
| Hospital bag packed by | 35w0d | 2027-04-17 |
| Term | 37w0d | 2027-05-01 |
| **EDD** | **40w0d** | **2027-05-22** |

### If a caesarean is planned

| Week | Window | Note |
| --- | --- | --- |
| 37 — early term | 2027-05-01 – 2027-05-07 | Only with a medical indication |
| **38 — early term** | **2027-05-08 – 2027-05-14** | Only with a medical indication |
| **39 — full term** | **2027-05-15 – 2027-05-21** | ACOG's recommended window for a planned section without an indication |

ACOG recommends timing an elective caesarean at **39w0d or later**, because
neonatal respiratory problems, temperature and glucose instability and NICU
admission are all measurably higher before then. That guidance reverses when
there is a medical or obstetric indication — deferring to 39 weeks is then
explicitly *not* recommended. So the question to settle first is whether a
section would be indicated or elective, not which date.

*Source: [ACOG — Avoidance of Nonmedically Indicated Early-Term Deliveries](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/02/avoidance-of-nonmedically-indicated-early-term-deliveries-and-associated-neonatal-morbidities); [ACOG — Medically Indicated Late-Preterm and Early-Term Deliveries](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2021/07/medically-indicated-late-preterm-and-early-term-deliveries). Verified 2026-09-18.*

40 weeks lands exactly on the due date, which is what an estimated due date
means.

---

## 2. Tests and appointments by stage

All timings are the standard schedule; Dra. Villafria sets the actual plan.

### The reminder schedule, to the birth

**Dated off the 22 May due date, so every row moves if that does.** Nothing
here is a to-do for today — it is the order things arrive in, so none of them
arrives as a surprise.

| Weeks | Dates | What it is |
| --- | --- | --- |
| **16–18** | **5–19 Dec** | **Prenatal and iron.** The prenatal is prescribed and not being taken. **Ask for ferritin** — never ordered, and haemoglobin only shows whether the tank is dry, not how much is left. |
| **18–22** | **19 Dec – 16 Jan** | **The anomaly scan. The big one.** Book it early in the window. Say if there is still no movement — though with an anterior placenta, nearer 20–22 weeks is expected. |
| 20 | 2 Jan | **Halfway.** Pre-eclampsia becomes possible from here, so the headache / vision / swelling trio starts mattering. |
| **24–28** | **30 Jan – 27 Feb** | **Glucose test and a repeat blood count.** The early normal results do **not** cover this — see below. Decide on iron once the count is back. |
| 24+ | from 30 Jan | Flu vaccine, if not already had. |
| **27–36** | **20 Feb – 24 Apr** | **Tdap — in every pregnancy, whatever you have had before.** Earlier in the window beats later. |
| 28 | 27 Feb | Visits move to every two weeks. |
| 32–34 | 27 Mar – 10 Apr | Growth scan and the baby's position. |
| 32–36 | 27 Mar – 24 Apr | RSV vaccine, where available. |
| By 34 | 10 Apr | Cord blood decision, hospital pre-registration, birth plan, backup doctor. |
| 35–37 | 17 Apr – 1 May | GBS swab. |
| 36 | 24 Apr | Weekly visits start. **Hospital bag packed.** Labour signs and when to go in. |
| 39–40 | 15–22 May | Induction and overdue plan. |

#### Two corrections to the version going round

**Anti-D at 28 weeks is off the list.** Blood type came back **Rh positive** on
3 December. Anti-D exists to stop an Rh-negative mother reacting to an
Rh-positive baby, so there is nothing here to prevent — none at 28 weeks, none
after the birth.

**Tdap is not conditional.** A list that says "only if your last shot wasn't
Tdap" is wrong. **One dose in every pregnancy, 27–36 weeks, regardless of
vaccine history** — the point is antibodies crossing to this baby before he is
old enough for his own, not the mother's immunity.

#### Why the early bloods do not cancel the 24–28 week tests

**The glucose test.** HbA1c 5.2% and fasting glucose 76 were both normal — but
those looked for **diabetes that was already there**. The 24–28 week test looks
for **diabetes the pregnancy creates**, driven by placental hormones that did
not exist at five weeks. A normal early HbA1c is especially weak reassurance,
because it often stays normal in women who do turn out to have it.

**The blood count.** Haemoglobin 13.5 was taken at 4w6d, before blood volume
expanded and before iron demand climbed. It does not carry forward.

#### Still never ordered

**Ferritin** and **varicella IgG**. Both were missing from the original request
form and neither has appeared since. Ferritin belongs with the 16–18 week iron
conversation; varicella is a one-line question at any visit.

*Dates computed from the 22 May 2027 due date. Tdap guidance from [CDC](https://www.cdc.gov/pertussis/vaccines/tdap-vaccination-during-pregnancy.html) and ACOG. Verified 2026-12-03.*

### The second trimester, dated

**Weeks 14 to 27 — 21 November 2026 to 26 February 2027.** Everything below is
computed from the 22 May due date, so if that date moves, these move with it.

| When | Gestation | What |
| --- | --- | --- |
| ~~20 Nov~~ | 13w6d | ~~NT window closes~~ — passed without one. Little lost; see 27 Nov entry. |
| **27 Nov** | 14w6d | **Done — anatomy survey all normal, due date settled at 22 May.** |
| **29 Nov** | 15w1d | Thyroid bloods — **add blood type, Rh, ferritin and varicella to this draw** |
| 5 Dec | 16w0d | First flutters possible from about here |
| 12–16 Dec | 17w0d | Japan. The best travel window of the pregnancy. |
| **19 Dec – 16 Jan** | **18–22w** | **The anomaly scan. The big one of this trimester.** |
| 2 Jan | 20w0d | **Halfway.** Pre-eclampsia becomes a thing to watch from here. |
| 30 Jan – 27 Feb | 24–28w | Glucose test (OGTT) |
| 20 Feb | 27w0d | Tdap opens — **early in the window beats late** |
| ~~27 Feb~~ | 28w0d | ~~Anti-D if Rh negative~~ — **not needed. Rh positive, confirmed 3 December.** |
| 26 Feb | 27w6d | Third trimester starts the next day |

#### The four still outstanding from September, now with deadlines

1. **~~Blood type and Rh.~~ Done — Rh positive.** The anti-D question is
   closed: it exists to protect an Rh-negative mother, so there is nothing to
   prevent here. Nothing due at 28 weeks, nothing after the birth.
2. **Ferritin.** Iron demand climbs steeply from the second trimester — this is
   the stretch where stores get drained, and haemoglobin only shows it once the
   tank is already empty.
3. **Varicella IgG.** Also never ordered.
4. **Pre-pregnancy weight.** The weight tracker cannot say whether gain is on
   track without it, **and this is the trimester where gain actually starts** —
   roughly 0.4kg a week from here for a normal starting BMI.

**All four of the blood tests are one draw.** 29 November is already booked for
the thyroid; adding three tubes to it costs nothing extra in needles.

#### What changes in the body

**This is the good stretch, and the reputation is earned.** Nausea usually
eases, energy comes back, and appetite returns.

- **The bump shows**, usually 16–20 weeks.
- **First movements, 16–22 weeks — and expect the later end.** With a first baby
  it is usually nearer 20 than 16, and **the 27 November scan found an anterior
  placenta**, which sits between the baby and the front of the abdomen and
  cushions the kicks. **Later still, then: nearer 20–22 weeks.** It feels like
  bubbles or flutters rather than kicks. **A quiet month from here is expected,
  not a warning.** There is nothing to count yet — movement counting matters in
  the third trimester, once a pattern exists.
- **Round ligament pain** — sharp twinges low down when standing, sneezing or
  turning over. The uterus is outgrowing the ligaments holding it. Normal.
- **Heartburn, constipation, bleeding gums, nosebleeds, a blocked nose.** All
  ordinary, all from more blood volume and relaxed smooth muscle.
- **Skin:** linea nigra down the belly, and melasma on the face. **Sunscreen
  matters more than usual in Manila** — sun makes melasma worse.
- **Start the habit of sleeping on your side**, before the bump makes it
  compulsory.

#### The red flags change shape here

The first-trimester list was about losing the pregnancy. This one is not.

- **Bleeding**, at any point
- **Regular contractions before 37 weeks**
- **Fluid leaking** from the vagina
- **Severe headache with vision changes and sudden swelling** — the
  pre-eclampsia pattern, which only becomes possible **after 20 weeks**, so
  from 2 January
- **A change in movement, once movements are established**

#### Life admin that belongs in this trimester

**CJ's own checklist put all of this in the second trimester, and she was
right** — it is the window where there is energy to do it.

- **Start the yaya search.** Finding, vetting and the paperwork take months.
- **Buy the High-priority items.** ₱194,544 of the ₱196,704 sits in that tier,
  so this is the real spend. Travel and Nursery are 66% of it between them.
- **Prenatal yoga or classes**, and a dental check-up while the gums are
  cooperating.
- **The hospital bag is not this trimester.** That is about 35 weeks.

*Verified 2026-11-19. All dates computed from the 22 May 2027 due date. Confidence: high on the windows, which are standard; the body changes are typical rather than guaranteed.*

| Test | When | What it is | Source | Confidence |
| --- | --- | --- | --- | --- |
| Dating / viability scan | 6–9 weeks | Confirms pregnancy location, heartbeat, and dating. Dating by crown-rump length in the first trimester is more accurate than LMP. | ACOG / RCOG standard practice | high |
| NIPT (cell-free DNA) | From 10 weeks | Blood screen for trisomy 21, 18, 13. A screen, not a diagnosis — a high-risk result needs confirmatory testing. | ACOG Practice Bulletin 226 | high |
| NT scan | 11w0d – 13w6d | Nuchal translucency + nasal bone, usually combined with first-trimester bloods. | Fetal Medicine Foundation standard window | high |
| Anomaly scan (CAS) | 18–22 weeks | Detailed structural survey. | Philippine Society of Maternal Fetal Medicine | high |
| OGTT | 24–28 weeks | Gestational diabetes screen. 75g two-hour test is standard in PH practice. | ADA / PH practice | high |
| Tdap | 27–36 weeks, **early in the window** | Maternal antibodies cross to the baby; pertussis protection before the baby's own shots. Given in *every* pregnancy, regardless of prior doses. | ACOG | high |
| RSV vaccine (Abrysvo) | 32w0d – 36w6d | Single dose, not within 2 weeks of a planned delivery. | ACOG Practice Advisory; ACOG 2026–27 respiratory season release, Sept 2026 | high |
| GBS swab | 35–37 weeks | Group B strep; a positive result means IV antibiotics in labour. | ACOG | high |

### Two flags on the vaccine timing

**RSV seasonality is not the US calendar.** ACOG's window of 1 September –
1 March reflects Northern-Hemisphere temperate RSV seasonality. Philippine RSV
activity tracks the rainy season instead, broadly mid-year. Dani reaches
32 weeks on **28 March 2027** on standard dating. Whether that is the right
moment is a question for Dra. Villafria against local surveillance — do **not**
let the app assert the US window as though it applied in Manila.
`confidence: low` on the seasonal timing; `high` on the 32–36 week gestational
window itself.

**Tdap: earlier in the window is better.** 27–28 weeks beats 35 weeks, because
antibody transfer needs time. Worth surfacing as a nudge, not just a date range.

*Sources: [ACOG maternal RSV vaccination](https://www.acog.org/clinical/clinical-guidance/practice-advisory/articles/2023/09/maternal-respiratory-syncytial-virus-vaccination), [ACOG 2026–27 respiratory virus season recommendations](https://www.acog.org/news/news-releases/2026/09/acog-releases-2026-27-respiratory-virus-season-immunization-recommendations), [ACOG Tdap in pregnancy](https://www.acog.org/womens-health/faqs/the-tdap-vaccine-and-pregnancy), [PSMFM congenital anomaly scan](https://psmfm.org/web/information-hub/congenital-anomaly-scan/). Verified 2026-09-18.*

---

### When the sex can actually be known

**Not from an eleven-week scan picture, and not by anybody.** This is worth
stating plainly because early scan images get studied hopefully, and the honest
position is that there is nothing there to read yet — not because the picture is
blurry, but because the anatomy has not finished happening.

**The reason is rather lovely.** External genitalia grow from **the same
structure in both sexes** — the genital tubercle, which forms around week nine
and looks identical either way. It only begins to differentiate from about week
eleven, under testosterone or its absence, and is not finished until roughly
week fourteen. **So at 11w3d it is mid-process.** There is nothing to see because
it has not been decided yet in the visible sense, however long ago it was
decided in the chromosomal one.

#### The three routes, in order of when they can answer

| Route | Earliest | On this pregnancy | Accuracy |
| --- | --- | --- | --- |
| **NIPT blood test** | 10w0d | **from 24 Oct — available now** | **>99%** |
| Nub angle at the NT scan | ~12w | the NT visit, before 20 Nov | ~70% at 11w, ~80% at 12w, ~90% at 13w |
| **Anomaly scan** | 18w0d | **19 Dec – 16 Jan** | ~99% with a cooperative baby |

**NIPT is the only one that can answer today.** It reads fetal DNA from a
maternal blood sample and reports sex chromosomes to better than 99%. **Fetal
sex is an opt-in on every tier, Lite included** — so wanting to know early is
not a reason to buy a more expensive panel, which is the upsell this handbook
warns about in the next section. Occasionally it is wrong for interesting
reasons — a vanishing twin, or maternal mosaicism — but these are rare.

**The nub angle is a guess, and should be treated as one.** Between 11 and 13
weeks a sonographer can measure the genital tubercle's angle against the spine:
roughly 30 degrees or more reads male, flat or parallel reads female. It needs a
precise mid-sagittal plane and a still baby. **At eleven weeks it is about 70%
accurate — three nurseries in ten painted the wrong colour.** By thirteen weeks
it is about 90%. **If the NT scan happens late in its window it is worth asking**,
with the number attached to the answer.

**The anomaly scan is the definitive ultrasound answer**, and on the current
dating that is **19 December to 16 January.**

**None of the folk methods work** — belly shape, heart rate, cravings, the ring
on a string. The myths table in section 11 goes through them. The 163 bpm from
the 30 October scan says nothing either: the old "over 140 means a girl" rule has
been tested repeatedly and does not hold.

#### And if someone insists on guessing

**The only real information available is the birth ratio**, which runs about
**105 boys to 100 girls** worldwide. That makes any guess **51.2% boy** — an edge
of one and a bit percentage points over a coin. Anyone offering more confidence
than that from an early scan picture, this handbook included, is performing
rather than reading.

#### Keeping the scan pictures — a practical note

**Those printouts are thermal paper and they fade.** Months to a few years,
faster in heat and light, and Manila supplies both. The images are a keepsake
worth more than the paper will survive.

- **Ask for the digital files** at each scan — a USB stick, an emailed set, or a
  portal download. Most units can do it and most do not offer unless asked.
- **Photograph the printout the same day**, flat, straight-on, in even light
  with no flash. **Do not zoom in while photographing** — fill the frame and
  crop later, which keeps every pixel the paper actually holds.
- **Zooming cannot recover detail that is not there.** The cross-hatch texture
  on a scan printout is the printer's dither pattern, not the scan — so a
  magnified photo of a printout is reading the printer, not the baby. Another
  reason the digital file is the one to ask for.
- Keep them out of the sun, and out of plastic sleeves that trap heat.

*Sources: [Efrat et al. — first-trimester determination of fetal gender by ultrasound](https://pubmed.ncbi.nlm.nih.gov/10520895/); [NHS — 20-week screening scan](https://www.nhs.uk/pregnancy/your-pregnancy-care/20-week-scan/); cfDNA sex-chromosome performance from the NIPT sources in this section. Verified 2026-11-03. Confidence: high on the routes and the windows; the nub accuracy figures vary between studies and are given as the usual range, not as precise values.*

### How it turned out

> **Resolved 11 November 2026 — everything below is kept as the reasoning at the
> time.** The **Premium** panel was taken, drawn 31 October. **Every item came
> back Low Risk**: trisomies, sex chromosomes, and the 108-syndrome microdeletion
> screen, on a fetal fraction of **17.5%** against a 4% minimum. The roughly
> 1-in-10 chance of a false alarm that the sections below warn about **did not
> materialise** — which was always the likely outcome. The money bought
> reassurance rather than information, and nothing was lost by it. Full numbers
> in the 11 November check-up entry.
>
> **One thing a clear result does not do: replace the anomaly scan.** NIPT does
> not look at structure and does not screen for open neural tube defects. That
> is still 19 December to 16 January.

### Choosing an NIPT tier — the quoted options

Three tiers were quoted in October 2026. The prices rise with the number of
conditions screened, and **the usefulness does not rise with them.**

| Tier | Price | What it adds |
| --- | --- | --- |
| **NICE Lite** | **₱21,500** | Trisomy 21, 18, 13. Fetal sex optional |
| NICE Premium | ₱38,500 | Adds trisomy 9, 16, 22; sex chromosomes; 8 microdeletions; "108 other conditions" |
| NICE Premium Plus | ₱44,000 | Adds all 22 chromosomes |

**The short version: Lite, or nothing. Not the other two.**

#### Why a bigger panel is not a better test

NIPT is excellent at trisomy 21 and good at 18 and 13. It is poor at everything
the expensive tiers add, and the reason is arithmetic rather than technology.

A screening test's usefulness depends on how common the thing is. When a
condition is rare, **most positives are false positives, however good the
test.** The number that captures this is the positive predictive value — of
everyone told "positive", what share actually are.

At Dani's age, with a test at roughly 99.9% specificity:

| What a "positive" would mean | Chance it is real |
| --- | --- |
| Down syndrome (T21) | **about 50%** |
| Edwards (T18) | about 16% |
| Turner (monosomy X) | about 28% |
| 22q11.2 deletion | about 16% |
| 1p36 deletion | about 12% |
| Patau (T13) | about 5% |

**Even the headline result is a coin toss at 27.** A positive T21 result is
about as likely to be wrong as right, because Down syndrome is rare at her age —
roughly 1 in 1,000 — and the test's small error rate is applied to the 999 who
do not have it.

#### The "plus 108 other conditions" is the part to be most wary of

Screening for many rare things at once stacks up false alarms:

| Conditions screened | Chance of at least one false positive |
| --- | --- |
| 3 (Lite) | 0.3% |
| 10 | 1% |
| **110 (Premium)** | **about 10%** |

**Roughly one in ten people taking the 110-condition panel will be told
something is wrong when nothing is** — and that is the optimistic figure,
assuming every one of those 108 conditions is screened as accurately as trisomy
21. They are not; most have no published performance data at all.

#### What the professional bodies actually say

- **Rare autosomal trisomies** (trisomy 9, 16, 22 — added by Premium): the
  professional societies are **unanimous in recommending against** screening for
  these, citing insufficient data.
- **Microdeletions:** ACOG, SMFM and ISPD **do not endorse** screening for them.
  ACMG supports **22q11.2 only**, and specifically does not recommend the others.
- **All 22 chromosomes** (Premium Plus): this is rare-trisomy screening taken to
  its maximum, and is the option with the least support of the three.
- **Trisomy 21, 18, 13 and the sex chromosomes** are the part everyone endorses.

#### What a positive result would actually lead to

**Nothing on this card is a diagnosis.** Every tier is a screen. A positive
result of any kind leads to the same place: a diagnostic test — CVS or
amniocentesis — which takes a sample from the pregnancy itself and carries a
small procedure-related miscarriage risk.

So a false positive is not a harmless scare. It costs weeks of fear and can lead
to an invasive test that was never needed. **That cost scales with the size of
the panel, while the benefit does not.**

#### Two things that are not this decision

**Fetal sex is an opt-in on every tier**, including Lite. Wanting to know early
is not a reason to upgrade.

**The NT scan is separate, and it is not optional in the same way.** It is an
ultrasound at 11–13+6 weeks, it is standard first-trimester care, and it happens
whether or not any blood is drawn. Declining NIPT is a reasonable choice;
skipping the NT scan is a different decision entirely.

#### If an HMO is paying

A reasonable objection: if the cost is not Dani's, why not take the biggest
panel? **Because the money was never the main argument.**

**What free does change.** The one defensible thing Premium adds over Lite is
**sex chromosome screening** — Turner, Klinefelter, Triple X, XYY. That part
*is* endorsed by ACOG and ACMG, and Lite does not include it. At ₱17,000 extra
it was not worth it. At no extra cost, it is a fair reason to prefer Premium.

**What free does not change.** The false-alarm problem is identical whoever
pays. A 10% chance of being told something is wrong when it is not costs the
same in fear, and in a possible amniocentesis, at ₱0 as at ₱38,500. **No HMO
reimburses that.** And Premium Plus — all 22 chromosomes — is still screening
the professional bodies are unanimously against, free or not.

**So the question to ask the laboratory is not about price. It is: can the
report be limited?** Some laboratories will run the panel and report only the
trisomies and sex chromosomes, suppressing the microdeletions and the "108
other conditions". If this one will, **Premium with a limited report is the
best option available.** If the report comes as a whole, **Lite is still the
better choice even at zero cost**, because the extra findings are mostly
low-quality and cannot be un-known once read.

**Before assuming it is covered, get it in writing.** Screening and genetic
tests are among the most commonly excluded items in Philippine HMO plans, and
maternity cover is often a separate rider with its own cap. Coverage of the
consultation says nothing about coverage of the test. Ask for a **Letter of
Authorisation before the blood is drawn**, and confirm:

- Is NIPT covered at all, or excluded as screening or genetic testing?
- **Which tier** — the basic one only, or any of them?
- Is there a **cap**, and what is the balance if the tier costs more?
- Does it need **pre-approval**, and from whom?
- Is **this laboratory** accredited with the plan?

A verbal "yes, it's covered" from a clinic desk is not coverage. If the claim is
denied afterwards, the full amount falls to Dani.

#### If it were a straight recommendation

**Paying out of pocket: take Lite, or take none.** **Covered by an HMO: take
Premium if the laboratory will limit the report to trisomies and sex
chromosomes, and Lite if it will not.** Premium Plus in neither case.

Dra. Villafria did not strongly recommend NIPT, and
her reasoning — age 27, no family history — is the same reasoning that makes the
expanded panels poor value. If the test is wanted for reassurance, Lite buys the
reassurance. The extra ₱17,000 for Premium, and ₱22,500 for Premium Plus, buys
screening that the professional bodies advise against and a materially higher
chance of a false alarm.

**Timing:** NIPT can be drawn from **10w0d, 24 October**. The NT scan window is
**31 October – 20 November**. Drawing bloods in the last week of October puts
the result in hand around the scan, which is the tidiest order.

*Sources: [ACMG evidence-based clinical guideline on NIPS](https://www.gimjournal.org/article/S1098-3600(22)01004-8/pdf); [SMFM Consult Series #74 — cell-free DNA screening, updated guidance](https://obgyn.onlinelibrary.wiley.com/doi/10.1002/pmf2.70139); [overview of current prenatal screening guidelines](https://obgyn.onlinelibrary.wiley.com/doi/full/10.1002/pmf2.70016). Predictive values computed from published sensitivity and specificity against age-specific prevalence — illustrative of the size of the effect, not a quote for this laboratory's assay. Verified 2026-10-07. Confidence: high on the guidance, medium on the exact percentages.*

## 3. Week by week (4–40)

Each week supplies six fields for the `weeks` seed table: `size`, `baby`,
`you`, `tests`, `nutrition`, `stretch`, `filipinoNote`.

**Size comparisons are approximations**, and deliberately so — babies vary
enormously and the fruit is a mnemonic, not a measurement. Each week gives a
fruit and a Filipino-market item; the app should label both "roughly the size
of".

*Developmental content follows the standard sequence described by ACOG, the NHS
pregnancy guide and Mayo Clinic's fetal development series. Verified
2026-09-18. Confidence: high for the sequence; the week at which any individual
milestone appears varies by a week either way between sources.*

### First trimester

**Week 4 — poppy seed / one malunggay leaflet**
- *Baby:* A ball of cells has burrowed into the uterine lining and become an embryo with three layers, which will form the nervous system, the organs, and the skin and skeleton.
- *You:* Most people feel nothing at all. A pregnancy test turns positive around now. Some light spotting as the embryo implants is normal.
- *Tests:* Confirm the pregnancy. Book a first appointment with Dra. Villafria.
- *Nutrition:* Folic acid, 400mcg daily, ideally already started. This is the window where it matters most for neural tube closure.
- *Stretch:* Nothing new. Keep whatever you already do.
- *Filipino life:* Most couples tell nobody yet — not even family. There is no obligation to.

**Week 5 — sesame seed / a single sago pearl**
- *Baby:* The neural tube closes. A heart tube begins to beat, though far too faintly to hear.
- *You:* Tiredness that feels unreasonable. Sore breasts. Nausea may start.
- *Tests:* First prenatal visit is usually booked for 6–8 weeks.
- *Nutrition:* Folate continues. Start thinking about iron-rich food; pair it with calamansi for absorption.
- *Stretch:* Gentle walking. Nothing strenuous is required.
- *Filipino life:* If you are still commuting in Makati traffic, this is the week that starts to feel long.

**Week 6 — lentil / one mung bean (monggo)**
- *Baby:* Facial features begin as small folds. Arm and leg buds appear. The heartbeat may be visible on a scan.
- *You:* Morning sickness rarely keeps to mornings. Smells become overwhelming.
- *Tests:* Dating scan often falls between 6 and 9 weeks.
- *Nutrition:* Eat what stays down. This is not the week for nutritional perfection.
- *Stretch:* Gentle neck and shoulder rolls; nausea makes people hunch.
- *Filipino life:* Ginger tea (salabat) is the standard local remedy for nausea, and it is a reasonable one.

**Week 7 — blueberry / one calamansi**
- *Baby:* The brain is growing fast. Hands and feet look like paddles.
- *You:* More frequent trips to the bathroom. Possibly food aversions to things you used to love.
- *Tests:* Bloods at the first visit: blood type, CBC, hepatitis B, syphilis, HIV, urinalysis.
- *Nutrition:* Small, frequent meals beat three large ones. Dry crackers before getting up can help.
- *Stretch:* Morning routine, trimester one — slow, short, no core work.
- *Filipino life:* The repeat scan falls just before this week. Vietnam was planned for around now and has been cancelled.

**Week 8 — raspberry / one small kalamansi to a grape**
- *Baby:* Now officially a fetus. Fingers and toes are separating. It moves, though you cannot feel it.
- *You:* Nausea often peaks between weeks 8 and 11.
- *Tests:* If not already done, the dating scan.
- *Nutrition:* Vitamin B6 helps some people with nausea — ask Dra. Villafria before adding anything.
- *Stretch:* Cat-cow on hands and knees, slowly.
- *Filipino life:* Aircon and hydration matter more than usual; Manila heat plus nausea is a bad pairing.

**Week 9 — green olive / one lanzones**
- *Baby:* The tail is gone. Essential organs are all present in early form.
- *You:* Waistbands feel different before there is anything to see.
- *Tests:* Discuss NIPT — available from week 10.
- *Nutrition:* Keep fluids up. Dehydration makes nausea worse, which makes drinking harder.
- *Stretch:* Ankle circles and calf stretches; circulation changes start early.
- *Filipino life:* Worth deciding now who gets told first, before anyone guesses.

**Week 10 — prune / one small santol**
- *Baby:* Vital organs are functioning. Nails begin forming.
- *You:* Nausea may begin to lift, or may not — both are normal.
- *Tests:* **NIPT available from today.** NT scan can be booked for 11–13+6.
- *Nutrition:* Iodine matters for brain development; iodised salt and fish cover it.
- *Stretch:* Add gentle hip openers.
- *Filipino life:* NIPT is widely available in Metro Manila but is largely out of pocket — see costs.

**Week 11 — lime / one dalandan**
- *Baby:* Bones are hardening. The baby can hiccup, though you cannot feel it.
- *You:* Energy may start to return.
- *Tests:* **NT scan window opens.**
- *Nutrition:* Calcium, 1000mg daily. Kesong puti, milk, sardines with bones.
- *Stretch:* Morning routine, full version.
- *Filipino life:* Many couples book the NT scan and the announcement photos on the same day.

**Week 12 — plum / one small mango**
- *Baby:* Reflexes are developing. Fingers and toes can curl.
- *You:* The uterus is rising out of the pelvis. Miscarriage risk drops substantially from here.
- *Tests:* NT scan, if not already done.
- *Nutrition:* Start DHA if not already — 200–300mg daily.
- *Stretch:* Add gentle side stretches.
- *Filipino life:* **The traditional announcement point.** Many Filipino couples wait until after 12 weeks precisely because of the drop in risk.

**Week 13 — peach / one chico**
- *Baby:* Vocal cords form. Fingerprints are appearing.
- *You:* The last week of the first trimester. Appetite often returns properly.
- *Tests:* NT scan window closes at 13+6.
- *Nutrition:* From the second trimester, roughly +340 kcal a day. Not before.
- *Stretch:* Begin the second-trimester routine next week.
- *Filipino life:* Expect food to start arriving from relatives once the news is out.

### Second trimester

**Week 14 — lemon / one saba banana**
- *Baby:* Facial muscles work; the baby can squint and frown. Fine lanugo hair covers the skin.
- *You:* The "good trimester" usually begins. Energy returns.
- *Tests:* Routine check-up.
- *Nutrition:* +340 kcal daily from now. That is a sandwich and a glass of milk, not a second dinner.
- *Stretch:* Second-trimester routine. **Stop lying flat on your back for long periods from about 16 weeks.**
- *Filipino life:* A good window for travel, if any is planned.

**Week 15 — apple / one medium mango**
- *Baby:* Can sense light through closed eyelids. Bones continue hardening.
- *You:* Possible nasal congestion and bleeding gums — both are normal pregnancy circulation changes.
- *Tests:* Routine.
- *Nutrition:* Vitamin C with iron-rich meals. Calamansi over everything is genuinely good advice here.
- *Stretch:* Side-lying rest position; start getting used to sleeping on the left.
- *Filipino life:* Soft toothbrush; dental care is safe and worth keeping up in pregnancy.

**Week 16 — avocado / one small papaya**
- *Baby:* May begin to hear. Growing rapidly.
- *You:* Some feel the first flutters between 16 and 22 weeks. First pregnancies tend towards the later end.
- *Tests:* Routine. Book the anomaly scan.
- *Nutrition:* Choline — eggs are the easiest source, and if they are unbearable the nutrients section lists what replaces them.
- *Stretch:* Pelvic tilts. Avoid supine positions.
- *Filipino life:* **The Japan trip falls here** — 12–16 December, the best-timed one. See travel.

**Week 17 — pear / one guava**
- *Baby:* Fat stores begin to form. The skeleton shifts from cartilage to bone.
- *You:* Round ligament pain — sharp, brief twinges at the sides of the belly when you move suddenly.
- *Tests:* Routine.
- *Nutrition:* Keep protein steady across the day.
- *Stretch:* Gentle hip flexor stretch helps round ligament discomfort.
- *Filipino life:* Time to think about whether you will find out the sex, and whether you want a reveal.

**Week 18 — bell pepper / one small buko**
- *Baby:* Yawning, and moving a great deal. The sex is usually visible on a scan.
- *You:* Movement becomes more convincing.
- *Tests:* **Anomaly scan window opens (18–22 weeks).**
- *Nutrition:* Iron demand rises through the second trimester.
- *Stretch:* Add wall-supported squats if comfortable.
- *Filipino life:* Gender reveals are popular and often large. There is no obligation to have one.

**Week 19 — mango / one large mango**
- *Baby:* Vernix, a waxy coating, protects the skin. Sensory areas of the brain develop.
- *You:* Possible leg cramps at night, and dizziness on standing quickly.
- *Tests:* Anomaly scan, if booked.
- *Nutrition:* Magnesium and hydration for cramps.
- *Stretch:* Calf stretches before bed, specifically.
- *Filipino life:* Standing in long queues gets harder; ask for the priority lane, which you are entitled to.

**Week 20 — banana / one medium papaya**
- *Baby:* Halfway. Swallowing, and producing meconium.
- *You:* The bump is usually visible to others now.
- *Tests:* Anomaly scan commonly falls this week.
- *Nutrition:* Fibre and water; constipation is very common from here.
- *Stretch:* Full second-trimester routine, morning and night.
- *Filipino life:* Halfway is a common point for a small family celebration.

**Week 21 — carrot / one medium sayote**
- *Baby:* Movements become coordinated kicks rather than flutters.
- *You:* Appetite is usually strong. Heartburn may begin.
- *Tests:* Routine.
- *Nutrition:* Smaller meals help heartburn more than avoiding specific foods does.
- *Stretch:* Upper-back opener; posture is starting to change.
- *Filipino life:* **India trip falls near here.** This is the highest-planning trip — see travel.

**Week 22 — papaya / one small melon**
- *Baby:* Lips, eyelids and eyebrows are distinct. Grip is developing.
- *You:* Stretch marks may appear. Nothing prevents them reliably, whatever the cream claims.
- *Tests:* Anomaly scan window closes.
- *Nutrition:* Keep calcium consistent.
- *Stretch:* Add thoracic rotation, seated.
- *Filipino life:* Ignore the pressure to buy expensive stretch mark oils. Moisturiser is fine.

**Week 23 — grapefruit / one small langka segment cluster**
- *Baby:* Can hear voices clearly now — including Nico's, which is lower and carries better.
- *You:* Swelling in the feet, especially in Manila heat.
- *Tests:* Routine.
- *Nutrition:* Reduce added salt if swelling is bothersome, but do not cut salt drastically.
- *Stretch:* Legs up the wall, five minutes, in the evening.
- *Filipino life:* This is a good week for Nico to start talking to the bump. It is not silly; the baby can hear him.

**Week 24 — corn cob / one medium suha segment**
- *Baby:* **Viability milestone.** Lungs develop surfactant. Survival outside the womb becomes possible with intensive care.
- *You:* Braxton Hicks — irregular, painless tightenings — may begin.
- *Tests:* **OGTT window opens (24–28 weeks).**
- *Nutrition:* Balanced carbohydrates ahead of the glucose test; do not crash-diet before it.
- *Stretch:* Keep the routine short and frequent rather than long.
- *Filipino life:* A meaningful milestone worth marking privately.

**Week 25 — cauliflower / one small upo**
- *Baby:* Putting on fat. Skin is less translucent.
- *You:* Backache is common as the centre of gravity shifts.
- *Tests:* Routine.
- *Nutrition:* Protein at breakfast steadies energy through the day.
- *Stretch:* Pelvic tilts and child's pose with knees wide.
- *Filipino life:* Consider the yaya search now if you plan to hire — good ones are booked early.

**Week 26 — lettuce head / one medium pechay bundle**
- *Baby:* Eyes open. Responds to sound with movement.
- *You:* Sleep gets harder. A pillow between the knees helps.
- *Tests:* OGTT if not yet done.
- *Nutrition:* Avoid large meals late; reflux worsens lying down.
- *Stretch:* Night routine, emphasising hips.
- *Filipino life:* Start the hospital pre-registration conversation with Makati Med.

**Week 27 — cabbage head / one small kalabasa**
- *Baby:* Last week of the second trimester. Brain activity increases sharply.
- *You:* Shortness of breath as the uterus presses upward.
- *Tests:* **Tdap window opens — take it early in the window, not late.**
- *Nutrition:* Iron; demand peaks in the third trimester.
- *Stretch:* Side-lying stretches only; avoid supine.
- *Filipino life:* A good time to file the SSS maternity notification. See benefits.

### Third trimester

**Week 28 — aubergine / one medium kalabasa**
- *Baby:* Can blink. Sleep cycles, including REM, are established.
- *You:* Visits usually move to every two weeks.
- *Tests:* OGTT window closes. Tdap if not yet given. Rh immunoglobulin if Rh negative.
- *Nutrition:* **+450 kcal daily from the third trimester.**
- *Stretch:* Third-trimester routine: shorter holds, wider base, more support.
- *Filipino life:* Baby showers are commonly held in the third trimester here, not earlier.

**Week 29 — butternut squash / one medium kalabasa**
- *Baby:* Muscles and lungs maturing. Kicks are strong enough to be visible.
- *You:* Heartburn, haemorrhoids and swelling are all common and all normal.
- *Tests:* Routine.
- *Nutrition:* Fibre, water, and do not ignore constipation.
- *Stretch:* Supported squats and pelvic floor work.
- *Filipino life:* **Mexico trip falls near here — see the Zika warning. This is the trip to reconsider.**

**Week 30 — large cabbage / one small winter melon**
- *Baby:* Around 1.3kg. Gaining roughly 200g a week from here.
- *You:* Fatigue returns. Sleep is broken.
- *Tests:* Routine. Start discussing the birth plan.
- *Nutrition:* Keep iron and calcium steady.
- *Stretch:* Birth-ball sitting instead of a chair, where practical.
- *Filipino life:* Start the hospital bag list even if you pack it later.

**Week 31 — coconut / one buko**
- *Baby:* All five senses working. Turning towards light.
- *You:* Braxton Hicks more noticeable.
- *Tests:* Routine.
- *Nutrition:* Small frequent meals; there is less room for the stomach now.
- *Stretch:* Hip and lower back focus.
- *Filipino life:* Confirm what Makati Med allows for birth companions — policies change.

**Week 32 — jicama / one medium singkamas**
- *Baby:* Most babies have turned head-down, though many still turn later.
- *You:* Visits may increase in frequency.
- *Tests:* **RSV vaccine window opens (32–36 weeks)** — but see the seasonality flag above; confirm timing with Dra. Villafria.
- *Nutrition:* Vitamin D and calcium for the final bone-building phase.
- *Stretch:* Avoid deep twists. Keep movements small and supported.
- *Filipino life:* **Airline cutoff territory.** Most carriers require medical clearance from around here. Flying gets complicated from this point.

**Week 33 — pineapple / one medium pinya**
- *Baby:* Bones hardening, except the skull, which stays soft to allow moulding during birth.
- *You:* Possible carpal tunnel symptoms from fluid retention.
- *Tests:* Routine.
- *Nutrition:* Keep hydration high in Manila heat.
- *Stretch:* Wrist and forearm stretches, genuinely useful this week.
- *Filipino life:* Confirm the paediatrician who will attend the birth.

**Week 34 — cantaloupe / one small melon**
- *Baby:* Fingernails reach the fingertips. Lungs nearly mature.
- *You:* The baby may drop, easing breathing but increasing pelvic pressure.
- *Tests:* Routine, likely weekly soon.
- *Nutrition:* Steady, unremarkable eating. Nothing special required.
- *Stretch:* Gentle only. Stop anything that strains.
- *Filipino life:* Finalise the birth plan and share it with Dra. Villafria.

**Week 35 — honeydew melon / one medium melon**
- *Baby:* Gaining fat quickly. Getting into position.
- *You:* Frequent urination returns as the head engages.
- *Tests:* **GBS swab window opens (35–37 weeks).**
- *Nutrition:* Keep iron up going into delivery.
- *Stretch:* Pelvic floor and breathing practice.
- *Filipino life:* **Hospital bag packed by now.** Both bags — Dani's and Nico's.

**Week 36 — romaine lettuce / one medium papaya**
- *Baby:* Considered early term from 37 weeks; almost there.
- *You:* Visits usually become weekly.
- *Tests:* GBS if not done. Tdap window closes.
- *Nutrition:* Eat normally. There is no food that starts labour, whatever you are told.
- *Stretch:* Walking and gentle hip openers.
- *Filipino life:* Expect a great deal of advice this month. See the pamahiin section.

**Week 37 — Swiss chard / one small langka**
- *Baby:* **Early term.** Practising breathing and sucking.
- *You:* Nesting is common. So is exhaustion.
- *Tests:* Weekly checks. Position assessed.
- *Nutrition:* Nothing special. Keep eating well.
- *Stretch:* Whatever is comfortable, and nothing that is not.
- *Filipino life:* Confirm the route to Makati Med, and a backup for traffic.

**Week 38 — leek / one medium upo**
- *Baby:* Around 3kg. Organs ready.
- *You:* Pelvic pressure, and possibly a loss of the mucus plug.
- *Tests:* Weekly.
- *Nutrition:* Keep hydrated; early labour is tiring.
- *Stretch:* Walking, birth ball, breathing.
- *Filipino life:* Keep the phone charged and the car fuelled.

**Week 39 — watermelon (small) / one small pakwan**
- *Baby:* **Full term.** Brain and lungs continue to mature right up to birth.
- *You:* Any day. Braxton Hicks may become regular contractions.
- *Tests:* Weekly, with position and cervix checks.
- *Nutrition:* Eat when hungry; labour uses a lot of energy.
- *Stretch:* Gentle movement, rest when tired.
- *Filipino life:* Ignore anyone who tells you the baby is late. 39 weeks is full term.

**Week 40 — pumpkin / one medium kalabasa**
- *Baby:* Fully developed and ready.
- *You:* The EDD is an estimate. Only about 1 in 20 babies arrive on it.
- *Tests:* Monitoring increases past the due date. Discuss the induction plan.
- *Nutrition:* Normal eating.
- *Stretch:* Rest, walk, breathe.
- *Filipino life:* Going past the due date is normal and not a failure. Expect a lot of phone calls.

---

## 4. Food guide

Seeds the `foods` table. Columns: `name`, `category`, `status`
(`safe` / `caution` / `avoid`), `reason`, `aliases`.

**The framing matters.** Most of this list is `safe`. The app should default to
reassurance and reserve `avoid` for genuine risk — a checker that flags
everything is a checker nobody opens twice.

*Sources: the risk categories below follow ACOG and NHS food-in-pregnancy
guidance (listeria, toxoplasma, salmonella, methylmercury, vitamin A). Filipino
dish assessments apply those same categories to local preparation methods.
Verified 2026-09-18. Confidence: high for the underlying rules; medium for
individual dish calls, which depend on how a given kitchen prepares them.*

### The five rules underneath the list

1. **Raw or undercooked animal protein** — risk of listeria, salmonella, toxoplasma.
2. **Unpasteurised dairy** — listeria.
3. **High-mercury fish** — methylmercury accumulates and affects the developing nervous system.
4. **Liver and high-dose vitamin A** — teratogenic in large amounts.
5. **Alcohol** — no established safe amount at any stage.

Everything else is a question of hygiene and reheating, not of the food itself.

### Filipino dishes and local items

| Food | Status | Reason |
| --- | --- | --- |
| Kinilaw | avoid | Raw fish "cooked" in vinegar only. Acid does not kill listeria or parasites. |
| Balut | caution | Safe if fully cooked and served hot. The risk is undercooking and street-stall holding temperature. |
| Bagoong (shrimp paste) | caution | Fermented, very high in salt. Safe cooked into a dish; avoid raw spoonfuls. |
| Tuyo / daing (dried fish) | safe | Cooked through before eating. Very high sodium. |
| Isaw (grilled intestine) | caution | Only if hot, fully cooked and from a clean source. Street versions are often reheated repeatedly. |
| Fishball / kikiam / squidball | caution | Same reasoning — the sauce sitting out in the open is the bigger risk than the ball. |
| Taho | caution | Safe if the soy is fresh and kept hot. Room-temperature street taho is a spoilage risk. |
| Halo-halo | caution | Depends entirely on the ice and the milk. From a reputable shop, fine. |
| Kesong puti | caution | **Only if pasteurised.** Traditional carabao-milk versions often are not. Ask. |
| Longganisa | safe | Cooked through. High in fat and salt. |
| Tocino | safe | Cooked through. Very high in sugar. |
| Hotdog (Filipino-style) | safe | Safe when heated until steaming. Cold from the pack is a listeria risk. |
| Sisig | safe | Served sizzling and fully cooked. Often includes chicken liver — see vitamin A. |
| Ripe papaya | safe | Ripe papaya is fine and a good source of vitamin C and folate. |
| Green (unripe) papaya | caution | Contains latex/papain. Small amounts cooked in tinola are widely eaten; avoid large quantities raw. |
| Pineapple | safe | The bromelain-causes-miscarriage claim is a myth at any realistic quantity. |
| Ripe mango | safe | **Actively good.** Vitamin C, folate, fibre, and vitamin A as beta-carotene — the plant form, which is not the form behind the liver warning. Sweet, so mind the portion, not the fruit. |
| Green (unripe) mango | safe | Fine on its own. Sour, not dangerous — unlike green papaya, there is no latex issue. It is the bagoong beside it that carries the caution. |
| Dried mango | caution | Concentrated sugar, often with more added. A handful is a dessert, not a serving of fruit. |
| Mango shake / fresh mango juice | caution | The mango is not the problem. **The ice and the milk are** — fine made at home, a question from a stall. |
| Malunggay (moringa) | safe | Excellent source of iron, calcium and vitamin C. Commonly eaten throughout pregnancy. |
| Salabat (ginger tea) | safe | Genuinely helps nausea. Caffeine-free. |
| Milk tea | caution | Caffeine plus a large sugar load. Counts towards the 200mg daily caffeine limit. |
| Kapeng barako | caution | Notably strong. One cup can approach half the daily caffeine limit. |
| Sinigang | safe | Boiled, fully cooked. |
| Tinola | safe | Boiled. Green papaya content is small and cooked. |
| Adobo | safe | Cooked and acidic. |
| Kare-kare | safe | Fully cooked. Bagoong served on the side — see above. |
| Lechon | safe | Safe when hot and freshly carved; risk is in long room-temperature holding. |
| Dinuguan | caution | Pork blood stew. Safe fully cooked and hot; ensure it is not reheated repeatedly. |
| Chicharon | safe | Cooked. Very high in salt and fat. |
| Ube halaya | safe | Cooked. |
| Leche flan | caution | Safe when steamed through. Avoid versions with barely-set or raw egg. |
| Buko juice | safe | Excellent hydration. Drink fresh, not left standing. |
| Sago't gulaman | caution | Depends on water and ice quality. |
| Puto / kutsinta | safe | Steamed. |
| Pancit | safe | Cooked. |
| Lumpiang sariwa | caution | Fresh wrapper and raw vegetables — a washing question. Fine at home. |
| Street-vendor ice | avoid | Water source is unknown; a common cause of GI illness. |

### Fish and mercury

The rule: **avoid the large, long-lived predators; eat the small ones freely.**
Two to three servings a week of low-mercury fish is positively recommended, not
merely permitted — the omega-3s matter for brain development.

| Fish | Status | Reason |
| --- | --- | --- |
| Marlin | avoid | High mercury. |
| Swordfish | avoid | High mercury. |
| King mackerel | avoid | High mercury. |
| Large tanigue (Spanish mackerel) | avoid | High mercury in larger specimens. |
| Shark | avoid | High mercury. |
| Bigeye tuna | avoid | High mercury. |
| Tuna, canned light | caution | Limit to roughly 2 servings a week. |
| Tuna, albacore/yellowfin | caution | Higher mercury than light; limit to 1 serving a week. |
| Bangus (milkfish) | safe | Low mercury. A staple and a good one. |
| Tilapia | safe | Low mercury. |
| Galunggong (round scad) | safe | Low mercury. |
| Salmon | safe | Low mercury, high omega-3. Cooked, not raw. |
| Sardines (incl. canned) | safe | Low mercury, high calcium when bones are eaten. |
| Dilis (anchovies) | safe | Low mercury. |
| Tilapia / hito (catfish) | safe | Low mercury. |
| Shrimp / hipon | safe | Low mercury. Cook thoroughly. |
| Crab / alimango | safe | Cooked. |
| Squid / pusit | safe | Cooked. |
| Tahong (mussels) | caution | Safe fully cooked and from a clean source; discard any that stay shut. Check for red tide advisories. |
| Talaba (oysters), raw | avoid | Raw shellfish. |
| Oysters, cooked | safe | Cooked thoroughly. |
| Sashimi / sushi with raw fish | avoid | Raw fish. |
| Sushi with cooked fillings | safe | California roll, ebi, unagi, tamago. |
| Smoked salmon, refrigerated | caution | Listeria risk unless heated through or in a cooked dish. |

### Dairy and eggs

| Food | Status | Reason |
| --- | --- | --- |
| Pasteurised milk | safe | |
| Unpasteurised / raw milk | avoid | Listeria. |
| Carabao milk, unpasteurised | avoid | Listeria. |
| Hard cheese (cheddar, parmesan, edam) | safe | Safe even when unpasteurised; low moisture. |
| Soft cheese, pasteurised (mozzarella, cream cheese, cottage) | safe | |
| Soft mould-ripened cheese (brie, camembert) | caution | Avoid unless cooked until steaming. |
| Blue cheese (roquefort, gorgonzola) | caution | Same — cooked only. |
| Feta, pasteurised | safe | |
| Queso de bola | safe | Hard cheese. |
| Yoghurt, pasteurised | safe | Live cultures are fine. |
| Ice cream, commercial | safe | Made with pasteurised milk. |
| Soft-serve ice cream | caution | Machine hygiene is the variable. |
| Eggs, fully cooked | safe | |
| Eggs, runny or raw | caution | Salmonella risk. Lower where eggs are vaccinated, which is not standard in PH. |
| Homemade mayonnaise, raw-egg desserts, eggnog | avoid | Raw egg. |
| Commercial mayonnaise | safe | Made with pasteurised egg. |

### Meat

| Food | Status | Reason |
| --- | --- | --- |
| Beef / pork / chicken, well cooked | safe | |
| Rare or medium-rare steak | avoid | Toxoplasma. |
| Pork, undercooked | avoid | Toxoplasma and parasites. |
| Liver, chicken or pork | caution | **Limit strictly** — very high preformed vitamin A. Small amounts in sisig are fine; a liver dish as a main is not. |
| Liver pâté | avoid | Vitamin A plus listeria. |
| Deli meat / cold cuts | caution | Heat until steaming. |
| Tapa / tocino / longganisa | safe | Cooked through. |
| Cured ham (prosciutto, jamón) | caution | Cook it, or skip it. |
| Hotdogs, cold | caution | Heat until steaming. |
| Chicken, leftover | safe | Reheat once, until steaming. |

### Drinks

| Food | Status | Reason |
| --- | --- | --- |
| Alcohol — all forms | avoid | **No established safe amount.** Includes lambanog, beer, wine, and alcohol in cooking that has not been boiled off. |
| Brewed coffee | caution | Counts towards 200mg/day. |
| Espresso | caution | Counts towards 200mg/day. |
| Kapeng barako | caution | Strong; counts heavily. |
| Tea (black, green) | caution | Lower caffeine, still counts. |
| Herbal tea | caution | Ginger and rooibos are fine. Avoid unfamiliar herbal blends. |
| Salabat | safe | Caffeine-free. |
| Soft drinks with caffeine (Coke) | caution | Counts towards the limit. |
| Energy drinks | avoid | High caffeine plus unstudied stimulants. |
| Fresh juice, commercial pasteurised | safe | |
| Unpasteurised / street fresh juice | caution | Hygiene of water, ice and handling. |
| Buko juice, fresh | safe | |
| Tap water, Metro Manila | caution | Generally treated, but filtered or bottled is the common practice. |

### Other

| Food | Status | Reason |
| --- | --- | --- |
| Peanuts | safe | No reason to avoid unless Dani is allergic. |
| Bean sprouts, raw (togue) | caution | Cook them. |
| Unwashed fruit and vegetables | caution | Toxoplasma from soil. Wash well. |
| Pre-cut fruit left standing | caution | |
| Salad from a buffet | caution | Holding time and handling. |
| Rice, reheated | caution | Reheat once, hot; do not leave cooked rice at room temperature for hours. |
| Honey | safe | Safe for Dani. **Not for the baby until 12 months** — infant botulism. |
| Artificial sweeteners (aspartame, sucralose, stevia) | safe | Safe in normal amounts. |
| Papaya seeds | avoid | Concentrated papain. |
| Ampalaya (bitter gourd) | caution | Culinary amounts are fine; concentrated extracts and supplements are not. |
| Herbal supplements, unspecified | avoid | Unregulated and largely unstudied in pregnancy. Ask Dra. Villafria first. |
| Ginger | safe | Helps nausea. |
| Turmeric | safe | Culinary amounts. |
| Soy (tofu, taho, soy milk) | safe | Normal dietary amounts. |
| Nata de coco | safe | Commercially produced. |
| Macapuno | safe | |
| Bibingka / puto bumbong | safe | Cooked through. Salted egg on bibingka is cooked. |
| Salted egg (itlog na maalat) | safe | Cooked and cured. High sodium. |
| Century egg | caution | Cured, not cooked. Small amounts in a cooked dish only. |
| Atchara (pickled papaya) | safe | Pickled in vinegar, commercially or home-made with clean handling. |
| Ginataang dishes | safe | Coconut milk, cooked. |
| Laing | safe | Cooked taro leaves. Must be fully cooked — raw taro leaf is an irritant. |
| Pinakbet | safe | Cooked. Contains bagoong — see above. |
| Bulalo | safe | Long-boiled. |
| Goto / arroz caldo | safe | Boiled. A good sick-day food. |
| Champorado | safe | Cooked. Contains cocoa — minor caffeine. |
| Dark chocolate | caution | Contains caffeine; counts towards the limit in quantity. |
| Milk chocolate | safe | Caffeine is negligible. |
| Mangga't bagoong | caution | **The mango is fine; the bagoong is the question** — salt and hygiene. Cooked (ginisang) bagoong over a raw spoonful. |
| Sorbetes (dirty ice cream) | caution | Depends on the vendor's milk and storage. |
| Siomai / siopao | safe | Steamed through. Eat hot. |
| Instant noodles | safe | Cooked. Very high sodium, low nutrition. |
| Raw oysters with calamansi | avoid | Still raw. The calamansi does nothing to the bacteria. |

---

### The food checker, and what its numbers mean

The Food tab carries a checker: type any food, or photograph a label, and get
a reading. It gives **two** answers rather than one, and that is deliberate.

#### Why one score would mislead

A single "how good is this for pregnancy, out of ten" collapses two unrelated
questions:

| | Safe to eat? | Nutritious? |
| --- | --- | --- |
| Ice cream | Yes | Barely |
| Tuna | Yes, within a limit | Very |
| Kinilaw | **No** | Very |
| Boiled kangkong | Yes | Very |

A single number would score ice cream and kinilaw about the same, for opposite
reasons, and that is the one mistake a food checker must not make. So:

- **A safety verdict** — safe, caution or avoid. This is the one that matters,
  and it can override everything else.
- **A nutrition score, 1 to 10**, for how much good it does *in pregnancy*
  specifically — iron, folate, calcium, protein, DHA, choline push it up;
  sugar, refined starch and empty calories pull it down.

Kinilaw scores high on nutrition and is still **avoid**. Both facts are true and
you need both.

#### Where its answers come from

**The 131-item food guide is checked first.** Anything already on that list is
answered instantly from it, with no guessing, because those entries were
researched and sourced. The checker says when an answer came from there.

**Anything else is asked of Claude, which cannot browse the web.** That is the
honest limit of it. It answers from what it knows, which is good for ordinary
foods and well-known dishes and **cannot verify a particular product's current
ingredient list**. A reformulated recipe, a regional variant, a new product — it
will not know.

**So for packaged food, photograph the label.** That turns a guess into a
reading: the ingredients are right there, and the checker is looking at the
actual packet rather than recalling what that brand usually contains. It is the
difference between "pasteurised, probably" and reading the word on the carton.

Every answer marks itself **confident** or **unverified**, and an unverified
answer about a specific brand should be treated as a prompt to check the label
rather than as the answer.

#### What it is not

It is not a clinician, it has no access to Dani's notes, and **a food question
that actually matters belongs with Dra. Villafria.** Nothing it says overrides
the red flags screen or the food guide's own entries.

## 5. Caffeine

**Limit: 200mg a day.** ACOG advises that moderate caffeine intake below 200mg
daily has not been shown to cause miscarriage or preterm birth. Above it, the
evidence is less settled, which is why the line sits there.

Seeds the caffeine tracker presets. Values are typical; brewing strength varies
a great deal, so the app should present these as estimates.

| Source | Serving | Caffeine (mg) |
| --- | --- | --- |
| Brewed coffee | 240ml (8oz) | 95 |
| Instant coffee | 240ml | 60 |
| Espresso | 1 shot (30ml) | 63 |
| Kapeng barako | 240ml | 150 |
| 3-in-1 coffee sachet | 1 sachet | 50 |
| Americano | double shot | 126 |
| Latte / cappuccino | regular, 1 shot | 63 |
| Milk tea | 500ml, black tea base | 100 |
| Milk tea | 500ml, green tea base | 60 |
| Black tea | 240ml | 47 |
| Green tea | 240ml | 28 |
| Coke / Pepsi | 330ml can | 34 |
| Coke Zero | 330ml | 34 |
| Dark chocolate | 50g | 40 |
| Milk chocolate | 50g | 10 |
| Champorado | 1 bowl | 15 |
| Energy drink | 250ml | 80 |
| Decaf coffee | 240ml | 3 |

**Two barako cups put Dani at 300mg — over the limit before lunch.** Worth a
gentle nudge in the app, not an alarm.

*Source: [ACOG — moderate caffeine consumption during pregnancy](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2010/08/moderate-caffeine-consumption-during-pregnancy); caffeine values from USDA FoodData Central and manufacturer data. Verified 2026-09-18. Confidence: high for the 200mg limit, medium for individual serving values.*

---

## 6. Nutrients that matter

| Nutrient | Daily target | Why | Filipino sources |
| --- | --- | --- | --- |
| Folate / folic acid | 400–600mcg | Neural tube closure, in the first weeks — often before pregnancy is known | Malunggay, kangkong, fortified rice, supplement |
| Iron | 27mg | Blood volume rises ~45%; deficiency is very common in PH | Beef, liver (sparingly), malunggay, kangkong, fortified cereal |
| Calcium | 1000mg | Fetal skeleton; drawn from maternal bone if intake is low | Milk, kesong puti (pasteurised), sardines with bones, malunggay, tofu |
| DHA (omega-3) | 200–300mg | Brain and retinal development | Bangus, salmon, sardines, galunggong, supplement |
| Iodine | 220mcg | Fetal brain development; deficiency is the leading preventable cause of intellectual disability worldwide | Iodised salt, seafood, seaweed |
| Vitamin D | 600 IU | Calcium absorption; deficiency common despite the sunshine, because of sun avoidance | Fortified milk, eggs, fish, sunlight |
| Choline | 450mg | Brain development. Under-discussed and commonly under-consumed | Eggs — two eggs give roughly half the target |
| Protein | ~71g | Tissue growth | Fish, chicken, eggs, tofu, monggo |

**The iron and calamansi pairing is real.** Vitamin C substantially increases
absorption of non-haem (plant) iron. Calamansi over kangkong is not folklore —
it is useful. Conversely, coffee and tea with a meal reduce iron absorption, so
space them out.

*Sources: ACOG nutrition in pregnancy; Philippine Dietary Reference Intakes (FNRI-DOST). Verified 2026-09-18. Confidence: high.*

### Do you need a separate iron tablet?

**On today's evidence: no — and check the prenatal's label before adding
anything.**

**Your own numbers say you are not short.** The CBC of 18 September:

| | Result | What it means |
| --- | --- | --- |
| Haemoglobin | **13.5** g/dL | Comfortably normal; anaemia starts below 11.0 |
| MCV | 88 fL | Mid-range. Iron deficiency makes cells **small** |
| MCH | 29 pg | Mid-range. Iron deficiency makes them **pale** |
| RDW | 12.3 % | Normal — **and this is the one that moves first** |

RDW rises before haemoglobin falls, often before anything else shifts. Yours
has not moved. That is a genuinely reassuring picture, not a hedge.

**Correction, 26 October.** An earlier version of this section assumed the
prenatal vitamin was being taken and therefore that iron was already covered.
It is not: **Dani has been taking folic acid alone.** That changes the answer
below, and the section that follows sets out what folic acid does and does not
cover.

**So there is currently no supplemental iron at all.** The normal CBC above was
drawn on 18 September, during that same folic-acid-only period — which is
genuinely reassuring, because it means those numbers reflect her actual diet
rather than a tablet propping them up.

**But the demand curve is about to turn.** Iron requirement climbs steeply from
the second trimester and peaks in the third. A normal haemoglobin at 5 weeks on
no supplement says little about where stores will be at 28. This is the stage
where it starts mattering.

**Two things could still be iron.** The 2 October notes list two items whose
names could not be matched to any medicine, and several common Philippine
hematinics would fit. **Photograph the boxes.**

**The guidance genuinely disagrees, so here is both sides.** The US Preventive
Services Task Force reviewed this in 2024 and concluded the evidence is
**insufficient** to recommend routine iron supplementation for pregnant people
without anaemia — an open verdict rather than a no. The WHO recommends daily
iron through pregnancy as a matter of course. Supplementation does reliably
improve ferritin and haemoglobin on paper; what is unproven is whether that
changes outcomes in someone who was not short to begin with.

**What settles it for you is ferritin, which still has not been done — and it
matters more now than when nothing was riding on it.** The haemoglobin says the
tank has not run dry. Ferritin says how much is left. With no iron coming in
from a supplement and demand rising, that is the number that decides whether to
start one.

**Extra iron is not free.** It constipates and it can worsen nausea — two things
pregnancy supplies plenty of already. There is no prize for more.

**This is now live, not hypothetical.** Levothyroxine (TFOUR) 50mcg was started
on **31 October**, and **iron blocks its absorption** — including the iron inside
the prenatal vitamin, and the calcium too. **Keep the two four hours apart.**
The tidiest arrangement, now that both are in play, is **levothyroxine at night
and the prenatal in the morning** — see the levothyroxine section below. Worth
setting up correctly from day one rather than discovering it at a blood test.

*Sources: [USPSTF 2024 recommendation on iron deficiency in pregnancy](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/iron-deficiency-anemia-in-pregnant-women-screening-and-supplementation); [Perinatology.com — thyroid medication in pregnancy](https://www.perinatology.com/Reference/OBRx/Thyroid.htm). Verified 2026-10-26. Confidence: high.*

### Folic acid alone: what it covers, and what it does not

**Taking folic acid and nothing else got the most important thing right, and got
it right at the only time it counted.** The neural tube closes around week 6.
Folate is the one supplement in pregnancy with a hard deadline, and it was being
taken before that deadline. Nothing else on this page is in the same category of
urgency, and it would be wrong to read what follows as having got something
wrong.

**What a folic acid tablet contains is folic acid.** Not iron, not iodine, not
vitamin D, not B12. A prenatal vitamin was prescribed on 2 October and is not
being taken, so those are currently uncovered. Three of them matter here
specifically:

| | Why it matters for Dani | Status |
| --- | --- | --- |
| **Iron** | Demand climbs steeply from the second trimester, which starts in about three weeks | None. Ferritin still not drawn |
| **Vitamin D** | Hers measured **29.6**, just under the lab's own sufficiency line of 30 | None. Nothing has been correcting it |
| **Iodine** | Requirement rises to 220mcg in pregnancy, and the thyroid is already the open question | None from a supplement |

**On iodine, do not simply start taking it.** It is genuinely important — it is
raw material for thyroid hormone, and the baby has no thyroid of its own until
about week 12. But **too much iodine can also suppress a thyroid**, and with
levothyroxine now started, this is a question for Dr. Ang-Golangco
rather than a gap to fill unilaterally. The Philippines has mandatory salt
iodisation, so ordinary iodised salt at home may already be covering it. **Ask
him; do not guess.**

**The simplest fix for the rest is the tablet already prescribed.** One prenatal
covers iron, vitamin D, iodine and B12 together. The reason it was being
switched on 2 October was that the old one was hard to swallow — which is a
solvable problem, and worth solving rather than quietly dropping.

**Do not stop the folic acid.** Dra. Villafria said continue for six more weeks
from 2 October, which runs to about mid-November. A prenatal usually contains
folate too, so check the label before doubling up — though folate is safe at
well above these amounts, so an overlap is not a worry.

*Verified 2026-10-26. Confidence: high on what folic acid does not contain; the iodine caution is general guidance and the specific answer is Dr. Ang-Golangco's.*

### Choline, and what to do when eggs are unbearable

**Going off eggs in the first trimester is extremely common and will almost
certainly pass** — usually by 14 to 16 weeks. You are 10 weeks. Do not force
them; forcing an aversion tends to make it stick.

**But this is the one gap worth covering deliberately**, because unlike every
other nutrient on the table above, **the prenatal vitamin will not do it for
you.** A review of 188 prenatal products found only 40% contained any choline at
all, at a median of **25mg** — against a daily target of **450mg**. The US
National Institutes of Health is blunt about it: supplements "do not add
substantially" to choline intake in pregnancy.

So with eggs out and the prenatal not helping, choline has to come from other
food. The good news is that it is in plenty of things you already eat:

| Food | Choline, roughly | Note |
| --- | --- | --- |
| Beef, a serving | **117mg** | |
| Pork, a serving | **83mg** | Which is convenient, here |
| Salmon or bangus | **77mg** | Also the DHA source |
| Chicken breast | **65mg** | |
| Soy — tofu, taho, soy milk | **53mg** | A cup of cooked soybeans is far higher |
| Shiitake mushrooms | 58mg | |
| Broccoli | 51mg | |
| Monggo and other beans | 45mg | |
| Quinoa | 43mg | |
| Beef liver | 356mg | **But keep liver occasional** — it is very high in vitamin A |

**In practice: chicken or pork at one meal, fish at another, and tofu or monggo
somewhere, and you are at or near the target without an egg in sight.** That is
closer to how most people here eat anyway than a two-egg breakfast is.

**Eggs are not irreplaceable for anything else either.** The protein, B12 and
selenium they carry are all easy to get elsewhere. Choline is the only one where
dropping them leaves a hole.

**If the aversion persists past the first trimester**, mention it — a choline
supplement exists and is an option, but it is a conversation with Dra. Villafria
rather than something to add alone.

*Sources: [NIH Office of Dietary Supplements — supplements in pregnancy](https://ods.od.nih.gov/factsheets/Pregnancy-HealthProfessional/) for the target and the prenatal shortfall. Per-serving food figures are from secondary compilations and serving sizes vary between them — treat them as the right order of magnitude rather than exact. Verified 2026-10-26. Confidence: high on the gap, medium on the individual numbers.*

### Knowing where your iron actually stands

Two different tests, and they answer two different questions.

**Haemoglobin** is the oxygen-carrying part of blood. It tells you whether you
are *already* anaemic. Because blood volume rises about 45% in pregnancy while
red cells rise less, haemoglobin naturally falls — so pregnancy uses its own
cut-offs, not the ones on a general lab sheet:

| When | Anaemic below |
| --- | --- |
| First trimester | 11.0 g/dL |
| Second trimester | 10.5 g/dL |
| Third trimester | 11.0 g/dL |

**Ferritin** is the storage tank. It tells you whether you are *running out*,
which happens well before haemoglobin drops. A ferritin of **30 ng/mL or below**
is taken as iron deficiency in pregnancy. Below 15 is not the right line — that
threshold misses too many people.

**This is why haemoglobin alone is not enough.** In one first-trimester study, a
haemoglobin under 11 picked up only about **30%** of the people whose ferritin
showed they were iron deficient. Seven in ten looked fine on the CBC and were
not. A standard prenatal panel in the Philippines usually includes the CBC and
usually does not include ferritin — so if you want the real answer, it has to be
asked for by name.

**Why it is worth asking for early.** Iron demand rises steeply from the second
trimester and peaks in the third. Topping up a low tank at 10 weeks is a
month of tablets; discovering an empty one at 32 weeks is a harder problem, and
it is linked to fatigue, restless legs, and more blood loss mattering more at
delivery. Iron deficiency is common in Philippine pregnancies.

**If it does come back low,** the fix is ordinary: an oral iron tablet, and the
current evidence favours taking it **every other day** rather than daily —
absorption is better and the stomach upset is less. Take it with calamansi or
another vitamin C source, and keep it away from coffee, tea, milk and calcium
tablets by a couple of hours. Do not start iron on your own beyond what is in
the prenatal vitamin; too much is not benign, and the dose depends on the number.

*Sources: [ACOG — screening characteristics of hemoglobin and MCV for detection of iron deficiency in pregnancy](https://opqic.org/acog-screening-characteristics-of-hemoglobin-and-mean-corpuscular-volume-for-detection-of-iron-deficiency-in-pregnancy/); [ASH draft recommendations for the diagnosis of iron deficiency](https://www.hematology.org/-/media/hematology/files/education/clinicians/guidelines-quality/ida-dx-public-comment.pdf); [FIGO good practice recommendations on anemia in pregnancy](https://obgyn.onlinelibrary.wiley.com/doi/full/10.1002/ijgo.70529). Verified 2026-09-19. Confidence: high for the thresholds, medium for the alternate-day dosing.*

### Calories by trimester

| Trimester | Additional daily kcal |
| --- | --- |
| First | +0 |
| Second | +340 |
| Third | +450 |

**"Eating for two" is roughly a sandwich, not a second dinner.** Equally,
pregnancy is not a time to diet — restricting intake to limit weight gain is
not recommended at any stage, and any concern about weight belongs in a
conversation with Dra. Villafria rather than in a calorie deficit.

*Source: Institute of Medicine (2009); ACOG. Verified 2026-09-18. Confidence: high.*

### Weight gain bands (IOM 2009, singleton)

| Pre-pregnancy BMI | Total gain | Weekly gain, T2–T3 |
| --- | --- | --- |
| Under 18.5 | 12.5–18 kg | 0.44–0.58 kg |
| 18.5–24.9 | 11.5–16 kg | 0.35–0.50 kg |
| 25–29.9 | 7–11.5 kg | 0.23–0.33 kg |
| 30 and above | 5–9 kg | 0.17–0.27 kg |

First trimester gain of 0.5–2kg applies to all bands. **Display these as a
shaded range, never as a pass/fail line, and never in red.**

*Source: Institute of Medicine / National Research Council, "Weight Gain During Pregnancy: Reexamining the Guidelines" (2009). Verified 2026-09-18. Confidence: high.*

### Nausea — what actually helps

Ordered roughly by how well it works:

1. Eat before getting out of bed — dry crackers, plain bread.
2. Small and frequent beats large and spaced.
3. Ginger: salabat, ginger chews, fresh ginger in food.
4. Cold food often smells less than hot food, and smell is usually the trigger.
5. Vitamin B6 (pyridoxine) — evidence-backed. **Ask Dra. Villafria for the dose.**
6. Hydrate between meals rather than during.
7. Keep a window open; Manila humidity in a closed room makes it worse.

**When it stops being ordinary:** unable to keep fluids down for 24 hours,
weight loss, dark urine, dizziness on standing. That is hyperemesis territory
and needs a call, not endurance.

---

### Where iron and calcium actually stand

**Asked 3 December. Two different answers: one is better than it looked, the
other cannot be answered by a blood test at all.**

#### Iron — the September picture was genuinely reassuring

**Not just the haemoglobin.** The full blood count carried four iron-relevant
numbers and all four were normal:

| | Result | Range | |
| --- | --- | --- | --- |
| Haemoglobin | **13.5** g/dL | 12.3–16.0 | Not anaemic |
| MCV — average red cell size | **88** fL | 80–96 | Mid-range. Small cells point to low iron; these are not small |
| MCH — haemoglobin per cell | **29** pg | 27.5–33.2 | Normal |
| **RDW — variation in cell size** | **12.3** % | 11.6–14.6 | **Bottom half of the range** |

**RDW is the one worth knowing about.** When iron runs short, the body starts
making smaller cells alongside the older normal ones, so the *variation* in
size rises — and it rises **before** haemoglobin falls. It is the earliest of
these numbers to move. Hers sat in the lower half of normal, which is the
opposite of an early warning.

**On the MCHC of 32.8, flagged `watch`.** It is marginally below range, it is
**calculated rather than measured**, and an isolated low MCHC alongside a normal
MCV, MCH and RDW does not describe iron deficiency. It is noise.

**So why is ferritin still on the list?** Because every number above was drawn at
**4w6d — before any of the demand arrived.** Blood volume expands through the
second trimester and the baby takes iron whatever is left. A good picture in
September describes September. **Haemoglobin tells you whether the tank has run
dry; ferritin tells you how much is left in it**, and only one of those has been
measured.

**And nothing is going in.** The prenatal was prescribed on 2 October and is not
being taken, so there is no supplemental iron at all.

#### Calcium — never measured, and measuring it would not help

**There is no calcium result because none was ordered. The more useful point is
that ordering one would not answer the question.**

**The body holds blood calcium inside a very narrow band, and takes it from bone
to do so.** A normal serum calcium is therefore entirely compatible with months
of inadequate intake — it means the regulation is working, not that the diet is.
The Institute of Medicine puts it flatly: **there is no biochemical assay that
reflects calcium nutritional status.**

**The nearest related number she does have is vitamin D at 29.6**, just under the
usual 30 cutoff — and vitamin D is what drives calcium absorption in the first
place.

**The requirement is 1,000mg a day, and — genuinely counterintuitive — it does
not go up in pregnancy.** Not because the baby needs little; he takes about 30g
over the pregnancy, most of it in the third trimester. It is because the
absorption machinery roughly **doubles** instead, driven by a doubling of active
vitamin D. Intake stays the same; efficiency rises to meet the bill.

**One thing worth raising with Dra. Villafria.** WHO recommends calcium
supplementation of 1.5–2g a day **in populations whose dietary calcium is low**,
to reduce the risk of pre-eclampsia — a higher figure than the 1,000mg US
recommendation, aimed at a different problem. Dairy intake in the Philippines is
typically low. **Whether that applies to one person depends on what she actually
eats**, which no test will tell her and a conversation will.

**If calcium is started, keep it four hours from the levothyroxine.** Calcium is
one of the two things that block its absorption.

*Sources: [IOM Dietary Reference Intakes for Calcium and Vitamin D](https://www.ncbi.nlm.nih.gov/books/NBK56060/); [WHO calcium supplementation in pregnancy, via NCBI](https://pmc.ncbi.nlm.nih.gov/articles/PMC5561751); CBC values from Lab 26596449, 18 September 2026. Verified 2026-12-03. Confidence: high on the blood count and what it does and does not cover, and on there being no blood test for calcium status; the WHO point is a population-level recommendation being raised as a question, not advice to start a supplement.*

### Levothyroxine — how to take it, and when it gets reviewed

**Started 31 October: TFOUR 50mcg, one tablet daily.** The full reasoning,
including why treating on a seven-week-old blood test was the right call, is in
the 31 October check-up entry. This is the practical half.

#### The three rules that decide whether it works

**1. Empty stomach.** Food substantially reduces how much is absorbed. Either
**1 hour before breakfast**, as prescribed, or **3–4 hours after the last food
at night**. (The trial below only required 60 minutes after the last meal and
still showed equivalence — 3–4 hours is the more conservative advice, and it
costs nothing.)

**2. Four hours clear of iron, calcium and antacids.** The prenatal vitamin has
the first two. So does milk, and so do calcium-set tofu and fortified drinks.
This is the rule most often broken, and it is broken silently — nothing feels
different, the blood test is just worse.

**3. Same time every day.** The dose is adjusted against a TSH measured under
whatever routine is being kept. Move the time around and the number stops
meaning anything.

**Coffee counts as food here.** Within an hour of the tablet it measurably cuts
absorption — an awkward interaction with a tablet designed to be taken first
thing.

#### Morning or night?

**Either. They come out equivalent.** A [2022 randomized crossover
trial](https://www.frontiersin.org/articles/10.3389/fmed.2022.828762/full) found
no significant difference in TSH between 60 minutes before breakfast and bedtime
at least 60 minutes after eating, and the meta-analysis it cites agrees. The
older claim that **bedtime is better** has not held up — it is as good, not
superior.

**Two arguments for night in this particular pregnancy:**

- **Nausea.** A tablet taken at 7am and brought back up at 7.20 is simply lost,
  with no way to know how much got in.
- **It separates the prenatal instead of colliding with it.** Levothyroxine at
  night, prenatal in the morning, four hours clear in both directions — against
  two tablets in the same morning fighting over the same absorption.

**If switching: switch once, then keep it, and tell Dr. Ang-Golangco** so the
next TSH is read against the right routine.

#### When it gets reviewed

**Every four weeks until midgestation, then at least once around 30 weeks.**
That is [ATA 2017](https://eguideline.guidelinecentral.com/i/1545288/22), rated
a strong recommendation on high-quality evidence — though read from a guideline
reproduction rather than the primary journal text, which was not reachable from
here. **The first repeat is due around 29 November, which falls at 15w1d.**

**That timing matters.** hCG suppresses TSH, bottoming out around **weeks
8–14**; a test taken inside that window reads lower than the underlying picture.
29 November sits just past it, so the number will mean what it says.

The target on treatment is a TSH in range and **below 2.5** — but that one is a
**conditional recommendation on low-quality evidence**, unlike the four-weekly
interval. An aim, not a cliff edge.

| Draw | Gestation | Why |
| --- | --- | --- |
| **29 Nov 2026** | **15w1d** | Four weeks in. Just past the hCG dip. |
| **27 Dec 2026** | 19w1d | Still before midgestation. **Holiday week — book it early.** |
| ~13 Mar 2027 | 30w0d | The one ATA asks for in the third trimester. |

**Midgestation falls on 2 January**, so the four-weekly run is really just those
first two. **Any dose change restarts the four-week clock**, so expect more
draws than the table shows if the dose moves.

**Ask for TSH and free T4 together** — and TPO antibodies too, if they were not
drawn on 31 October. One needle. **Free T4 matters** because if TSH comes back
suppressed, free T4 is what says whether that is genuine over-replacement.

**Do not take the tablet before the blood draw.** Levothyroxine causes a
several-hour peak in free T4, which distorts that result. On night dosing a
morning draw is automatically 10–12 hours clear, which is one more small point
in its favour.

#### What the result will actually mean

| TSH comes back | What it means | What follows |
| --- | --- | --- |
| **Above 4.0** | Under-treated | Dose goes **up** |
| **2.5 – 4.0** | Short of target | Dose probably goes **up** |
| **0.1 – 2.5** | On target | **Continue**, repeat in four weeks |
| **Below 0.1** | Over-replaced | Dose comes **down** — free T4 helps decide by how much |

*Bands are the general targets, not a prescription. The lab's own
pregnancy-specific ranges and Dr. Ang-Golangco's reading come first.*

#### What would actually end the tablet — and no blood test does it

**There is no TSH result that means "stop", and this is the part worth
understanding properly.**

**Once the tablet is being taken, the TSH measures the dose, not the thyroid.**
A beautiful 1.4 does not mean the thyroid recovered; it means 50mcg is the right
amount of help. **The question "did I ever need this?" cannot be answered by a
blood test taken while on it** — only by stopping and retesting, which is not
something anyone does mid-pregnancy.

**A low result means the dose comes down, not off.**

**The real decision point is after delivery.** Levothyroxine started during a
pregnancy is usually stopped postpartum, with **TSH and free T4 rechecked at
about six weeks.** That test is taken off the tablet, so it finally shows what
the thyroid does unaided. Roughly a quarter to a third of women need to restart.

**TPO antibodies decide which way that goes**, which is why the test matters
more than any single TSH:

- **TPO positive** — autoimmune. It does not recover. Expect to continue.
- **TPO negative** — likely pregnancy strain. Expect to stop and recheck.

**The one thing that could end it sooner** is Dr. Ang-Golangco deciding, on the
antibody result and the whole picture, that it was not needed. That is a
clinician's judgement, not a number crossing a line, and it would be unusual
mid-pregnancy. **It is not a decision to take alone.**

**The dose will probably need to go up, not down.** Pregnancy raises
thyroxine-binding globulin, the placenta breaks T4 down, and iodine demand
rises; women on levothyroxine before pregnancy typically need **25–50% more** as
it proceeds. A rising dose is the expected path, not a sign of anything going
wrong.

**And it usually stops after the birth.** Levothyroxine started during a
pregnancy is generally discontinued postpartum, with TSH and free T4 rechecked
at about six weeks — unless it was being taken before conception, which it was
not here. Not guaranteed: in one cohort, **11 of 39 women who stopped
redeveloped subclinical hypothyroidism and restarted.** But this is more likely
a tablet for a pregnancy than a tablet for life, and **TPO antibodies are the
test that says which.**

**Nothing about this is decided by how you feel.** Over-replacement shows as
palpitations, tremor, feeling hot, poor sleep — all worth reporting, none of
them the basis for changing a dose. **Do not stop or adjust it independently:**
stopping it, if it was needed, forfeits exactly the window the treatment exists
for.

*Sources: [ATA 2017 guideline recommendations](https://eguideline.guidelinecentral.com/i/1545288/22) (a guideline reproduction, not the primary journal text); [Frontiers in Medicine 2022 crossover trial on bedtime dosing](https://www.frontiersin.org/articles/10.3389/fmed.2022.828762/full); [CMAJ review of subclinical hypothyroidism in pregnancy](https://dx.doi.org/10.1503/cmaj.161388) for postpartum discontinuation. Verified 2026-11-08. Confidence: high on the absorption rules, the monitoring interval and the bedtime equivalence; moderate on the below-2.5 target, which the guideline rates conditional.*

## 7. Movement and stretching

> **Get clearance from Dra. Villafria before starting any routine.** This
> applies to every routine below and should appear as a persistent banner on
> the Move screen, not a one-time dismissal.

The general guidance is 150 minutes of moderate activity a week in an
uncomplicated pregnancy, and that staying active is beneficial rather than
risky. Walking is ideal in Manila — indoors, in a mall, when it is too hot.

**The talk test:** if Dani can hold a conversation, the intensity is right. If
she cannot finish a sentence, ease off. This replaces heart-rate targets, which
are unreliable in pregnancy.

### Twenty workouts to follow

**The routines above need no internet and no equipment.** These are for when you
want someone counting you through it.

> **Read this before clicking.** These were gathered from search on
> **29 November 2026**. **The app's build environment blocks every one of these
> sites, so none could be opened and checked from here** — the descriptions come
> from search listings, not from reading the pages. Expect some to have moved,
> and expect some to want payment. **Where a link disappoints, the written
> routines above are the fallback that always works.**

#### Structured plans, free, one per trimester

| Workout | Stage | |
| --- | --- | --- |
| [Darebee Prenatal 1](https://darebee.com/plans/prenatal-first-trimester.html) | Weeks 1–12 | 3 active days a week, 4 rest |
| [Darebee Prenatal 2](https://darebee.com/plans/prenatal-second-trimester.html) | **Weeks 13–26 — yours now** | Low-impact cardio, stretching, full body, yoga. 4 active days |
| [Darebee Prenatal 3](https://darebee.com/plans/prenatal-third-trimester.html) | Weeks 27–40 | Gentle movement and mobility. 3 active days |
| [Darebee prenatal collection](https://darebee.com/collections/prenatal-workouts.html) | All | Sorted by focus, mobility, breathwork, low-impact cardio |

#### Yoga

| Workout | Stage | |
| --- | --- | --- |
| [Yoga with Adriene — Prenatal](https://do.yogawithadriene.com/prenatal-yoga) | All three | Six videos, one practice per trimester. **Paid** |
| [Ekhart — pregnancy yoga programme](https://www.ekhartyoga.com/programs/129/pregnancy-yoga-program) | All three | Full programme. Subscription |
| [Ekhart — first trimester playlist](https://ekhartyoga.com/playlists/44172/pregnancy-yoga-first-trimester) | 1st | Playlist, sorted by trimester |
| [YogaWorks prenatal](https://app.yogaworks.com/prenatal) | All three | 30-min 1st, 45-min 2nd, 30-min 3rd. Listed as free |
| [Happiest Baby — free prenatal yoga roundup](https://www.happiestbaby.com/blogs/pregnancy/prenatal-yoga-videos) | All three | Collects free videos by trimester, plus sleep and back pain |

#### Strength and low-impact cardio

| Workout | Stage | |
| --- | --- | --- |
| [NourishMoveLove — 10 best prenatal workouts](https://www.nourishmovelove.com/10-best-prenatal-pregnancy-workouts/) | All three | The most-cited free set |
| [NourishMoveLove — low-impact cardio](https://www.nourishmovelove.com/bodyweight-workout-low-impact-cardio/) | All three | 15 min, bodyweight, no jumping |
| [Happiest Baby — pregnancy workouts](https://www.happiestbaby.com/blogs/pregnancy/pregnancy-workouts) | All three | Includes a short Bollywood-style dance routine |
| [PureWow — 30-minute any-trimester workout](https://www.purewow.com/wellness/pregnancy-workouts) | All three | One session, no equipment |

#### Modifications, Pilates, and what to change as you grow

| Workout | Stage | |
| --- | --- | --- |
| [Fitness Blender — modifications by trimester](https://fitnessblender.com/wellness-videos/pregnancy-exercise-modifications-by-trimester-workout-safely-and-effectively-while-pregnant) | All three | How to adapt a normal workout rather than replace it |
| [Nuffield Health — Back and Bumps](https://www.nuffieldhealth.com/fitback-and-bumps) | All three | Guided, clinician-built |
| [Marie Claire — pregnancy Pilates roundup](https://www.marieclaire.co.uk/life/health-fitness/best-pregnancy-pilates-youtube-workouts) | All three | Free Pilates, sorted by trimester |
| [The Every Mom — best pregnancy workouts](https://theeverymom.com/best-pregnancy-workouts-on-youtube/) | All three | Roundup of free video channels |
| [Hinge Health — second trimester movement](https://www.hingehealth.com/gb/en/resources/articles/second-trimester-exercise/) | **2nd — yours** | What changes now, and why |

#### The boring ones that matter most

| Workout | Stage | |
| --- | --- | --- |
| [NHS — exercise in pregnancy](https://www.nhs.uk/conditions/pregnancy-and-baby/pregnancy-exercise/) | All three | The baseline guidance. Free, no sign-up |
| [Tommy's — pelvic floor exercises](https://www.tommys.org/pregnancy-information/im-pregnant/exercise-pregnancy/pelvic-floor-exercises) | **All three, daily** | **The single highest-value exercise in pregnancy**, and the one most skipped. A caesarean does not spare the pelvic floor |
| [NourishMoveLove — second trimester plan](https://www.nourishmovelove.com/web-stories/second-trimester-workout-plan/) | **2nd — yours** | A week's structure rather than one session |

**If you only do one thing from this page, do the pelvic floor exercises.** Ten
slow holds and ten quick squeezes, three to five times a day. They take two
minutes, they need no kit, and they are the ones with the clearest payoff.

### What to avoid, by trimester

| Trimester | Avoid |
| --- | --- |
| First | Overheating. Hot yoga, saunas. Contact sports. New high-intensity training. |
| Second | **Lying flat on the back for extended periods from ~16 weeks** — the uterus compresses the vena cava. Deep twists. Anything with a fall risk. |
| Third | Deep backbends, deep squats if pelvic pressure is high, inversions, anything requiring sudden balance. |

Stop immediately and call for: vaginal bleeding, regular painful contractions,
fluid leaking, dizziness, chest pain, calf pain or swelling, or headache.

### Morning routine — first trimester (8 minutes)

| Move | Hold | Cue |
| --- | --- | --- |
| Seated neck rolls | 30s each way | Slow. Let the weight of the head do the work. |
| Shoulder rolls | 30s | Backwards, opening the chest. |
| Seated side stretch | 30s each side | Reach up and over; keep both sitting bones down. |
| Cat–cow | 60s | On hands and knees. Move with the breath, no forcing. |
| Child's pose, knees wide | 60s | Knees wide enough that the belly has room. |
| Ankle circles | 30s each | Circulation; do these in bed if easier. |
| Standing calf stretch | 30s each | Against a wall. |

### Night routine — first trimester (6 minutes)

| Move | Hold | Cue |
| --- | --- | --- |
| Legs up the wall | 3 min | Reduces evening swelling. Skip if it feels breathless. |
| Seated forward fold, legs wide | 45s | Only as far as comfortable. |
| Supine bound angle *(T1 only)* | 60s | Soles together. **Drop this from 16 weeks** — use side-lying instead. |
| Deep breathing | 2 min | Four in, six out. |

### Morning routine — second trimester (10 minutes)

| Move | Hold | Cue |
| --- | --- | --- |
| Cat–cow | 60s | |
| Bird dog | 30s each side | Opposite arm and leg. Keep the hips level. |
| Hip flexor lunge stretch | 45s each | Back knee down, gentle. |
| Wall squat | 30s | Back against the wall, thighs above parallel. |
| Thoracic rotation, seated | 30s each | **Rotate from the upper back only — no deep twisting through the belly.** |
| Standing calf and hamstring | 30s each | |
| Pelvic tilts | 60s | Standing or on hands and knees. |

### Night routine — second trimester (8 minutes)

| Move | Hold | Cue |
| --- | --- | --- |
| Legs up the wall | 3 min | |
| Side-lying quad stretch | 30s each | Left side preferred. |
| Child's pose, knees wide | 60s | |
| Figure-four stretch, seated | 45s each | For the glutes and lower back. |
| Breathing, left side-lying | 2 min | Pillow between the knees. |

### Morning routine — third trimester (8 minutes)

Shorter holds, wider base, more support. Everything can be done holding a chair.

| Move | Hold | Cue |
| --- | --- | --- |
| Supported cat–cow | 60s | Hands on a chair or the wall if the floor is awkward. |
| Birth ball hip circles | 90s | Sitting on the ball, slow circles. |
| Supported squat | 20s × 3 | Hold a chair. Only as deep as comfortable. |
| Wide-leg standing side stretch | 30s each | |
| Pelvic floor: slow lifts | 10 reps | Lift and hold 5s, full release between. The release matters as much as the lift. |
| Calf stretch | 30s each | Cramp prevention. |

### Night routine — third trimester (7 minutes)

| Move | Hold | Cue |
| --- | --- | --- |
| Legs up the wall, or on a chair | 3 min | Stop if breathless. |
| Side-lying with pillow support | 2 min | Left side, pillow between knees and under the bump. |
| Seated figure-four | 30s each | |
| Breathing for labour | 2 min | Four in, eight out. This is the pattern for early labour. |

### The November walk

Dani is walking a marathon event in November 2026. Across that month she moves
from **week 11 to week 16**, so the exact event date matters — early November is
still the first trimester, late November is comfortably the second.

> **Ask Dra. Villafria first, specifically about the subchorionic hemorrhage**
> found on 18 September. The evidence does not support routine activity
> restriction for a small SCH, but this is her call to make, not the app's.

**Heat and hydration checklist:**
- Start before 6am. Manila heat by 9am is the real risk, not the distance.
- 500ml of water in the two hours before; 150–250ml every 20 minutes during.
- Electrolytes if walking beyond 60 minutes.
- Light, loose, pale clothing. A cap.
- A planned bail-out point at every kilometre. No prize is worth pushing through.
- **Stop for:** dizziness, headache, no sweating despite the heat, cramping, contractions, any bleeding.
- Walk with someone. Nico is the obvious candidate.
- The talk test applies throughout.

*Sources: [ACOG — Physical Activity and Exercise During Pregnancy and the Postpartum Period](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period). Verified 2026-09-18. Confidence: high for the guidance; the specific routines are a reasonable construction from it, not a published protocol.*

---

## 8. Travel

Weeks below are on the dating in section 1 (EDD 22 May 2027, from the
18 September scan).

| Trip | Dates | Week at start | Risk | Zika |
| --- | --- | --- | --- | --- |
| ~~Vietnam~~ | ~~early Oct 2026~~ | ~~7w3d~~ | **cancelled** | — |
| **Japan** | **12–16 Dec 2026** | **17w0d – 17w4d** | low | no |
| **Bacolod** | **March 2027** | **28w2d – 32w4d** | low — but needs a fit-to-fly note | no |
| India | Jan 2027 | ~22w2d | high | yes — present |
| Mexico | Mar 2027 | ~30w5d | **avoid** | yes — present |

**India and Mexico are still listed from the original plan and have not been
confirmed either way.** Mexico now also collides with Bacolod in March. If
either is off, say so and the rows go.

### The rule that applies to every trip

**If Nico travels to a Zika-risk area, the couple use condoms or abstain for
the rest of the pregnancy** — regardless of whether he has symptoms, and
regardless of whether Dani travelled with him. Zika persists in semen longer
than in blood, and sexual transmission to a pregnant partner is the specific
risk being managed.

This is not a precaution that scales with how well he feels. It applies for the
full remaining duration.

*Source: [CDC — Preventing Zika](https://www.cdc.gov/zika/prevention/index.html), [CDC — Recommendations for travelers](https://www.cdc.gov/zika/travel/index.html). Verified 2026-09-18. Confidence: high.*

### Japan — 12–16 December 2026, **17w0d – 17w4d**

**Confirmed dates, and the best-timed trip of the pregnancy.** Second trimester,
past the nausea, months before any airline will ask a question, and a country
with excellent medical care everywhere.

**The timing is almost suspiciously tidy.** You land back on **16 December**,
which is the first day of **Simbang Gabi**, and the **anomaly scan window opens
on 19 December** — three days after you return. Book that scan *before* you go,
while there is still choice of slot.

**The food is the real consideration, more than the cold.** Japan is built on
exactly the things on the avoid list:

- **Sushi and sashimi — no.** This is the hard one and it is unavoidable there.
  Cooked Japanese food is superb and enormous: ramen, katsu, yakitori, tempura,
  sukiyaki, udon, gyoza, okonomiyaki, unagi.
- **Raw egg is everywhere and is easy to miss.** The egg on sukiyaki, *tamago
  kake gohan*, the soft yolk on ramen, carbonara-style udon. Japanese eggs are
  produced to a high standard and are far safer than most — but the guidance
  does not change for pregnancy. Ask for it cooked through.
- **Unpasteurised and soft cheeses** in the European-style bakeries.
- **Matcha counts toward the caffeine limit** and is easy to lose track of. A
  strong matcha latte can be 70mg or more; the ceiling is still 200mg a day.
- **Konbini food is genuinely safe** — the cold chain is formidable. Onigiri
  with cooked fillings, egg sandwiches, oden.

**Onsen: keep it brief and not too hot.** Overheating is the issue, not the
bathing. Keep to the cooler baths, short, and get out if you feel at all
light-headed. Skip the hottest tubs entirely.

**The cold, and the footing.** December in Japan is freezing and pavements get
icy. Ligaments are already looser than usual, so a slip is the single most
likely way this trip goes wrong. **Flat boots with real grip, and no rushing for
trains.** Layers that open — pregnancy runs warm and Japanese indoor heating is
fierce.

**Practical.** Manila to Tokyo is about four hours, so the clot precautions
below are the short version: aisle seat, up every hour, water. Carry the scan
report and Dra. Villafria's details. Japanese pharmacies are excellent; the
paracetamol is called アセトアミノフェン (acetaminophen).

### Vietnam — cancelled

Planned for early October 2026, around week 7. **Not going** (decided
18 September 2026).

Worth recording why it no longer matters: it would have fallen in the first
trimester at the worst of the nausea, in a Zika and dengue area, and squarely on
top of the repeat-scan window after the subchorionic hemorrhage finding. Three
separate reasons, any one of which was a good argument.

Kept here rather than deleted so the itinerary history stays intact. **Japan,
12–16 December, is now the next trip.**

### Bacolod — March 2027, **28–32 weeks** — the one that needs paperwork

**Third trimester, and that changes the admin rather than the safety.** Any date
in March puts you past 28 weeks: the 1st is **28w2d**, mid-month **30w2d**, the
31st **32w4d**.

**Get a "fit to fly" certificate from Dra. Villafria.** Philippine carriers ask
for one past a threshold that differs by airline, and the published figures
disagree with each other — commonly quoted as 28 weeks or 34 weeks depending on
the source and how recent it is. **Do not plan on which rule applies: ring the
airline, and get the certificate regardless.** It costs a consultation slot and
removes any chance of being turned away at the gate.

**Two things about that certificate:**

- **Validity is short** — often seven to ten days from issue. Timed wrong, it is
  worthless at the gate. Get it in the week before you fly, not the month
  before.
- **Ask for two copies**, one for each leg. Gate staff sometimes keep one.

**Everything else about this trip is easy.** Manila to Bacolod is under an hour,
domestic, no time zone, no Zika, no vaccination questions. At 28–32 weeks you
will be visibly pregnant, slower, and more comfortable with an aisle seat.

**Know which hospital before you go.** Bacolod has tertiary hospitals with
obstetric services; identify one, note where it is from where you are staying,
and that is the whole precaution. At 30-odd weeks the relevant scenario is not
delivery but wanting someone to check something — reduced movement, a bleed —
without losing an evening working out where to go.

**The food is straightforward.** Chicken inasal is grilled through and fine.
Fresh lumpia, batchoy, piaya, napoleones — all cooked or baked. The things to
watch are the same as anywhere: anything raw, anything unpasteurised, and
street food that has been sitting warm rather than hot.

### India — January 2027, ~week 22

The trip needing the most preparation.

- **Book a travel-health consultation 4–6 weeks beforehand** — so, by early
  December. This is the single most important item, because vaccine and
  antimalarial decisions in pregnancy need a clinician.
- **Malaria:** risk varies enormously by region. Some antimalarials are
  contraindicated in pregnancy; others are not. This is a specialist decision
  based on the specific itinerary.
- **Zika and dengue:** both present. Mosquito precautions throughout.
- **Food and water, strictly:** bottled or boiled water only, no ice, no raw
  salads, no unpasteurised dairy (including lassi from street vendors), hot
  freshly-cooked food only. "Boil it, cook it, peel it, or forget it."
- **Air quality:** Delhi and much of the north have severe winter particulate
  pollution in January. This is a real consideration in pregnancy. An N95 helps;
  choosing a different region helps more.
- Confirm hospital access at the destination before departure.

### Mexico — March 2027, ~week 31 — **defer or cancel**

> **This is the trip to reconsider.** Not as a matter of caution, but because
> several separate factors compound.

1. **Zika.** Mexico has ongoing transmission. CDC advises that pregnant women
   avoid travel to areas with Zika risk. This alone is sufficient reason.
2. **Week 30, and long-haul.** Manila to Mexico is among the longest routings
   in the world — typically 20–30 hours with connections. At 30 weeks that is a
   serious DVT exposure and a long way from Dra. Villafria.
3. **Airline cutoffs are close.** By the end of March she is at ~33w0d, inside
   the range where most carriers require medical clearance. If anything delays
   the return, the restrictions tighten fast.
4. **Distance from care.** At 30+ weeks, preterm labour is a real possibility,
   and it would happen a very long way from her OB and her hospital.

If the trip goes ahead regardless:
- Written OB clearance, and a fit-to-fly certificate dated within the carrier's
  validity window (often 7–10 days before travel).
- Aisle seat. Walk every hour. Compression stockings. Hydrate continuously.
- Travel insurance explicitly covering pregnancy, preterm birth and neonatal
  care abroad — confirm in writing, as most policies exclude all three.
- Identify the nearest hospital with a NICU at the destination before departure.
- Rigorous mosquito precautions for the entire stay.
- The condoms-or-abstinence rule applies to Nico afterwards regardless.

### Airline policy

**Confirm directly with the carrier when booking.** Policies differ between
airlines and between domestic and international routes, and they change.

For Philippine Airlines, reporting indicates: a "fit to travel" medical
certificate is required from around 32–34 weeks depending on route, valid
within roughly 10 days of issue; an Expectant Mother's Information Sheet (EMIS)
per flight; and **carriage is refused beyond 35 weeks**.

> `confidence: low`. Sources disagreed on whether the certificate threshold is
> 32 or 34 weeks. The 35-week refusal was consistent. **Treat every number here
> as needing confirmation with PAL at booking**, and have the app say so rather
> than assert it.

*Source: [PAL medical passengers](https://www.philippineairlines.com/us/en/before-you-fly/special-needs-and-request/medical-passengers.html). Verified 2026-09-18.*

### DVT prevention on any flight over four hours

- Aisle seat; walk every 60 minutes.
- Ankle circles and calf pumps every 30 minutes while seated.
- Graduated compression stockings — genuinely effective, and more so in pregnancy.
- Water continuously; skip the salty snacks.
- Seatbelt low, under the bump, across the hips.

### Per-trip packing checklist

Seeds `trips.checklist`:

- Maternity records / prenatal chart copy
- Dra. Villafria's number, and the Makati Med number
- Travel insurance documents with the pregnancy clause
- OB clearance letter, and fit-to-fly certificate if required
- Prenatal vitamins for the whole trip plus three spare days
- Insect repellent, DEET 30% or picaridin
- Compression stockings
- Ginger chews / nausea remedy
- Paracetamol (the safe analgesic in pregnancy)
- Oral rehydration salts
- Hand sanitiser
- Comfortable, flat, grippy shoes
- A refillable water bottle
- Snacks, for when the food is unsuitable or the timing is wrong

---

## 9. Costs and benefits (PHP)

> **Read the confidence column before showing any of these.** None of the
> Philippine government figures below were read from a government source — the
> egress policy blocked `sss.gov.ph`, `philhealth.gov.ph` and `pcw.gov.ph`.
> They are from secondary reporting, and at least one widely-repeated figure is
> demonstrably wrong (see the SSS note). Every one needs confirming before it is
> relied on to file anything.

### Prenatal and testing

| Item | Typical cost | Confidence |
| --- | --- | --- |
| Prenatal consult, private OB, Metro Manila | ₱800 – ₱2,000 per visit | medium |
| Full prenatal course (~12–14 visits) | ₱12,000 – ₱28,000 | medium |
| Dating / transvaginal scan | ₱1,500 – ₱3,000 | medium |
| NT scan (with nasal bone) | ₱3,000 – ₱5,500 | low |
| Congenital anomaly scan | ₱3,500 – ₱10,300 | medium |
| NIPT | ₱21,500 – ₱55,000 | medium |
| OGTT (75g) | ₱500 – ₱1,525 | medium |
| Routine bloods (CBC, blood type, urinalysis, serology) | ₱2,500 – ₱5,000 | low |
| Tdap vaccine | ₱1,500 – ₱2,500 | low |
| RSV vaccine (Abrysvo) | ₱10,000 – ₱18,000 | low |

**NIPT is the single largest discretionary prenatal cost** and is largely out of
pocket. The range is wide because providers bundle differently.

*Sources: [PinoyMedical NIPT pricing](https://pinoymedical.com/nipt-test-price/), [ClinicFinder PH prenatal checkup costs](https://www.clinicfinderph.com/blog/prenatal-checkup-cost-philippines), [PinoyMedical congenital anomaly scan](https://pinoymedical.com/congenital-anomaly-scan-price/), [PinoyMedical glucose tolerance test](https://pinoymedical.com/glucose-tolerance-test-price/). Verified 2026-09-18.*

### Delivery at Makati Medical Center

| Item | Typical cost | Confidence |
| --- | --- | --- |
| Normal delivery, total bill | ₱120,000 – ₱250,000 | medium |
| Caesarean, total bill | ₱200,000 – ₱400,000 | low |
| Private room, per day | ₱9,000 – ₱15,000 | medium |
| OB professional fee | Varies by doctor — ask Dra. Villafria directly | — |
| Paediatrician attendance | ₱5,000 – ₱15,000 | low |
| Anaesthesiologist (epidural / CS) | ₱15,000 – ₱30,000 | low |

**Makati Med is a premium hospital and prices accordingly.** Ask billing for a
written estimate — they provide them on request, and it is the only number that
actually means anything.

*Source: [ClinicFinder PH — MakatiMed rates](https://www.clinicfinderph.com/blog/makati-medical-center-rates-fees), [ClinicFinder PH — normal delivery cost](https://www.clinicfinderph.com/blog/normal-delivery-cost-philippines). Verified 2026-09-18.*

### What PhilHealth covers

Rates increased on **30 April 2026**.

| Benefit | Amount | Confidence |
| --- | --- | --- |
| Normal vaginal delivery | ₱29,000 | medium |
| Caesarean section | ₱58,000 – ₱62,000 (by hospital level) | medium |
| Newborn care package | ₱3,500 – ₱5,752.50 (sources disagree) | low |

The newborn figure appeared as both ₱3,500 and ₱5,752.50 in different
reporting, likely describing different package scopes. **Confirm with PhilHealth
or Makati Med billing.**

*Sources: [PIA — expanded PhilHealth coverage](https://pia.gov.ph/news/expanded-philhealth-coverage-aims-to-ease-childbirth-costs-improve-maternal-care/), [Cebu Daily News](https://cebudailynews.inquirer.net/723066/how-much-does-it-cost-to-give-birth-now-with-philhealth), [PhilHealth Circular 2026-0004](https://www.philhealth.gov.ph/circulars/2026/PC2026-0004.pdf) (not directly readable — blocked). Verified 2026-09-18.*

### SSS maternity benefit — and a figure not to trust

**The law (RA 11210, in force since 2019):**

| Provision | Value | Confidence |
| --- | --- | --- |
| Paid maternity leave, live birth | 105 days | high |
| Solo parent additional | +15 days (120 total) | high |
| Miscarriage / emergency termination | 60 days | high |
| Optional extension, unpaid | +30 days | high |
| Days allocable to the father or an alternate caregiver | up to 7 | high |

**The computation:** `Average Daily Salary Credit × 105`, where ADSC is the sum
of the six highest monthly salary credits in the 12 months before the semester
of contingency, divided by 180. Qualifying requires at least three monthly
contributions in that 12-month window.

**The maximum is where reporting breaks down.** Sources repeated "₱70,000
maximum" while also stating an ADSC of ₱1,166.67. Those are inconsistent:

- ₱1,166.67 × 105 = **₱122,500**, and ₱1,166.67 × 180 ÷ 6 = an MSC of ₱35,000.
- ₱70,000 corresponds to an MSC ceiling of ₱20,000 — the *old* ceiling.
- Independent 2026 contribution-table sources put the current MSC ceiling at
  **₱35,000** with a 15% contribution rate.

So ₱122,500 is the figure the arithmetic supports, and ₱70,000 appears to be
stale text carried forward. **The app should not display either as fact.**
Show the formula, let Dani enter her own salary credits, and link her to SSS to
confirm — which is better advice anyway, since her actual benefit depends on her
own contribution history, not the ceiling.

*Sources: [PCW RA 11210 FAQ](https://pcw.gov.ph/faq-republic-act-11210/) (blocked; via search summary), [SSS maternity benefit](https://www.sss.gov.ph/maternity-benefit/) (blocked), [Sprout Solutions 2026 contribution guide](https://sprout.ph/articles/how-to-calculate-your-sss-monthly-contribution/). Verified 2026-09-18. Confidence: high on the legal entitlements, **low on any peso maximum**.*

### Paternity leave — a caveat that matters for Nico

| Entitlement | Days | Condition | Confidence |
| --- | --- | --- | --- |
| RA 8187 paternity leave | 7 | **Requires legal marriage** and cohabitation with the spouse. First four deliveries only. | high |
| RA 11210 allocated days | up to 7 | Allocated by Dani from her 105. Goes to the child's father *or* an alternate caregiver — **no marriage requirement**. | high |

**If Dani and Nico are not married, the 7 days under RA 8187 do not apply** —
but the 7 allocated days still do. The app should not promise 14 days without
knowing their marital status. Make it a question in onboarding rather than an
assumption.

To claim the allocated days, Dani files the **SSS Allocation of Maternity Leave
Credits form** together with her Maternity Notification. Nico's HR at RCBC needs
both, and should be asked early — not in the delivery week.

*Sources: [RA 8187 full text](https://lawphil.net/statutes/repacts/ra1996/ra_8187_1996.html), [ParenTeam — claiming paternity leave](https://www.parenteam.com.ph/article/how-to-claim-paternity-leave-philippines), [Sprout Solutions](https://sprout.ph/articles/paternity-leave-in-the-philippines/). Verified 2026-09-18.*

### Yaya cost calculator

The salary is not the cost. Seeds the calculator:

| Component | 2026 value | Confidence |
| --- | --- | --- |
| NCR kasambahay minimum wage | ₱7,800/month, effective Feb 2026 (up ₱800) | high |
| Market rate, experienced yaya (NCR) | ₱13,000 – ₱16,000/month | medium |
| Newborn / night nurse specialist | ₱18,000 – ₱30,000/month | low |
| 13th month pay | 1/12 of annual basic — mandatory under PD 851 and RA 10361 | high |
| SSS employer share | Per the 2026 table; MSC ₱8,000 bracket applies at the minimum wage | medium |
| PhilHealth | Per the 2026 premium schedule | medium |
| Pag-IBIG | 2% employer + 2% employee, on compensation capped at ₱10,000 (so ₱200 each at the cap) | medium |
| Employees' Compensation | ₱10/month at MSC ₱8,000 | low |

**The Kasambahay Law wrinkle:** under RA 10361, where the kasambahay earns
**less than ₱5,000 a month**, the employer shoulders the entire SSS, PhilHealth
and Pag-IBIG contribution. At or above ₱5,000, the worker's share may be
deducted from wages. At a market yaya salary of ₱13,000–16,000, deduction is
legally permitted — but many households absorb it anyway.

**The calculator should default to the employer absorbing everything**, because
that is the conservative (higher) budget number and the one that avoids an
unpleasant surprise.

Also budget for: food and lodging if live-in, a rest day (or pay in lieu), SSS
registration within 30 days of hiring, and a written employment contract — all
required by RA 10361.

*Sources: [DOLE — NCR kasambahay wage increase](https://dole.gov.ph/news/kasambahays-in-ncr-to-receive-p800-monthly-minimum-wage-increase/), [NWPC](https://nwpc.dole.gov.ph/kasambahays-in-ncr-to-receive-p800-monthly-minimum-wage-increase/), [SweldoPH Kasambahay Law guide](https://sweldoph.com/guides/kasambahay-law), [KAMI Workforce 2026 contribution tables](https://kamiworkforce.com/ph/blog/sss-philhealth-pagibig-contribution-tables-2026/). Verified 2026-09-18.*

### Budget bands by phase

Seeds the `expenses` table. **These are planning bands for a Makati household
using private care, not quotes.** All `confidence: low` — they are constructed
from the item costs above plus typical Metro Manila ranges, and every family's
actual spend varies enormously.

| Phase | Category | Band (₱) |
| --- | --- | --- |
| Pregnancy | Prenatal consults and routine tests | 15,000 – 35,000 |
| Pregnancy | Scans (dating, NT, anomaly) | 8,000 – 20,000 |
| Pregnancy | NIPT (optional) | 21,500 – 55,000 |
| Pregnancy | Vaccines (Tdap, RSV, flu) | 12,000 – 25,000 |
| Pregnancy | Vitamins and supplements | 8,000 – 20,000 |
| Pregnancy | Maternity clothes | 8,000 – 25,000 |
| Pregnancy | Childbirth class / doula (optional) | 10,000 – 40,000 |
| Y0 | Delivery, net of PhilHealth and HMO | 60,000 – 250,000 |
| Y0 | Nursery and gear (cot, stroller, car seat, carrier) | 60,000 – 200,000 |
| Y0 | Diapers and wipes, first year | 30,000 – 60,000 |
| Y0 | Formula, if used | 40,000 – 120,000 |
| Y0 | Paediatrician visits and vaccines, first year | 40,000 – 90,000 |
| Y0 | Yaya, first year (salary + statutory + 13th) | 180,000 – 260,000 |
| Y0 | Night nurse, first 1–3 months (optional) | 54,000 – 90,000 |
| Y0 | Binyag (christening) | 30,000 – 200,000 |
| Y1 | First birthday party | 50,000 – 300,000 |
| Y1 | Diapers, food, clothing | 60,000 – 120,000 |
| Y1 | Paediatrician and vaccines | 20,000 – 45,000 |
| Y1 | Yaya | 190,000 – 275,000 |
| Y2 | Food, clothing, nappies to potty training | 60,000 – 110,000 |
| Y2 | Health and vaccines | 15,000 – 35,000 |
| Y2 | Yaya | 200,000 – 290,000 |
| Y2 | Classes and play (optional) | 20,000 – 80,000 |
| Y3 | Preschool / nursery | 80,000 – 300,000 |
| Y3 | Food and clothing | 60,000 – 110,000 |
| Y3 | Yaya | 210,000 – 300,000 |
| Y4 | Preschool | 100,000 – 350,000 |
| Y4 | Food, clothing, health | 75,000 – 140,000 |
| Y4 | Classes and activities | 25,000 – 100,000 |
| Y5 | Kindergarten / big school entry | 120,000 – 450,000 |
| Y5 | Food, clothing, health | 80,000 – 150,000 |
| Y5 | Classes and activities | 30,000 – 120,000 |

**The two things that dominate this table** are childcare and school fees. Gear,
which is what expectant parents tend to worry about, is a rounding error beside
either. Worth saying out loud in the app.

---

## 10. Shopping — Makati and BGC

Seeds the `shops` table. **Display with: "Verify store availability — last
checked September 2026."** Retail tenancy in Metro Manila malls turns over
frequently and this list will go stale.

*All entries `confidence: medium` — compiled from general knowledge of Metro Manila retail, not a store-by-store check. Verified 2026-09-18.*

| Store | Mall / location | Category |
| --- | --- | --- |
| Rustan's Department Store | Power Plant Mall, Rockwell | Premium gear, clothing, gifts |
| Rustan's | Glorietta / Makati | Premium gear, clothing |
| The SM Store — Baby Company | SM Makati, SM Aura BGC | Full range, mid-market |
| Mothercare | Power Plant Mall; SM Aura | Clothing, feeding, nursery |
| Mamas & Papas | Shangri-La Plaza; SM Aura | Prams, cots, nursery furniture |
| Baby Hub PH | Online, Metro Manila delivery | Gear, car seats, strollers |
| Edamama | Online | Curated baby and toddler, PH brands |
| Chicco | SM Aura; Glorietta | Strollers, car seats, feeding |
| Uniqlo Baby | Glorietta, SM Aura, Power Plant | Basics, cotton |
| H&M Baby | Glorietta, SM Aura | Basics, affordable |
| Cotton On Kids / Typo | Glorietta, SM Aura | Basics |
| Mercury Drug | Everywhere | Vitamins, thermometers, nappies |
| Watsons | Everywhere | Toiletries, nappy basics |
| Healthy Options | Power Plant, Glorietta | Organic, supplements, feeding |
| Lazada — official brand stores | Online | Avanti, Pigeon, Philips Avent, Chicco official stores |
| Shopee — official brand stores | Online | Same; check for the "Mall" badge |
| Landers / S&R | Various | Bulk nappies and wipes — the cheapest per-unit route |

### What a friend actually used

A couple in BGC kept a 101-line registry through their first baby and went back
afterwards to mark what each thing was worth. That hindsight column is the rare
part — anyone can produce a list of what to buy, almost nobody records what they
regretted. **Their total came to ₱163,919.75** — their own sheet says
₱161,229.75, but its grand-total formula stopped two rows short and left out a
toothbrush and a baby trolley. A ₱2,690 gap, corrected here and in the
spreadsheet export.

**Two caveats before reading it.** The sheet is from **2022**, so treat every
peso figure as a shape rather than a price — four years of inflation sit between
it and now. And it is one family's experience of one baby: a swaddle their
daughter hated is a swaddle another baby sleeps in.

**What they marked MUST, in their own words**

| Item | Their note |
| --- | --- |
| Bottle warmer (Philips) | "MUST; useful and conv" |
| Nipple cream (Lansinoh) | "MUST, helps a lot" — with air-drying and expressed milk |
| Post-partum binder (Wink) | "MUST" |
| Heating pad | "MUST, Shopee has versatile ones" |
| Maternity pads / post-partum pants | "MUST for at least first 3–5 days, then hoard napkins" |
| Stroller (Babyzen Yoyo2) | "MUST, we use for sun bathing outside too" — and their single biggest line at ₱45,500 |
| Ikea Råskog trolley | "MUST" — ₱2,490, the cheapest thing on the MUST list |

**What they bought and did not use**

| Item | Their note | What it cost |
| --- | --- | --- |
| **3-in-1 co-sleeper** | "Not so useful to us, ends up sleeping on the bed" | **₱18,999.75** |
| Swaddle (Halo) | "Barely used, she does not like it" | ₱2,100 |
| Socks, mittens, beanie | "Pass; always getting removed" | — |
| Petroleum jelly | "Pass; have not used" | ₱100 |
| Manual pump (Haakaa) | "Not so useful for me" | ₱1,250 |
| Perineal bottle | "Pass; bidet is fine" | ₱999 |
| Nipple shield | "Pass" | — |
| Crib | "Won't be able to maximise, better if play yard" | — |

The co-sleeper is the line to look at. **Nineteen thousand pesos on the single
thing most likely to go unused**, because where a newborn actually sleeps is not
knowable in advance. It is the strongest argument in the sheet for borrowing,
buying second-hand, or simply waiting on the big sleep purchase.

**What the hospital gives you anyway** — they bought these and needn't have:
baby thermometer, nasal aspirator, and baby bath soap for the stay.

**Smaller things they learned**

- **Onesies: buy the ones with feet**, and reckon on three to four a day for the
  first three months.
- **Second-hand worked.** Their swaddles came from Facebook, their nursing
  pillow second-hand. Newborn things are outgrown before they wear out.
- **Steam beats UV for sterilising.** Their own note: the evidence for UV is
  thinner, and it cannot be used on silicone. They bought the UV one anyway.
- **A nail grinder beats clippers** — about ₱200 on Shopee.
- **Dark curtains and a dimmable night lamp** matter more than they sound, for
  night feeds.
- **On the breast pump: see a lactation consultant for flange sizing** before
  buying into a system. Wrong size is the common reason pumping hurts and yields
  little.
- **Keep formula as a backup, unopened.** Some brands have long lead times
  locally, and the moment you need it is not the moment to discover that.

### Consumables: buy on unit price, not on price

The same sheet tracked nappies and wipes by **effective cost per piece**, which
is the only comparison that survives pack sizes ranging from 22 to 240. Their
2022 spread ran from about **₱6 to ₱13.50 per nappy for the same sizes** — a
difference of more than double, on identical products, decided entirely by pack
size and sale timing.

The transferable method, not the prices:

- **Divide by the piece.** Write the ₱/nappy and ₱/wipe in a note; compare that
  and nothing else.
- **Buy the jumbo or super-jumbo box.** The cheapest rates in their sheet were
  all 80- to 240-piece boxes.
- **Wait for the double-date sales** — 10.10, 11.11, 12.12. The same nappy moved
  several pesos a piece across them.
- **Do not bulk-buy newborn size.** Babies grow out of it in weeks, and an
  unopened box of the wrong size is money gone. Bulk from small upwards.
- **Buy two brands first, in small packs.** Fit varies by baby, and a 240-box of
  the one that leaks is an expensive way to find out.

*Source: a friend's 2022 registry and price sheet, shared directly. Confidence: high for what they did and thought, low for every peso figure — 2022 prices.*

**Malls for filtering:** Power Plant (Rockwell), Greenbelt / Glorietta (Makati
CBD), SM Aura (BGC), Shangri-La Plaza (Mandaluyong), SM Makati.

**Buy the car seat new.** It is the one item where second-hand is a genuine
safety question — a seat involved in a previous crash can be compromised
invisibly, and seats have expiry dates.

### Registry and nursery checklist

Items feed the expenses tracker via `price_php` and `bought`.

**Actually needed before the birth:**
- Car seat (rear-facing, new)
- Somewhere safe to sleep — cot, crib or bassinet, firm flat mattress
- Fitted sheets ×3
- Nappies, newborn size (do not overbuy — they outgrow the size fast)
- Wipes, fragrance-free
- Bodysuits / onesies ×7–10
- Sleepsuits ×7
- Swaddles or sleep sacks ×3
- Muslin cloths ×6
- Bath towel, hooded
- Baby soap and shampoo, fragrance-free
- Nappy cream
- Digital thermometer
- Nail scissors or file
- Breast pump, if planning to pump
- Bottles ×4, if planning to bottle-feed
- Nursing bras ×3
- Breast pads
- Maternity pads (many more than seems reasonable)

**Useful, not urgent:**
- Stroller
- Baby carrier
- Changing table or mat
- Nappy bin
- White noise machine
- Nightlight
- Baby monitor
- Nursing pillow
- Bottle steriliser
- High chair (not until ~6 months)

**Frequently bought and rarely used:** wipe warmers, cot bumpers (a suffocation
risk — do not buy), shoes for a baby who cannot walk, newborn-size clothing in
quantity, a full "nursery set".

---

## 11. Filipino milestones and traditions

Seeds the `milestones` table. Dates use standard dating.

| Milestone | Typical timing | Date | Notes |
| --- | --- | --- | --- |
| Announcement | after 12–13 weeks | from 2026-11-15 | After the risk drop, and usually after the NT scan |
| Gender reveal | 18–20 weeks | 2026-12-20 – 2027-01-03 | Often combined with the anomaly scan result |
| SSS maternity notification | as early as possible | by ~2026-12-01 | File early; do not leave it late |
| Baby shower | third trimester | Mar – Apr 2027 | Commonly held later here than in the US |
| Hospital bag packed | 35 weeks | 2027-04-18 | Both bags |
| Maternity leave filing | 60 days before | by ~2027-03-23 | 105 days under RA 11210 |
| Paternity leave filing | before the birth | by ~2027-05-01 | RCBC HR — see the marriage caveat |
| **PSA birth registration** | **within 30 days of birth** | — | Act No. 3753. Filed at the Local Civil Registry Office of the city of birth, not with PSA directly |
| Newborn screening | 24–72 hours after birth | — | Done at the hospital |
| Baby's passport | any time after registration | — | Infants under 1 year are exempt from the DFA appointment requirement |
| Binyag (christening) | 1–6 months | — | Ninong/ninang list manager |
| First birthday | 12 months | ~May 2028 | Often a large celebration |

### PSA birth registration — the detail that trips people up

The 30-day deadline is real, and the filing goes to the **Local Civil Registry
Office of the city or municipality where the birth occurred** — not to PSA.
The LCRO records it and transmits it to PSA for national archiving.

Miss the 30 days and it becomes a *delayed registration*: an affidavit
explaining the delay, supporting documents, and a 10-day posting period on the
LCRO noticeboard before approval. Entirely avoidable, and worth a reminder in
the app at day 7 and day 20.

For the baby's first passport, a newborn under one year without a PSA
certificate yet may use an LCR-certified true copy authenticated by PSA.

*Sources: [PSA civil registration](https://psa.gov.ph/civilregistration/facts), [DFA minor passport requirements](https://consular.dfa.gov.ph/minor-new/), [Duran & Duran-Schulze — delayed registration](https://duranschulze.com/filing-a-delayed-registration-of-birth-in-the-philippines/). Verified 2026-09-18. Confidence: high on the 30-day rule, medium on procedural detail.*

### Pamahiin — myth or fact

Swipe cards. The tone should be affectionate, never mocking — these come from
people who love them.

| Pamahiin | Verdict | The honest answer |
| --- | --- | --- |
| Eating twin bananas means twins | Myth | Twinning is determined at conception. |
| Craving dark food darkens the baby's skin | Myth | Skin colour is genetic. |
| A round belly means a girl, pointed means a boy | Myth | Belly shape reflects the mother's build and the baby's position. |
| Bad heartburn means a hairy baby | **Surprisingly, some truth** | One small Johns Hopkins study found a real correlation — both are linked to the same hormones. Genuinely charming, and genuinely studied. |
| Lihi — cravings shape the baby's appearance | Myth | Cravings are hormonal. Nothing transfers. |
| A pregnant woman must not attend funerals | Myth | No physical basis. Attend or don't, as feels right. |
| Don't sit in doorways or the baby gets stuck | Myth | Comfort aside, no. |
| Don't sleep during the day or the baby grows too big | Myth | Rest is good. Sleep whenever possible. |
| Wearing a safety pin wards off harm | Myth | Harmless, and wear it if it pleases a lola. |
| Stepping over a rope causes cord entanglement | Myth | Cord position is unrelated. |
| Reaching overhead causes cord wrapping | Myth | Very common advice, and untrue. |
| Don't cut hair during pregnancy | Myth | Cut it. |
| Mango is "too heating" / causes miscarriage | Myth | Eaten throughout pregnancy across Asia. The only real caveats are sugar and how it was washed and cut. |
| Papaya causes miscarriage | **Partly** | *Ripe* papaya is safe and good. *Unripe* papaya contains latex and is worth limiting. The pamahiin is over-broad, not baseless. |
| Pineapple causes miscarriage | Myth | Would require an implausible quantity. |
| Raising arms above the head is dangerous | Myth | It is not. |
| Craving sour food means a boy | Myth | |
| Don't take a bath right after giving birth | Myth | Hygiene after birth is important. |
| Binyag must happen before the baby is one | Tradition | A custom, not a rule. Families decide. |

---

## 12. Red flags

**If something feels wrong, call. Nothing below is a reason to wait and see
whether it passes.**

### Call immediately, at any stage

- Heavy vaginal bleeding, or bleeding with cramping
- Severe abdominal pain that does not ease
- Severe headache that will not lift
- Vision changes — blurring, spots, flashing lights
- Sudden swelling of the face, hands or feet
- Fever above 38°C
- Fainting, or severe dizziness
- Chest pain or difficulty breathing
- Pain, redness or swelling in one calf (possible DVT)
- Thoughts of harming herself or the baby

**Severe headache + vision changes + sudden swelling together** is the
pre-eclampsia pattern. Any one warrants a call; together they warrant going in.

### First trimester

- Bleeding with cramping
- Severe one-sided pain, with or without shoulder-tip pain — possible ectopic, which is an emergency
- Vomiting so persistent nothing stays down for 24 hours
- Pain or burning on urination
- Fever

### Second trimester

- Bleeding
- Regular contractions before 37 weeks
- Fluid leaking from the vagina
- Sudden severe swelling
- No fetal movement after movement has been established
- Severe back pain with fever

### Third trimester

- **Reduced fetal movement** — this is the one to act on quickly. Do not "wait and see" overnight
- Regular painful contractions before 37 weeks
- Waters breaking before 37 weeks
- Bleeding
- Severe headache, vision changes, or sudden swelling
- Intense itching, especially palms and soles — possible obstetric cholestasis

### Postpartum — for both of them to know

- Bleeding soaking more than one pad an hour
- Passing clots larger than a golf ball
- Fever above 38°C
- Severe headache or vision changes — pre-eclampsia can appear *after* birth
- Calf pain or swelling
- Red, painful, hot area on the breast with fever — mastitis
- Foul-smelling discharge
- Thoughts of harming herself or the baby — this is an emergency, not a mood

> **Reduced fetal movement deserves its own emphasis.** There is no "normal
> number" of kicks. What matters is a change from *her* baby's pattern. The
> advice is to call, not to drink cold water and lie down and hope, and
> certainly not to wait until morning.

*Sources: ACOG "Urgent Maternal Warning Signs"; NHS pregnancy symptom guidance; RCOG reduced fetal movement guidance. Verified 2026-09-18. Confidence: high. **This list is not exhaustive** — the app should say so, and should always end with: if something feels wrong, call.*

---

### More on each of these

**Everything above is the short version — what to do and when to ring.**
What follows is the reasoning behind each one, for when you want it rather
than when you need it.

### Cramping: the normal kind, and the kind that is not

Mild cramping that comes and goes is one of the most common first-trimester
experiences, and on its own it is not a warning sign. Several ordinary things
cause it at once:

- **The uterus is growing.** It is a muscle that has to roughly double in size,
  and the ligaments holding it pull as it does. Twinges swap sides because the
  pull is not symmetrical.
- **The corpus luteum.** The ovary that released the egg carries a cyst that
  makes the hormone holding the pregnancy up until the placenta takes over. It
  can be a couple of centimetres across and ache on that one side.
- **Progesterone has slowed the bowel.** Trapped wind and constipation produce
  cramps that feel identical to uterine ones. This is a bigger cause than most
  people expect.
- **A full bladder**, which presses directly on the uterus.
- **A subchorionic hemorrhage**, where one is present.

**What normal cramping looks like:** mild — you notice it but it does not stop
you. Brief, seconds to a minute or two. Irregular, with no rhythm to it. It
moves around or swaps sides. It eases with rest, a change of position, emptying
the bladder, or passing wind. It is not building hour by hour.

**What changes the picture** — any of these is a call, not a wait-and-see:

- Cramping that is **severe**, or that **does not ease**
- Pain **stuck on one side** that keeps getting worse, especially with
  shoulder-tip pain, dizziness or fainting — the ectopic pattern
- Cramping that **falls into a rhythm**, like early labour
- **Heavy bleeding**, soaking a pad, or passing clots or tissue
- **Fever**, or pain and burning on urination
- Pain with **vomiting that keeps nothing down**

**For the pain itself, paracetamol (Biogesic) is the one to take.** Avoid
**mefenamic acid (Ponstan)**, ibuprofen (Advil, Medicol), naproxen and aspirin.
This matters locally, because mefenamic acid is the reflex cramp remedy in the
Philippines and it is sold over the counter — but it is an NSAID, and NSAIDs are
not the right choice in pregnancy. A warm (not hot) compress, lying down, and
water are all reasonable. No hot baths and no hot tubs.

**Once an early scan has shown the pregnancy inside the uterus, ectopic is
effectively off the table** — two pregnancies at once, one in each place, is
rare enough to be a medical curiosity. That one line on a scan report takes the
frightening cause of one-sided early pain away.

*Sources: [Ectopic Pregnancy Trust — signs and symptoms](https://ectopic.org.uk/ectopic-pregnancy-symptoms); [Mayo Clinic — ectopic pregnancy](https://www.mayoclinic.org/diseases-conditions/ectopic-pregnancy/diagnosis-treatment/drc-20372093); FDA drug safety communication on NSAIDs in pregnancy. Verified 2026-09-20. Confidence: high.*

### When the bump goes hard or tight

**Two different things get called this, and only one of them is something you
can feel.**

#### The one on the scan report

**"Focal contraction" on the 27 November report is a picture, not a symptom.**
It is a patch of uterine muscle that tightened while the probe was on it — so
yes, technically a cramp of sorts, but **there is nothing to stop, because it
already stopped.** These last minutes to about an hour and resolve on their own.
**You almost certainly felt nothing at the time.** Its only real significance is
that it mimics a fibroid on screen, which is why the sonographer names it.

#### The one you can feel

From the middle of pregnancy the bump can go **firm and tight all over**, then
soften again. Those are **Braxton Hicks** — practice tightenings. They are
sometimes noticed from about 16 weeks, usually later, and they are **irregular,
painless and do not build.**

**The common triggers are dull and fixable:**

- **Dehydration.** The single most frequent cause of an irritable uterus, and in
  Manila heat it takes no effort at all.
- **A full bladder.**
- **A busy day on your feet**, or having just stood up quickly.
- **Sex**, or an orgasm.

**What to do, in order:**

1. **Drink a large glass of water** and have another.
2. **Empty your bladder.**
3. **Lie down on your left side** for twenty minutes.
4. **If it settles, that was it.** That is the test and the treatment in one.

**A different thing worth separating out: round ligament pain.** Sharp, brief,
low down and usually on one side, triggered by standing, sneezing or rolling
over. **That is a stab, not a tightening**, and it is the ligaments stretching
as the uterus outgrows them. Nothing to do about it beyond moving more slowly.

#### When it is not ordinary

**Tightening that does not settle after water, an empty bladder and twenty
minutes lying down is the thing to ring about.** Specifically:

- **Regular** — coming at intervals you could time
- **Painful**, or building rather than fading
- With **bleeding**, or **fluid leaking**
- With **low back pain** that comes and goes in waves
- Four or more in an hour

**Before 37 weeks, regular timeable tightening is assessed the same day, not
watched overnight.** It is very unlikely to be that at this stage, and that is
exactly why it is worth knowing the shape of rather than guessing at.

*Verified 2026-11-27. Confidence: high on the focal contraction being insignificant and on the red-flag list; the hydration advice is standard practice rather than strongly evidenced, and costs nothing.*

### Discharge: what the ordinary kind looks like

More discharge is one of the earliest pregnancy changes there is — often the
first, sometimes before a missed period. Oestrogen rises, blood flow to the
cervix and vaginal walls increases sharply, and the cervix starts building the
mucus plug that will seal it for the next eight months. The result is a genuine
increase, and it does not stop. It usually gets heavier as the pregnancy goes
on.

It has a name — **leukorrhea** — which is worth knowing only because seeing a
medical word for it makes clear how expected it is.

**The normal kind:** thin or milky, clear to white, and mild-smelling or with no
smell at all. No itching, no burning, no soreness. The amount can be enough to
want a panty liner. That is all normal, and it is doing a job: it is part of how
the vagina keeps infection away from the pregnancy.

**What is worth a call, and roughly what each one is:**

| What you see | Likely | Why it matters |
| --- | --- | --- |
| Thick, white, cottage-cheese, **with itching or soreness** | Thrush (yeast) | Very common in pregnancy, harmless to the baby, easily treated |
| Thin, grey or off-white, **fishy smell**, often worse after sex | Bacterial vaginosis | Worth treating in pregnancy rather than leaving |
| Green, yellow, or frothy | An infection needing a swab | Wants identifying, not guessing at |
| **Fresh red blood**, or soaking through | Needs assessing | See the bleeding entries below |
| Any discharge **with fever or pelvic pain** | Call | Not for waiting on |

**Brown or pink is not the same as fresh red.** Brown is old blood that has
taken its time coming out. Where a subchorionic hemorrhage has been seen on a
scan, brown or pinkish-brown spotting is the expected way that collection
drains, and can carry on intermittently for weeks. Worth mentioning at the next
appointment, not worth an emergency call on its own. **Fresh red blood — bright,
new, especially with cramping — is the one to ring about.**

**On treating thrush yourself:** the safe treatment in pregnancy is a **topical**
one — clotrimazole (Canesten) pessaries or cream, which barely absorbs into the
body and is first choice. **Do not take oral fluconazole (Diflucan) without
asking**, which is the tempting one-tablet option: guidance cautions against
oral antifungals in pregnancy, and the concern is greatest in the first
trimester and at higher or repeated doses. One is a local treatment; the other
goes everywhere.

*Sources: [UKTIS — clotrimazole in pregnancy](https://uktis.org/monographs/use-of-clotrimazole-in-pregnancy/); [MotherToBaby — fluconazole](https://mothertobaby.org/fact-sheets/fluconazole-pregnancy/); [Cochrane — topical treatment for vaginal candidiasis in pregnancy](https://pubmed.ncbi.nlm.nih.gov/11687074/). Verified 2026-09-21. Confidence: high.*

### A bleed seen on a scan: what to actually do about it

**Mostly nothing — and that is the real answer, not a brush-off.** A
subchorionic hemorrhage is blood that has collected between the sac and the wall
of the uterus. **There is no treatment for one.** Nothing to take, nothing to
apply, nothing to fix. It is managed by watching, and most resolve on their own.
This pregnancy has already shown that: seen in September, not seen in October,
seen again at the end of October, and tiny throughout.

**Scale is the thing to hold onto.** The collection on 30 October works out at
about **0.136 mL** from the dimensions given. At eleven weeks the whole sac holds
perhaps **40 mL**. So it is roughly **a third of one percent of the sac — about
1 part in 300.** The hemorrhages that carry real risk in the research are the
large ones, measured as a meaningful *fraction* of the sac. This is not on that
scale, and a volume of under three drops is not where the danger in this subject
lives.

#### The five that would help most, if anything does

**Read the caveat before the list.** No lifestyle change has been shown to stop
a subchorionic hemorrhage or to make one resolve faster. **The thing most likely
to end this is time**, and it already did once in this pregnancy. What follows
is ranked by how plausibly it touches bleeding, and every item costs nothing and
is worth doing on its own merits. **Only the first has a direct mechanism; the
rest are sensible rather than proven.** Anyone who tells you otherwise is
selling something.

**1. Clear out everything working against clotting.** The only item on this list
with a real mechanism on bleeding, and the only one that might be doing active
harm right now.

- **No NSAIDs.** Locally this means **mefenamic acid (Ponstan)** above all — it
  is the reflex cramp remedy in the Philippines, it is sold over the counter,
  and it is an antiplatelet drug. Also ibuprofen (Advil, Medicol), naproxen,
  aspirin. **Paracetamol (Biogesic) is the one to take instead.**
- **The unnamed "for circulation" tablet.** Settle what it is this week.
  **Do not stop it yourself** — if it is low-dose aspirin it may be prescribed
  for good reason.
- **Supplements with antiplatelet effects**, which people rarely count as drugs:
  **high-dose fish oil or omega-3, vitamin E, ginkgo, turmeric or curcumin
  capsules, high-dose ginger.** Culinary amounts in food are not the issue —
  keep eating curry — **capsules and concentrates are.**
- **No smoke, including other people's.** Smoking is an established risk factor
  for placental bleeding, and it is the one lifestyle factor here with that
  standing. Worth minding in enclosed spaces and bars.

**2. Never strain — and that means fixing the constipation.** Anything that
spikes abdominal pressure is the most mechanically plausible thing to avoid, and
**straining on the toilet is the one almost nobody counts.** Progesterone has
already slowed the bowel, so this is a daily event rather than a rare one. Fibre,
water, do not sit and push, and **ask about a stool softener** rather than
toughing it out. Same principle as not holding your breath to lift something.

**3. Pelvic rest while there is visible blood.** No sex, no orgasm, no tampons,
no douching. Semen carries prostaglandins, orgasm contracts the uterus, and a
cervix with more blood flow through it bleeds more readily when touched. Standard
advice while actively bleeding, and easy to resume.

**4. Trade impact for volume — and specifically do not go to bed.** Drop
running, jumping, HIIT and heavy or breath-holding strength work. **Keep
walking daily**, and swimming is ideal. The distinction matters: **lying still is
not the safer option.** Pregnancy already makes blood clot more readily, and
immobility stacks on top of that — see *What is not worth doing* below.

**5. Stay ahead on fluids.** Dehydration makes the uterus more irritable and
more inclined to cramp, and in Manila heat it happens without effort. **Target
pale urine, not thirst** — thirst arrives late. It also solves item 2, which is
why it earns its place over several more exotic candidates.

**What is not on this list, deliberately:** stress reduction (the evidence is
thin and the advice is unkind to someone already worried), special diets,
supplements marketed for bleeding, and anything claiming to strengthen the sac.
**And nothing to stop bleeding should be taken on your own** — including
tranexamic acid, which gets suggested informally and is not a self-prescribed
medicine in pregnancy.

#### And the practical bits

- **Use pads, not tampons.** Partly so nothing is introduced, mostly so the
  amount is visible — the volume is the question that gets asked, and it cannot
  be answered from a tampon.
- **Write down three things when there is any bleeding:** the **colour**, the
  **amount** (liner, pad, soaking), and whether there was **pain** with it.
  Those three are what the clinic will ask. Memory is unreliable under worry.
- **Ask Dra. Villafria to put the activity guidance in writing now that it is on
  the scan twice.** That is on the action list.

#### What is not worth doing

- **Bed rest is not the answer, and should not be volunteered for.** It is
  prescribed often and the evidence does not support it — the Cochrane review on
  bed rest for threatened miscarriage found **insufficient evidence of any
  benefit**, and it carries real costs: raised clot risk, loss of fitness, lost
  income, and the particular misery of lying still while frightened. **If
  Dra. Villafria prescribes rest, follow her** — she knows things this handbook
  does not. The point is not to impose it on yourself.
- **Do not read the progesterone as treatment for the bleed.** Dydrogesterone
  was prescribed as luteal support until 12 weeks. It is not a clotting
  medicine, and the bleed neither justifies more of it nor less.
- **Do not go looking for a cause.** Most subchorionic hemorrhages have no
  identifiable reason. Nothing caused this one, and nothing done differently
  would have prevented it.

#### The one gap that now matters more

**One of the two unidentified medicines was described as being "for
circulation".** That phrase covers everything from a vitamin to a drug that
affects clotting, and **with a bleed documented twice on ultrasound, which one it
is stops being a tidy-up and becomes the thing to settle this week.** It may
well be entirely deliberate — low-dose aspirin, for instance, is prescribed in
pregnancy for good reasons and would not be stopped over a collection this
small.

**Photograph the boxes, or the written prescription.** Thirty seconds.
**Do not stop anything prescribed on the strength of this page** — the point is
to be able to name it when asked, not to make a decision alone.

*Sources: [Cochrane — bed rest during pregnancy for preventing miscarriage](https://www.cochrane.org/CD003576/PREG_bed-rest-during-pregnancy-for-preventing-miscarriage); [Radiopaedia — subchorionic hemorrhage](https://radiopaedia.org/articles/subchorionic-haemorrhage); FDA drug safety communication on NSAIDs in pregnancy; volume and sac-fraction arithmetic recomputed from the 18 Sept and 30 Oct report dimensions. Verified 2026-10-30.*

*Confidence, item by item, because it varies and the list would mislead without it: **high** that there is no treatment, that bed rest is unsupported, that NSAIDs and smoking are the real antagonists, and that pregnancy plus immobility raises clot risk. **Moderate** on the antiplatelet supplements — the effect is real but mostly shown at concentrated doses. **Plausible mechanism only, not demonstrated outcomes** for avoiding strain, pelvic rest, downgrading exercise and hydration. **None of the five has been shown to make a subchorionic hemorrhage resolve**, and the section says so above the list rather than below it.*

### Bruising more easily

Most people bruise more easily in pregnancy, and it starts early. Oestrogen and
progesterone both make small blood vessels more fragile and more permeable, and
blood volume is already climbing. A knock that would have left nothing now
leaves a mark. Shins take the worst of it, because shins meet furniture.

**What makes a bruise ordinary:** you can think of the knock, or it is somewhere
you knock constantly — shins, thighs, upper arms. It is one or two, not a
scatter. It fades through the usual purple-green-yellow over one to two weeks.

**What makes bruising worth asking about**, as a pattern rather than a single
mark:

- Bruises appearing **with no injury you can account for**
- Bruises **in unusual places** — the trunk, the back, the face
- **Many at once**, or ones that keep growing
- **Petechiae**: tiny flat red or purple pinpoint dots, often in clusters, that
  do not fade when you press on them. These are not bruises and are a different
  kind of sign
- **Bleeding gums** when brushing, or **nosebleeds** that are new or frequent
- Blood in urine or stool
- Bruising alongside **heavier vaginal bleeding**

### The test that answers it is the CBC

Bruising is a question about **platelets**, the cells that let blood clot. Normal
is **150–450** (×10⁹/L). Nothing else on a booking panel speaks to it —
serology, HbA1c, urinalysis and the infection screen say nothing about clotting
at all.

**Low platelets in pregnancy are usually benign.** *Gestational
thrombocytopenia* affects roughly 5–11% of pregnancies, accounts for most low
counts found in pregnancy, and is typically mild. Spontaneous bleeding is rare
above 50, and serious bleeding is very rare in gestational thrombocytopenia at
all. Below 100 usually earns a haematology opinion.

Two practical reasons the count matters beyond the bruise: **an epidural needs a
platelet count**, so it will be checked before delivery regardless; and **low
platelets are one component of HELLP**, a serious late-pregnancy complication
that arrives with pre-eclampsia rather than on its own — which is why the number
gets rechecked in the third trimester, not why a bruise in the first trimester
is alarming.

*Sources: [UT Southwestern — low platelets in pregnancy](https://utswmed.org/medblog/low-platelets-pregnancy/); [Medscape — thrombocytopenia in pregnancy](https://emedicine.medscape.com/article/272867-overview); [Frimley Health NHS — thrombocytopenia in pregnancy](https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/thrombocytopenia-pregnancy). Verified 2026-09-29. Confidence: high.*

## 13. Birth day — dates and signs

The calendar on this screen is computed live from the EDD, so every date
re-derives itself if the dating changes. What follows is the reference behind it.

### How a birth date is classified

These are the official categories, not casual language. "Term" is not one thing,
and the distinctions carry real clinical weight — which is why a planned
caesarean is timed against them.

| Category | Gestational age | What it means |
| --- | --- | --- |
| Preterm | before 37w0d | Early enough to carry added neonatal risk |
| **Early term** | 37w0d – 38w6d | Measurably more respiratory trouble, temperature and glucose instability, NICU admission than full term |
| **Full term** | 39w0d – 40w6d | The lowest-risk window. Where an elective section is timed |
| Late term | 41w0d – 41w6d | Monitoring usually increases |
| Post-term | 42w0d and beyond | Induction usually discussed well before this |

*Source: ACOG / reVITALize gestational age terminology. Verified 2026-09-18. Confidence: high.*

**Only about 1 in 20 babies arrive on the due date itself.** The date is the
midpoint of a distribution, not an appointment. Most first babies arrive after
it.

### The hospital bag, actually packed

The list below is a real one, packed by a couple in BGC for a **24-hour stay
after a vaginal birth**. It is worth having now only so that nothing on it is a
surprise later — the packing itself belongs to about **36 weeks**, and a
caesarean means two to four days, so roughly double the clothes and pads.

**For the baby**

- Tie-side shirts ×5 — tie-side, not over-the-head
- Nappies ×5, **in two brands**, to see which fits
- Swaddle or sleepsack ×2, receiving blanket, lampin ×4
- Bonnet, rubber mat, cotton balls
- Going-home outfit
- Car seat or travel bassinet — **left in the car**, not carried in

**The labour bag** — the one that is nearly all forgotten items

- **Extension cord**, power bank, charger. Hospital sockets are never near the bed
- Headphones and a small speaker, both charged
- **Pen and paper for timing contractions**
- Massage ball, lotion for massage
- Lip balm, mints, hair ties ×3
- Water bottle **with a straw** — you will be lying down
- Something dull to read: a Kindle, a book
- **Food for the birth partner.** Nobody packs this and everybody needs it
- Snacks for you, if allowed: bananas, freeze-dried fruit, gelatin
- **The birth plan, printed.** Doctor's orders, PhilHealth and insurance papers

**For you**

- Nightgown or shirts **with a front opening** — every top has to open for feeding
- Bathrobe, PJs, cycling shorts, soft slippers
- Nursing bras ×2, and cheap or disposable underwear ×2
- **Maternity pads — more than you think.** Two packs is a starting point
- Post-partum binder
- Portable bidet
- Toiletries **decanted into small bottles**
- Going-home outfit — still maternity-sized
- Nipple cream, and the silicone pump if you have one (boil it 2–3 minutes first)

**What to leave at home:** a thermometer, a nasal aspirator and baby bath soap.
The hospital provides all three.

*Source: a friend's July 2022 hospital bag checklist, shared directly. Confidence: high as a record of what they packed.*

### The star sign, and why this one is close

Sun-sign boundaries move by up to a day each year, so they are computed for 2027
rather than taken from a magazine table. Times are Manila.

| Sign | From | Until |
| --- | --- | --- |
| Taurus | 20 April 2027, 16:00 | 21 May 2027, 15:00 |
| **Gemini** | **21 May 2027, 15:00** | 21 June 2027, 23:00 |
| Cancer | 21 June 2027, 23:00 | — |

**The redating flipped this.** On the old due date of 19 May the cub was a
Taurus with two days to spare. The crown-rump length moved the date to **22
May**, which is a day and a half past the boundary — **the due date is now
Gemini**, and no longer by a hair's breadth either way.

It is still not settled, because a due date is a midpoint rather than an
appointment. **Arriving two days early or more makes the cub a Taurus**, and
first babies are more often late than early, so Gemini is the way to bet.

The planned-caesarean windows mostly fall the other way: **37, 38 and 39 weeks
all end before 21 May**, so an elective section at any of them would be a
Taurus. Only the last day of the 39-week window, 21 May, straddles the
boundary — before 15:00 Taurus, after it Gemini.

### The Chinese year

Any date in this range falls in the **Year of the Fire Goat** (丁未, *Ding-Wei*),
which runs from **6 February 2027 to 25 January 2028**. The Heavenly Stem *Ding*
is yin fire; the Earthly Branch *Wei* is the Goat. The Goat is traditionally read
as gentle, artistic and drawn to peace, and fire years are said to warm that into
something more outgoing.

*Source: [ChineseZodiac.com — Chinese New Year 2027](https://chinesezodiac.com/chinese-new-year/2027). Verified 2026-09-18. Confidence: high on the dates and the stem-branch pairing; the character readings are tradition, not prediction.*

### Birthstones and birth flowers

| Month | Stone | Flower |
| --- | --- | --- |
| April | Diamond | Daisy, sweet pea |
| **May** | **Emerald** | **Lily of the valley, hawthorn** |
| June | Pearl, moonstone, alexandrite | Rose, honeysuckle |

*Modern Western birthstone list. Tradition, not fact — and there are older lists that disagree.*

> **Said plainly:** none of this section is medicine and none of it predicts
> anything. It is here because it is a nice thing to wonder about while you wait,
> and because the term classifications at the top genuinely matter when a
> delivery date is being chosen.

---

## 14. Birth plan — caesarean or vaginal

Nothing here needs deciding before about 20 weeks, and most of it settles at 36.
It is written down now so the thinking happens without pressure, and so the
questions exist before anyone is in a room asking for an answer.

### The thing most people get wrong

**This is usually not a free choice, and planning one does not guarantee it.** A
substantial minority of first-time mothers who plan a vaginal birth end up with a
caesarean anyway — position, progress, fetal distress. Some findings decide it
outright.

So the useful question is not *which do I pick*. It is:

1. **What is the default plan?**
2. **What would change it, and who decides in the room?**

The second matters more, because the worst statistical outcome is neither planned
route — it is an **emergency caesarean after a long labour**, which carries more
risk than a planned section or a spontaneous vaginal birth. Much of good planning
is simply not arriving there by drift.

### The comparison, honestly

| | Planned vaginal | Planned caesarean |
| --- | --- | --- |
| Recovery | Days to about 2 weeks | About 6 weeks. It is major abdominal surgery |
| Hospital stay | 1–2 days | 3–4 days |
| Mother's risks | Perineal tearing, pelvic floor injury, incontinence | Infection, haemorrhage, blood clots, more pain, harder early breastfeeding |
| Baby | Lung fluid cleared by the squeeze; microbiome seeded on the way through | More respiratory trouble, markedly so before 39 weeks |
| Predictability | None | A date and a time |
| Cost at Makati Med | ~₱120,000–250,000 | ~₱200,000–400,000 |
| Future pregnancies | Unaffected | The decisive difference — see below |

### The three factors that weigh heaviest here

**1. Dani is 27, and this is her first.** Each caesarean raises the risk of
placenta previa and placenta accreta spectrum in later pregnancies — accreta
being the complication that can cost a uterus. ACOG states that caesarean on
maternal request **is not recommended for anyone planning several children**. If
two or three are wanted, that argues strongly for planning vaginal this time. If
this is likely the only pregnancy, the calculus genuinely shifts.

**2. Know the base rate at the hospital.** Caesarean rates at many Philippine
private hospitals run **above 25%**, against the WHO position that population
benefit plateaus around 10–15%. That is context, not an accusation. **Ask Dra.
Villafria what her own rate is and what her threshold is.** A good obstetrician
answers that without defensiveness, and the answer is informative either way.

**3. What the guidance actually says.** Absent a maternal or fetal indication,
ACOG: *"a plan for vaginal delivery is safe and appropriate and should be
recommended."* They equally honour a request for caesarean after proper
counselling. There is a default, and there is a real choice.

### What will probably decide it, and when it is known

| Finding | When |
| --- | --- |
| Placenta previa | Anomaly scan, ~18–22 weeks |
| Baby's position (breech) | Not settled until ~36 weeks |
| Blood pressure or growth problems | Third trimester |
| Size, and how labour actually progresses | On the day |

### Questions for Dra. Villafria — ask at around 28 weeks

- [ ] What is your caesarean rate, and what is your threshold for calling one?
- [ ] Do you support a vaginal birth if that is what I want?
- [ ] What is your approach if labour is slow — how long before you intervene?
- [ ] What is your policy on induction, and at what point would you raise it?
- [ ] If a section becomes necessary, who decides, and will I be part of that conversation?
- [ ] Can Nico be in theatre for a caesarean? At what point does he come in?
- [ ] What pain relief is available in labour at Makati Med, and is an epidural always available?
- [ ] If I have a caesarean this time, what does that mean for a next pregnancy?
- [ ] What would make you recommend a planned section rather than waiting?

**How she answers the first and the fifth tells you most of what you need.**

### The decision timeline

| When | What happens |
| --- | --- |
| Now – 20 weeks | Nothing to decide. Read this once and set it down. |
| ~20 weeks | Anomaly scan rules placenta previa in or out. |
| ~28 weeks | Ask the questions above. Agree a default plan. |
| ~36 weeks | Position known. The plan is settled here. |
| If elective | **Timed at 39 weeks or later** — see the caesarean windows in section 13. |

### One note for later

If this birth is a caesarean, a vaginal birth next time — VBAC — is often still
possible, and is worth asking about rather than assuming. It is not automatically
closed off.

*Sources: [ACOG Committee Opinion 761 — Cesarean Delivery on Maternal Request](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/01/cesarean-delivery-on-maternal-request); [WHO Statement on Caesarean Section Rates](https://www.who.int/publications/i/item/WHO-RHR-15.02); [ACOG — Avoidance of Nonmedically Indicated Early-Term Deliveries](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/02/avoidance-of-nonmedically-indicated-early-term-deliveries-and-associated-neonatal-morbidities). Verified 2026-09-18. Confidence: high on the guidance; medium on the Philippine private-hospital rate, which is from secondary reporting; costs as per section 9 and low confidence.*

---

## 15. Sleep

> **Right now, at 5 weeks, the single most useful thing on this page:
> you do not have to sleep on your side yet.** The side-sleeping advice applies
> from **28 weeks**. Until then, sleep in whatever position gets you to sleep.
> A great many people spend the first trimester anxious about this unnecessarily.

### Why the first trimester wrecks sleep

It is a genuine paradox: exhausted all day, wide awake at 3am. Four things are
doing it at once.

- **Progesterone has surged.** It is sedating by day, which is the daytime
  exhaustion, and it fragments night sleep.
- **Your kidneys are filtering far more blood.** Night-time bathroom trips start
  in the first trimester, long before the bump presses on anything.
- **Nausea does not keep office hours.** An empty stomach at 4am makes it worse.
- **Your mind has a great deal to do.** Early pregnancy is a lot to hold, and it
  surfaces at night.

None of this means you are doing it wrong. It is the normal shape of weeks 5–13.

### What actually helps, by stage

**First trimester — now until about week 13**

- **Protect the 3am snack.** Plain crackers or dry toast on the bedside table.
  Eating a little when you wake often settles both the nausea and the waking.
- **Front-load fluids.** Drink plenty during the day and taper in the two hours
  before bed. Do not cut back overall — dehydration makes nausea worse.
- **Nap, but before 3pm and under 30 minutes.** Longer or later and it starts
  eating into the night.
- **Caffeine cut-off by early afternoon.** Under 200mg a day anyway, and none
  after about 2pm — its half-life is roughly 5–6 hours, and *longer* in
  pregnancy as metabolism slows.
- **Get up if you have been awake 20 minutes.** Something dull and dim, then
  back. Lying there teaches your body that bed is where you lie awake.

**Second trimester — about 14 to 27 weeks**

Usually the best sleep of the pregnancy. Use it, and build the habits now while
they are easy: a fixed wake time, a dim hour before bed, the bed reserved for
sleeping.

- Start getting used to side-sleeping *before* you need to, so it is not a new
  problem at 28 weeks.
- Heartburn often begins here. Nothing heavy within three hours of bed; raise
  the head of the bed a few inches rather than stacking pillows.

**Third trimester — 28 weeks on**

- **Go to sleep on your side, either side.** See below.
- A pillow between the knees, one under the bump, one behind the back.
- Reflux, leg cramps, restless legs and breathlessness all peak here. Each has
  its own fix — the guide's stretch section covers the cramps.
- Vivid dreams are almost universal and are not a sign of anything.

### The position rule, precisely

From **28 weeks**, go to sleep **on your side**. The evidence is about the
position you *fall asleep in*, not the one you wake in: studies of late
stillbirth found going to sleep on the back carried a meaningfully raised risk,
with odds ratios of roughly 2.5 to 3.7 across the case-control work. The
mechanism is mechanical — lying flat on the back lets the uterus compress the
large vein returning blood to the heart, reducing the blood reaching the
placenta.

Three things this does **not** mean:

- **It does not apply before 28 weeks.** Sleep however you like until then.
- **It does not have to be the left side.** Left is marginally better on
  circulation grounds, but either side is the actual advice, and a rule that is
  too strict to follow helps nobody.
- **Waking on your back is not a failure.** You cannot control what you do
  asleep, and the evidence is about the going-to-sleep position. Roll back onto
  your side and go back to sleep.

*Sources: [Going to sleep in the supine position is a modifiable risk factor for late pregnancy stillbirth (PLOS One)](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0179396); [Maternal sleep position during pregnancy (NCBI Bookshelf)](https://www.ncbi.nlm.nih.gov/books/NBK573947/). Verified 2026-09-19. Confidence: high on the 28-week threshold and the going-to-sleep framing.*

### What is safe to take, and what is not

| | |
| --- | --- |
| **Melatonin** | **Not recommended.** Evidence in pregnancy is thin, and it is not established as an effective insomnia treatment here. Widely sold and widely assumed harmless; neither is a reason. |
| **Antihistamines used as sleep aids** | Ask Dra. Villafria first. Some are used in pregnancy, but this is a conversation, not a pharmacy decision. |
| **Prescription sleeping tablets** | Only on a specialist's advice. |
| **Herbal sleep teas and supplements** | Avoid unless specifically cleared. Unregulated and largely unstudied. |
| **CBT-I** | **The first-line treatment, and it is safe in pregnancy.** Randomised trials, including of app-delivered versions, show it works for pregnancy insomnia — and it may reduce later postpartum depression symptoms. Ask Dra. Villafria for a referral or a reputable app. |

*Sources: [Digital CBT-I for insomnia in pregnancy (JAMA Psychiatry)](https://www.ovid.com/journals/japs/pdf/10.1001/jamapsychiatry.2019.4491~efficacy-of-digital-cognitive-behavioral-therapy-for-the); [Sleeping for Two RCT](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8358257/); [MGH Center for Women's Mental Health on melatonin](https://womensmentalhealth.org/posts/you-asked-is-it-safe-to-take-melatonin-during-pregnancy/). Verified 2026-09-19.*

### Two things to raise with the OB rather than solve alone

**Restless legs.** That crawling, must-move feeling in the legs at night affects
a large minority of pregnancies — and it is **strongly linked to low iron**.
If it starts, that is a specific reason to ask for **ferritin**, not just a
haemoglobin. Treating the iron often treats the legs.

**Exhaustion that the sleep advice does not touch.** First-trimester tiredness
is normal and enormous, so it hides things. An underactive thyroid produces
exactly the same picture — flat, cold, heavy, unrefreshed by sleep — and is
found on a blood test rather than guessed at. Iron is the other one. If the
tiredness is not moving and the sleep itself is not obviously broken, the
answer may not be in this section at all; it may be a number on a lab report.

**Snoring plus daytime sleepiness.** Sleep apnoea becomes more common in
pregnancy, and it is associated with raised blood pressure and gestational
diabetes. If Nico notices you snoring heavily or stopping breathing, that is
worth mentioning — it is treatable and routinely missed.

### On tracking it

A wearable measures sleep well enough to show a trend and badly enough that a
single night's score means very little. Two cautions worth holding:

- **A bad score is not a verdict on your night.** If you feel rested, you were.
- **Watching the number can itself cost you sleep.** There is a recognised
  pattern of anxiety about sleep data making sleep worse. If checking the score
  first thing is making mornings tense, stop checking it.

What a tracker *is* good for is the trend across weeks, and noticing the thing
you would otherwise have missed — a slide that starts when the caffeine crept
back up, or restless legs showing as broken sleep before you consciously
noticed them.

---

## 16. The run-up — help, the care team, and what happens when

Most of what makes the last months calm is arranged in the middle ones. This
section is a real plan, not a generic one: a couple in BGC worked through it for
their first baby and kept the sheet, including who owned each task.

### The order they did it in

Nothing here is due yet. It is here so the timings are known before
they arrive.

**Second trimester — roughly weeks 14 to 27**

- [ ] Sort housing. Whether you are staying put or moving, decide early — they
      renegotiated with their landlord and found the next place in this window,
      and a move gets materially harder later.
- [ ] **Start looking for help.** Finding someone good takes months, not weeks,
      and the best route is usually a relative or referral of someone already
      trusted. Theirs came through family in Bohol.
- [ ] **Book the birthing class.** Theirs ran five Sunday sessions and was
      recommended for around week 26, so it needs booking well before that.
- [ ] Antenatal yoga or a movement class, if you want one.
- [ ] **Hand the baby shower to someone else.** They assigned it, by name, to a
      person who was not the pregnant one.

**Third trimester — roughly weeks 28 to 40**

- [ ] Help starts, and is trained, **before** the baby arrives — not after.
- [ ] Buy the shopping list, **high-priority items only**. Their own hindsight
      says the rest can wait until you know what this baby is like.
- [ ] **Finalise the birth plan.** See the Birth tab.
- [ ] Nursery: the practical part is blackout curtains and a dim lamp, not the
      decorating.
- [ ] Pack the hospital bag, around 36 weeks.
- [ ] Baby shower.

**Fourth trimester — the first three months after**

They named it, which is the useful part. The weeks after the birth are a stage
with its own needs, not an aftermath, and they planned for it in advance rather
than improvising.

### Choosing a paediatrician before you need one

**This is chosen before the birth, not after.** The baby needs a first check
within days of coming home, and a name and number you already trust is worth a
great deal at 2am in week one.

What their notes actually valued, which is worth copying as a question list:

- **Do they reply to messages?** The single most-repeated praise in their sheet
  was about responsiveness — one paediatrician was described as answering "even
  in the wee hours."
- **House calls, or drive-through visits?**
- **Is the secretary good at scheduling, and do they remind you about vaccines?**
- **How is the baby book kept** — do they record the actual brand of each vaccine
  given?
- **Are they calm with an anxious parent?** Their words, about one doctor: a
  "steady calmness that always appeases even the most panicky mom."
- **Are they light-handed giving injections?**
- **Which insurance do they take?** They tracked Intellicare coverage per doctor.

Paediatricians they had shortlisted, at **Makati Med** and **St. Luke's BGC** —
their opinions, not a recommendation, and contact details are in their own sheet
rather than reproduced here:

| Doctor | Where | What they said |
| --- | --- | --- |
| Dr. Jose Enrique Clemente | Makati Med, Rm 349; also St. Luke's BGC | Clinic and drive-through visits, reachable, very organised baby books, patient, calm with anxious parents |
| Dr. Romeo "Ome" Nugiud | St. Luke's BGC, Rm 507 | Does house calls, replies at any hour, good scheduling, light-handed with vaccines |
| Dr. Cricket Palanca-Cheng | St. Luke's BGC | By appointment only |

They also kept two **lactation consultants** on the list, one at Makati Med.
Worth having a name before the birth rather than searching for one on day three,
when latch problems actually show up.

### What help really costs

A yaya's salary is not what a yaya costs. **The calculator at the top of this
screen does the arithmetic** — change the salary and it shows the real monthly
and annual figure. Its defaults come from this sheet.

Their fully-loaded budget, built in 2022 on a **₱10,000 base**, came to about
**₱12,020 a month in cash** and **₱159,323 over the year** — **1.33× the
salary** — because of everything stacked around it:

| On top of the base salary | Their monthly figure |
| --- | --- |
| 13th month pay (one month, spread) | ₱833 |
| SSS — employer and employee share | ₱970 |
| PhilHealth — both shares | ₱400 |
| Pag-IBIG — both shares | ₱200 |
| Toiletries and supplies | ₱250 |
| Medical allowance | ₱200 |
| Travel allowance | ₱250 |
| Five paid leave days, spread | ₱174 |

Plus **one-off costs at the start**: health screening (~₱1,000), travel to
Manila if they come from the provinces (~₱2,500), and a starter pack — shampoo,
soap, toothbrush, toothpaste, tissue, bath towel, slippers, blanket, two
pillows, and a basic phone.

**The current legal floor is higher than their 2022 base.** The NCR minimum for
a kasambahay is reported as **₱7,800 a month**, effective 7 February 2026 under
Wage Order NCR-DW-06. Their ₱10,000 was above it then and is above it now, which
is roughly the level a yaya for a newborn in BGC or Makati commands.

**What the law requires** — the Batas Kasambahay, RA 10361:

- **Registration with SSS, PhilHealth and Pag-IBIG** is the employer's job, not
  the worker's.
- If the wage is **below ₱5,000 a month, the employer pays the whole
  contribution.** At ₱5,000 and above the statute provides for the kasambahay to
  pay their share — though sources disagree on how that is applied in practice,
  and their sheet simply budgeted **both** shares as an employer cost. That is
  the safer way to plan: budget for both, and be pleasantly wrong.
- **A day off every week**, and daily rest.
- **Five days of paid leave after a year** of service.
- **13th month pay.**
- A written contract, and the papers to go with it: NBI clearance, barangay
  clearance, a government ID, and ID photographs.

**Get the registrations done in the first week.** Their plan had SSS, PhilHealth
and Pag-IBIG all registered within three days of arrival, alongside the health
check and NBI clearance — done as a block, before the routine sets in.

> **These are 2022 figures for everything except the minimum wage, and the
> statutory rates change.** Contribution tables in particular are revised
> regularly. Confirm current SSS, PhilHealth and Pag-IBIG household-employer
> rates before budgeting, and get the contract right — this is an employment
> relationship with legal obligations, not an informal arrangement.

### Classes, for much later

Nothing here starts before the baby is a few months old, but they are listed
because the good ones book up:

| Type | Starts from | Where they looked |
| --- | --- | --- |
| Music | 0 months | Kindermusik |
| Baby gym / parent-and-child | 4 months | The Little Gym |
| Pre-swimming | 6 months | Bert Lozada Swim School, Ace Water Spa |

*Sources: a friend's 2022 planning sheet, shared directly (high confidence as a record of what they did, low for peso figures). Kasambahay wage and statutory duties from secondary reporting — [NCR kasambahay wage order](https://sweldoph.com/news/ncr-kasambahay-7800-2026), [RA 10361 employer guide](https://sweldoph.com/guides/kasambahay-law) — because the egress policy blocks Philippine government sites. Confidence: medium. Verified 2026-09-22.*

---

## 17. Weight, and what the range actually means

### In the first trimester, the number means almost nothing

Expected gain in the whole first trimester is **0.5 to 2kg** — across thirteen
weeks. That is less than the swing between a Tuesday morning and a Friday
evening on the same scale. Anything you weigh this month is noise.

**Plenty of people lose weight in the first trimester**, because nausea makes
food difficult and nothing stays appealing. That is not a problem in itself and
does not mean the baby is going short. The baby is the size of a sesame seed;
its demands are trivial compared to what your own body is already doing. If you
are losing steadily, or cannot keep anything down for 24 hours, that is worth a
call — otherwise it is just the first trimester.

**The tracker is here for later.** The number starts meaning something from
about week 14, when gain becomes steady and a trend over weeks — never a single
morning — is the thing to look at.

### Where the range comes from

The bands are the **Institute of Medicine's 2009 guidance**, set by
pre-pregnancy BMI, for a single baby. They exist because both ends carry risk:
gaining very little is associated with smaller babies and preterm birth, gaining
a great deal with a larger baby, a harder delivery and weight that stays
afterwards.

| Pre-pregnancy BMI | Total gain | Weekly, from week 14 |
| --- | --- | --- |
| Under 18.5 | 12.5 – 18 kg | 0.44 – 0.58 kg |
| 18.5 – 24.9 | 11.5 – 16 kg | 0.35 – 0.50 kg |
| 25 – 29.9 | 7 – 11.5 kg | 0.23 – 0.33 kg |
| 30 and above | 5 – 9 kg | 0.17 – 0.27 kg |

First-trimester gain of **0.5 – 2kg** applies to every band.

### Your gain, week by week

**5ft 3in, 110lb before pregnancy — BMI 19.5.** That is the **18.5–24.9** band.
**Total gain target: 25 – 35lb, finishing at 136 – 146lb.**

**Pounds are the headline column because that is how Dani thinks about it.
Kilos are alongside, because every clinic in Manila will weigh in kilos** — the
Weight tab has a lb/kg switch, and whichever is picked there sticks.

**One thing the starting number is worth noticing for.** 19.5 is in the **lower
half** of the healthy band — the underweight line at this height is 105lb, so
there is about 5lb between the starting weight and it. That does not change the
band or the target. It does mean **of the two ways to miss, gaining too little
is the one worth watching**, and it is the one nobody ever comments on.

| Week | Date | Scale (lb) | (kg) | |
| --- | --- | --- | --- | --- |
| **14** | 21 Nov **← you** | **112 – 116** | 50.9 – 52.5 |  |
| **15** | 28 Nov | **113 – 117** | 51.3 – 53.0 |  |
| **16** | 5 Dec | **114 – 118** | 51.7 – 53.6 |  |
| **17** | 12 Dec | **115 – 119** | 52.1 – 54.1 |  |
| **18** | 19 Dec | **116 – 120** | 52.5 – 54.6 |  |
| **19** | 26 Dec | **117 – 121** | 52.9 – 55.1 |  |
| **20** | 2 Jan | **118 – 123** | 53.4 – 55.6 | Halfway |
| **21** | 9 Jan | **119 – 124** | 53.8 – 56.1 |  |
| **22** | 16 Jan | **119 – 125** | 54.2 – 56.7 |  |
| **23** | 23 Jan | **120 – 126** | 54.6 – 57.2 |  |
| **24** | 30 Jan | **121 – 127** | 55.0 – 57.7 |  |
| **25** | 6 Feb | **122 – 128** | 55.4 – 58.2 |  |
| **26** | 13 Feb | **123 – 130** | 55.8 – 58.7 |  |
| **27** | 20 Feb | **124 – 131** | 56.2 – 59.3 |  |
| **28** | 27 Feb | **125 – 132** | 56.6 – 59.8 | Third tri |
| **29** | 6 Mar | **126 – 133** | 57.0 – 60.3 |  |
| **30** | 13 Mar | **127 – 134** | 57.4 – 60.8 |  |
| **31** | 20 Mar | **128 – 135** | 57.8 – 61.3 |  |
| **32** | 27 Mar | **128 – 136** | 58.2 – 61.9 |  |
| **33** | 3 Apr | **129 – 138** | 58.6 – 62.4 |  |
| **34** | 10 Apr | **130 – 139** | 59.1 – 62.9 |  |
| **35** | 17 Apr | **131 – 140** | 59.5 – 63.4 |  |
| **36** | 24 Apr | **132 – 141** | 59.9 – 63.9 |  |
| **37** | 1 May | **133 – 142** | 60.3 – 64.4 |  |
| **38** | 8 May | **134 – 143** | 60.7 – 65.0 |  |
| **39** | 15 May | **135 – 144** | 61.1 – 65.5 |  |
| **40** | 22 May | **136 – 146** | 61.5 – 66.0 | Due |

**The rule behind the table: about a pound a week, every week, from now to the
end.** Properly, 0.8 – 1.1lb; a pound is near enough to hold in your head.

#### How to actually use it

- **These are morning weights.** After the loo, before breakfast, minimal
  clothes. **You are typically 2–4lb heavier at night** — food and fluid still
  in transit — and that swing is larger than a month of pregnancy gain at a
  pound a week. An evening 117 is probably a morning 114. **Pick morning and
  never move**: the band is only 4lb wide, so the time of day alone can walk you
  from one end of it to the other.
- **Clinic weights are a separate series.** Taken at whatever hour the
  appointment falls, fully dressed, so usually **1–3lb higher**. Compare clinic
  readings to previous clinic readings, never to the ones from home.
- **Read the trend over three or four weeks, never a single reading.**
- **The range is wide on purpose.** At 20 weeks it spans 118 – 123lb, a 5lb
  window. Anywhere inside is the target; the middle is not better than the edge.
- **Gain is not smooth.** A fortnight of nothing then two pounds is ordinary.
- **The Weight tab already knows these figures** — 160cm and 50kg are built in,
  so logging a weight checks it against this table automatically. Changing them
  in the app overrides what is here, and that change sticks.

#### Where the schedule comes from

Each band starts from the same **1 – 4.4lb first-trimester allowance** at 13
weeks and runs in a straight line to its IOM 2009 total at 40 weeks.

| Pre-pregnancy BMI | Total gain | Weekly from week 14 |
| --- | --- | --- |
| Under 18.5 | 28 – 40lb | 1.0 – 1.3lb |
| **18.5 – 24.9 — yours** | **25 – 35lb** | **0.8 – 1.1lb** |
| 25 – 29.9 | 15 – 25lb | 0.5 – 0.7lb |
| 30 and above | 11 – 20lb | 0.4 – 0.6lb |

The derived weekly rates reproduce the IOM's published ones almost exactly,
which is the check that the arithmetic holds. **One gap:** for this band the
derived low end works out slightly above what the IOM publishes, because their
total range and rate range are not perfectly consistent. **Given the starting
BMI, use the lower figure — the more generous low end is the safer one here.**

*Dates computed from the 22 May 2027 due date and will move if it does. Bands from IOM 2009, singleton pregnancies; pounds converted at 2.2046 lb/kg. Verified 2026-11-21. Confidence: high on the band, the targets and the dates; the week-by-week interpolation is the standard linear assumption, not a separately published table.*

### How to read it, and how not to

**It is a range, not a target.** There is no prize for landing in the middle,
and the edges are not a line you fail by crossing. It was written to inform a
conversation with your OB, and that is all it does here.

**Weigh in at most once a week, at the same time of day.** Day-to-day weight
moves a kilo or more on fluid alone — salt, heat, how much water you have drunk,
where you are in your bowel habits. A daily number measures the noise, not the
trend. Manila heat makes this worse, not better.

**One reading outside the range is not a finding.** Three or four in a row
heading the same way is a thing to mention at an appointment.

**Do not diet, at any point.** Restricting intake to control gain is not
recommended in pregnancy at any stage or any starting BMI. If gain is a concern,
it belongs in a conversation with Dra. Villafria — who can see the whole picture
— and not in a calorie deficit worked out alone.

**If this number starts to occupy you**, that is worth saying out loud to
someone. Pregnancy puts weight on a chart for nine months, and for anyone who
has had a difficult relationship with the scale that is genuinely hard. You are
allowed to hand the weighing to the clinic and not do it at home at all — the
tracker is optional, and skipping it costs nothing clinically.

### What the gain is actually made of, at term

Most of it is not fat, which is worth knowing when the total sounds large:

| | Roughly |
| --- | --- |
| Baby | 3.0 – 3.5 kg |
| Placenta | 0.6 kg |
| Amniotic fluid | 0.8 kg |
| Larger uterus | 0.9 kg |
| Breast tissue | 0.4 kg |
| Extra blood | 1.2 kg |
| Extra fluid in tissue | 1.2 kg |
| Fat stores, for feeding | 2.5 – 3.5 kg |

*Source: Institute of Medicine / National Research Council, "Weight Gain During Pregnancy: Reexamining the Guidelines" (2009); ACOG guidance on nutrition and weight in pregnancy. Verified 2026-09-22. Confidence: high.*
