# Medical check-up log

Every appointment, scan and result, in one place. Seeds a `checkups` table:
`date`, `week`, `type`, `provider`, `findings`, `impression`, `actions`, `next`.

**Why keep this.** Pregnancy care is a series of measurements that only mean
something next to the previous ones. A blood pressure is a number; a blood
pressure beside the booking reading is information. Same for weight, fundal
height, and every scan.

> General information, not medical advice. Dra. Villafria's reading of these
> results is the one that counts. In an emergency, go to the Makati Med ER.

---

## Vitals

Everything measured so far, in plain words. Each row says what the test actually
looks at, not just what the lab called it. Status is written as a word — `good`,
`watch`, `pending` or `urgent` — and never signalled by colour alone.

**If a term here is unfamiliar, it is in the glossary at the end of this file.**

| Vital | What it actually is | Value | Normal is | Status | Measured |
| --- | --- | --- | --- | --- | --- |
| Blood pressure | How hard blood pushes on your artery walls | 120/70 mmHg | Under 140/90 | good | 2026-09-18 |
| HbA1c | Your average blood sugar over the last 2–3 months | 5.2 % | Under 5.7 % | good | 2026-09-18 |
| Urine protein | Protein leaking into urine — the pre-eclampsia warning sign | Negative | Negative | good | 2026-09-18 |
| Urine glucose | Sugar spilling into urine, which can point to diabetes | Negative | Negative | good | 2026-09-18 |
| Urine ketones | A sign the body is burning fat because it is short of food or fluid | Negative | Negative | good | 2026-09-18 |
| Nitrites | A chemical made by the bacteria that cause bladder infections | Negative | Negative | good | 2026-09-18 |
| Leucocyte esterase | A sign white blood cells are in the urine, fighting infection | Negative | Negative | good | 2026-09-18 |
| Urine blood | Blood in the urine | Negative | Negative | good | 2026-09-18 |
| Bacteria | How many bacteria were seen under the microscope | 10 /HPF | 0–50 per view | good | 2026-09-18 |
| Urine specific gravity | How concentrated your urine is — how much water is in it | 1.002 | 1.015–1.025 | watch | 2026-09-18 |
| Rubella IgG | Whether you are immune to German measles | Reactive, 219 | Reactive means immune | good | 2026-09-18 |
| HBsAg | Whether you currently have hepatitis B | Nonreactive | Nonreactive means no | good | 2026-09-18 |
| Anti-HBs | Whether your hepatitis B vaccination is still protecting you | Reactive, 288 | Above 10 is protective | good | 2026-09-18 |
| Anti-HCV | Whether you have hepatitis C | Nonreactive | Nonreactive means no | good | 2026-09-18 |
| RPR | The syphilis test | Nonreactive | Nonreactive means no | good | 2026-09-18 |
| Pap smear | Checks the cervix for abnormal cells | NILM | No abnormal cells | good | 2026-09-05 |
| Haemoglobin | The part of blood that carries oxygen — low means anaemia | 13.5 g/dL | 12.3–16.0 | good | 2026-09-18 |
| Haematocrit | What share of your blood is red cells | 41.1 % | 35.9–48.0 | good | 2026-09-18 |
| MCV | The average size of a red cell — small points to low iron | 88 fL | 80–96 | good | 2026-09-18 |
| MCH | How much haemoglobin sits in an average red cell | 29 pg | 27.5–33.2 | good | 2026-09-18 |
| RDW | How much red cell sizes vary — rises early in iron deficiency | 12.3 % | 11.6–14.6 | good | 2026-09-18 |
| MCHC | Haemoglobin packed into a red cell. Calculated, not measured | 32.8 % | 33.4–35.5 | watch | 2026-09-18 |
| Ferritin | Your iron *stores* — runs low long before haemoglobin drops | — | Above 30 ng/mL | pending | not ordered |
| Platelets | The cells that let blood clot | 209,000 /µL | 150,000–450,000 | good | 2026-09-18 |
| White cells | The infection-fighting cells, also on the CBC | 5.91 ×10³/µL | 4.40–11.00 | good | 2026-09-18 |
| Fasting blood sugar | Blood sugar after not eating overnight | 76 mg/dL | 74–99 | good | 2026-09-18 |
| TSH | The pituitary's signal to the thyroid — the main thyroid number | **5.13 uIU/mL** | 0.27–4.20, and under 4.0 in pregnancy | urgent | 2026-09-18 |
| Total T4 | The thyroid hormone itself. *Total*, not free — see note | 10.06 ug/dL | 5.15–14.12 | good | 2026-09-18 |
| Total T3 | The other thyroid hormone | 1.11 ug/dL | 0.85–2.02 | good | 2026-09-18 |
| Vitamin D (25-OH) | Your vitamin D stores | 29.6 ng/mL | 30.0 or above is sufficient | watch | 2026-09-18 |
| Blood type & Rh | Your blood group, and whether you are Rh positive or negative | — | Needed by 28 weeks | pending | not ordered |
| HIV screen | Standard test offered to everyone in pregnancy | Nonreactive, 0.31 S/CO | Below 1.0 is negative | good | 2026-09-18 |
| **Blood type** | Needed for the anti-D decision and for delivery | **Rh positive** | no anti-D required | ok | given 2026-12-03 |
| Pre-pregnancy weight | Your starting weight, used to work out healthy gain | **50 kg / 110 lb** | BMI 19.5 — normal, lower half. Target 136–146lb (61.5–66kg) at 40 weeks | ok | given 2026-11-21 |
| Height | Used with weight to work out BMI | **160 cm / 5ft 3in** | normal | ok | given 2026-11-21 |
| Sugar test (OGTT) | The proper test for pregnancy diabetes — a sweet drink, then bloods | — | Due 24–28 weeks | pending | 2027-01-27 – 2027-02-24 |

### The one flagged `watch`, and why it is not a problem

**Urine specific gravity 1.002** is below the 1.015–1.025 reference, which means
only that the sample was very dilute — she was well hydrated when she gave it.
It is not a finding in its own right. The single caveat is that a very dilute
sample is slightly less sensitive, so a faint trace of protein or bacteria could
in principle be missed. Not a reason to repeat it on its own.

### Blood sugar, in more detail

**HbA1c 5.2 % is normal with room to spare.** It reflects average blood glucose
over roughly the preceding two to three months, and 5.2 % corresponds to an
average of about **103 mg/dL (5.7 mmol/L)**. The thresholds: under 5.7 % is
normal, 5.7–6.4 % marks increased risk, and 6.5 % or above is the diagnostic
range. The negative urine glucose agrees with it.

Two things worth understanding about this number:

- **HbA1c normally runs *lower* in pregnancy**, because red cells turn over
  faster and plasma volume expands. So a normal result early on is expected
  rather than remarkable — which is fine. It is a baseline, not an achievement.
- **It does not screen for gestational diabetes, and a normal result does not
  let anyone skip the OGTT.** Early-pregnancy HbA1c is there to catch
  *pre-existing* diabetes that had gone unnoticed. Gestational diabetes develops
  later, driven by placental hormones, and is diagnosed by the **oral glucose
  tolerance test at 24–28 weeks — 27 January to 24 February 2027.**

What this result does buy is interpretive power later. Starting from a normal
HbA1c means that if the OGTT is ever abnormal, it is genuinely gestational,
rather than something pre-existing finally being noticed.

*Sources: American Diabetes Association HbA1c thresholds, as printed on the Makati Med report; eAG conversion from the ADAG study (eAG mg/dL = 28.7 × A1c − 46.7). Verified 2026-09-19. Confidence: high.*

---

## Medications

As prescribed on 2 October 2026. **Two names below could not be verified and are
recorded as heard, not as fact** — automatic note-takers mis-hear drug names
routinely, and a drug name is not a thing to guess at.

| What | Dose | For | Confidence |
| --- | --- | --- | --- |
| **Levothyroxine (TFOUR)** | Prescribed 50mcg daily; **actually taken 3× a week** (~21mcg/day equivalent) | The TSH of 5.13 | **High** — prescription in hand, Dr. Ang-Golangco, 31 Oct. **The prescriber has not been told the real schedule.** Keep 4 hours clear of the prenatal |
| **Dydrogesterone** | As prescribed, until 12 weeks | Progesterone support across the luteoplacental shift | **High** — a standard, well-established choice in early pregnancy |
| **Folic acid** | 400–600mcg daily, six more weeks | Neural tube; the tube closes around week 6 | High |
| **Prenatal vitamin** | Daily — switching to a smaller tablet | Iron, vitamin D, iodine, B12 | **Prescribed 2 Oct and not currently being taken** — see the action list |
| "Lapas" | One tablet twice daily, for circulation | — | **Unverified.** No medicine of that name identified |
| "Quadrocol" | Continue as prescribed | — | **Unverified.** No medicine of that name identified |

**On the two unverified ones.** The names as transcribed do not match anything
identifiable, which almost certainly means the note-taker misheard rather than
that anything is wrong with the prescription. They are left exactly as heard
rather than corrected to a plausible guess, because a guessed drug name is worse
than an obvious gap.

**To close this: photograph the boxes, or the written prescription.** Thirty
seconds, and it settles both names, both doses, and what each is actually for.

**Nothing here should be started, stopped or substituted on the strength of this
table.** It is a record of what was said, kept so the questions are ready at the
next visit.

---

## Action steps

Everything outstanding from the tests so far, in the order it needs doing.
Rendered on the home screen, because a dated to-do buried three taps deep is a
to-do that does not happen.

### Do now

- [x] **~~Settle the due date.~~ Done — 27 November.** The chart header now
      reads **LMP 15 August, EDC 22 May 2027**, and puts her at 14w6d, matching
      the handbook to the day. The LMP was corrected to her own recollection of
      the 15th. The 14 May date is gone.
- [x] **~~Book the NT scan.~~ Window closed 20 November without one.** **Little
      was lost.** Its main job — screening for Down syndrome — had already been
      done far better by the NIPT on a 17.5% fetal fraction. Its residual value
      was cardiac, and the **27 November scan reported a normal 4-chamber heart
      view**. The detailed cardiac assessment comes at the anomaly scan,
      19 December to 16 January, which is now the one to protect.
- [x] **~~Book the endocrinologist.~~ Done — Dr. Nerissa Ang-Golangco, 31
      October.** Levothyroxine (TFOUR) 50mcg daily started. The referral was
      recorded as "Dr. Capellan" in the 2 October notes; the prescription gives
      the real name.
- [ ] **Book the TSH for around 29 November — four weeks after starting.**
      **Ask for TSH and free T4 together**, plus TPO antibodies if they were not
      drawn on 31 October. **Do not take the tablet before the draw.** Then
      **27 December** (19w1d, holiday week — book that one early), and at least
      once around **13 March** (30 weeks). Any dose change restarts the
      four-week clock. Target is **below 2.5**, which is an aim rather than a
      threshold. **No result here says "stop"** — while the tablet is being
      taken the TSH measures the dose, not the thyroid; a low number means the
      dose comes down. **The stop decision is postpartum**, on a test taken off
      the tablet at about six weeks. *From the 31 Oct prescription.*
- [x] **~~TPO antibodies.~~ Done 27 November — NEGATIVE.** Not autoimmune. The
      tablet is very likely temporary and usually stopped after delivery, with a
      recheck at about six weeks postpartum.
- [x] **~~Free T4.~~ Done 27 November — 1.23, normal.** Rules out
      over-treatment.
- [x] **~~Repeat TSH.~~ Done 27 November — 2.400, normal**, down from 5.13.
      Below both the 4.0 limit and the 2.5 target.
- [ ] **Tell Dr. Ang-Golangco the tablet is taken 3× a week, not daily.** One
      sentence at the next consult. **She is reading 2.400 as a 50mcg-daily
      number**, and it is really a ~21mcg/day one — 43% of what she prescribed.
      **The risk is over-replacement, not under:** if the schedule were
      "corrected" to daily, intake rises 2.3-fold and a TSH already at 2.400
      could drop below range. She may formalise it as 25mcg daily, or leave it
      — but only with the real figure. **Change nothing unilaterally either
      way**, and keep the same three days so the next TSH is interpretable.
- [ ] **Next thyroid bloods: the week after Christmas**, before midgestation on
      2 January. Then at least once around 30 weeks (13 March). **Note the draw
      was at 14w6d, the tail of the hCG dip** — TSH tends to climb as hCG falls,
      so 2.400 is a good number rather than a finished one.
      is the test that says whether the tablet is for this pregnancy or for
      good: TPO positive means autoimmune and long-term, TPO negative means it
      is often stopped after delivery. If they were not drawn, request them with
      the November TSH — one draw, three tests.
- [x] **~~The anomaly scan.~~ Done — 23 December, at 18w5d.** Five days after
      the window opened and three weeks before the slot being considered.
      **All twelve structures normal, placenta high-lying and clear of the
      cervix, weight appropriate for dates.** One thing left over from it:
      **ask whether the cardiac outflow tracts were examined**, since the form
      itemises only the four-chamber view.
- [ ] **Ask when the next appointment is, and write it down.** The four-month
      note in the 2 October transcript was indeed a slip — the follow-up
      happened on **30 October, four weeks out, as it should have.** With the
      anomaly scan behind her the next fixed thing is the **OGTT at 24 to 28
      weeks, which is 29 January to 26 February** — book it at the front of
      that window, not the back, because a failed one-hour screen needs a
      three-hour confirmatory test and that needs its own appointment.
- [ ] **Photograph the medicine boxes or the written prescription — this week.**
      Two items ("Lapas", "Quadrocol") could not be matched to any known
      medicine. Likely misheard names, and thirty seconds settles it. **One was
      described as being "for circulation", and the bleed is now on the scan
      twice** — that phrase covers everything from a vitamin to something that
      affects clotting, so naming it has stopped being housekeeping. It may be
      entirely deliberate. **Nothing should be stopped over this**; the point is
      to be able to name it when asked. **The other may be iron** — several
      common Philippine hematinics would fit those garbled names, and with no
      prenatal being taken it matters whether any iron is coming in at all.
- [x] **~~Decide on NIPT.~~ Done — drawn 31 October, all clear 11 November.**
      Premium panel taken. Trisomies, sex chromosomes and the 108-syndrome
      microdeletion screen all **Low Risk**, on an excellent sample (fetal
      fraction 17.5%). See the 11 Nov entry.
- [ ] **Get HMO coverage in writing before the draw** — a Letter of
      Authorisation, not a verbal yes at a clinic desk. Screening and genetic
      tests are commonly excluded from Philippine HMO plans. Ask which tier is
      covered, whether there is a cap, whether pre-approval is needed and
      whether this laboratory is accredited. **If covered, also ask the lab
      whether the report can be limited** to the trisomies and sex chromosomes.
- [ ] **Request the work-from-home arrangement formally.** Dra. Villafria
      recommended it; two days a week in the office at present.
- [ ] **The TSH of 5.13 — the detail for Dr. Ang-Golangco.** Every other result is
      normal and the 2 October scan was good, which leaves this as the only
      outstanding question in the pregnancy. Ask for **TPO antibodies, free T4
      and a repeat TSH** — one draw, three tests. If it was already raised at
      the 2 October visit, note what she said and tick this off.
      *From Lab 26596449 page 2.*
- [ ] **Folic acid — continue, six more weeks.** Dra. Villafria's instruction on
      2 October. The neural tube has now closed; this carries on through the
      period where it still counts.

### Ask Dra. Villafria

- [ ] **When does the progesterone stop?** Dydrogesterone was prescribed
      "until 12 weeks". On 22 May dating that is **around 14 November**; on the
      scan's 14 May dating it would be **about a week ago**. So this one hangs
      on the due-date question above — worth asking in the same breath, and
      **not a thing to stop or carry on alone.**
- [ ] **The small bleed is on the scan again — ask about activity.** 0.1 mL on
      30 October, against 0.082 mL six weeks earlier: essentially unchanged, and
      tiny. Not a reason to change anything by itself, but it is now documented
      twice, so the activity guidance from 2 October is worth re-confirming
      rather than assumed to still hold. *From the 30 Oct scan.*
- [ ] **Ferritin, as a separate request.** The CBC has now arrived and the
      haemoglobin is normal at 13.5, so this is no longer about anaemia — it is
      a stock-check. Haemoglobin shows whether the tank has run dry; ferritin
      shows how much is left in it, and a first-trimester haemoglobin catches
      only about 30% of people whose stores are already low. Demand climbs
      steeply from the second trimester, so knowing now is worth more than
      knowing at 32 weeks. It is not part of a standard panel, so it has to be
      asked for by name.
- [ ] **Start the prenatal vitamin.** Prescribed on 2 October and not being
      taken — folic acid alone is what has been running since. One tablet covers
      **iron, vitamin D and iodine** together, and all three are currently
      uncovered: iron with second-trimester demand about to climb, vitamin D
      measured at 29.6 against a cutoff of 30, and iodine with the thyroid still
      open. If the tablet is hard to swallow, that is the thing to solve — ask
      for a smaller one or a different form rather than skipping it.
      **Now that levothyroxine has started, timing matters:** the prenatal's
      iron and calcium block it, so keep the two **four hours apart.** The
      simplest arrangement is levothyroxine at night and the prenatal in the
      morning.
- [ ] **Ask Dr. Ang-Golangco about iodine specifically.** It is raw material for
      thyroid hormone and the baby has none of its own until about week 12 — but
      too much iodine can suppress a thyroid, so with a TSH of 5.13 this is his
      call, not a gap to fill alone.
- [ ] **Vitamin D at 29.6, against a cutoff of 30.** Borderline rather than
      deficient. Ask whether the prenatal vitamin already covers it or whether a
      separate supplement is worth adding. Least urgent thing on the list.
- [ ] **The Pap inflammation note.** Common and non-specific beside a normal
      result, but worth raising once. *From the 4–5 Sept Pap.*

### Chase from the lab

- [x] **~~Blood type and Rh.~~ Done — Rh POSITIVE.** **This closes the anti-D
      question for good.** Anti-D at 28 weeks exists to stop an Rh-negative
      mother reacting to an Rh-positive baby; being positive herself, there is
      nothing to prevent. **No anti-D in this pregnancy, and none after the
      birth.** The 27 February date comes off the calendar.
- [ ] **Varicella IgG — also never ordered.** Whether you are immune to
      chickenpox. Often skipped where someone clearly had it as a child, so ask
      whether that was the reasoning rather than assuming it was an oversight.

### Already settled — no action

Rubella immune. Hepatitis B immune and not infected. Hepatitis C negative.
Syphilis screen negative. **HIV screen nonreactive.** HbA1c 5.2% and **fasting
glucose 76** — both normal. Urine clean, no protein. Pap normal. Blood pressure
120/70. **CBC normal — haemoglobin 13.5, platelets 209,000, white cells 5.91,
differential normal.** Not anaemic, and clotting cells in range. **T3 and T4
normal.**

**All twelve ordered tests are now in hand.** Eleven are normal or better. The
TSH is the one exception, and it is at the top of this list.

**From the 2 October scan and consultation:** heartbeat at 128 bpm, dating
settled at 22 May 2027 by crown-rump length, **subchorionic hemorrhage
resolved**, cervix long and closed. **Progesterone support prescribed** until
12 weeks. Activity guidance given. The bleed question, the activity question,
the progesterone question and the due-date question are all now answered.

**Fatigue, cramps and white discharge were all raised and all called normal** —
which matches what this handbook has been saying about each of them.

**From the 30 October scan:** heart rate **163 bpm**, normal fluid, a live baby
and nothing structurally flagged. **The reported 46 g at the 56th percentile is
not usable** — the weight formula does not work at this size, as the entry
explains — but nothing in the real good news rests on it. **Two things came out of it
rather than being closed by it:** the eight-day dating disagreement, and the NT
scan that was not measured and now has a three-week window. Both are at the top
of the list above.

---

## 23 December 2026 — The anomaly scan · 18w5d · **all twelve normal, placenta clear of the cervix**

**Plain:** The big scan is done and everything they checked was normal. The placenta sits high and away from the exit, which is the other thing this scan exists to rule out.

**Makati Medical Center**, Section of Maternal & Fetal Medicine, 10:16 am.
Scanned by **Dra. Geraldine P. Mendoza, FPOGS, FPSUOG** — an ultrasound
subspecialist, not a general sonographer. Attending: Dra. Villafria.

**This is the scan the whole second trimester was pointing at**, and it came
three weeks earlier than the 15 January slot that was being considered.

### The survey — twelve structures, twelve normals

| | | | |
| --- | --- | --- | --- |
| Lateral ventricles ✓ | Cerebellum ✓ | Posterior fossa ✓ | Face ✓ |
| 4-chamber heart ✓ | Stomach ✓ | Kidneys ✓ | Urinary bladder ✓ |
| **3-vessel cord ✓** | Cord insertion ✓ | Spine ✓ | Extremities ✓ |

Nothing marked abnormal. Nothing marked non-visualised. **Both "Other Findings"
and "Suggestions" were left blank**, which on a subspecialist's report means
there was nothing to add and nothing to come back for.

**Two of those carry more weight than they look.** A **three-vessel cord** is
worth naming because the alternative — a single umbilical artery, about 1% of
pregnancies — travels with other anomalies often enough to change the workup.
And a normal **cord insertion** rules out the velamentous and marginal
insertions that cause trouble in the third trimester.

### The dating now agrees to the day

| | The chart | The app |
| --- | --- | --- |
| LMP | **14 August 2026** | 14 August 2026 |
| EDC | **21 May 2027** | 21 May 2027 |
| Age of gestation | **18w5d** | 18w5d |

The 21 May change made on 10 December was not a preference after all — the
clinic's own chart had moved to the same date. The two now match exactly.

### The biometry, and why the spread is not a finding

| | Measurement | Measures as | Percentile |
| --- | --- | --- | --- |
| Biparietal diameter | 4.4 cm | 19w3d | **82%** |
| Head circumference | 16.1 cm | 18w6d | 52% |
| Abdominal circumference | 13.0 cm | 18w4d | 40% |
| **Femur length** | **2.5 cm** | **17w6d** | **14%** |

**Average ultrasound age: 18w4d. Dating age: 18w5d. One day apart.** That is the
number that matters, and it is the one the four measurements were taken to
produce.

**Three reasons the spread is ordinary:**

**The composite is what is measured; the parts are noisy.** Four measurements,
each taken once, each with its own error and its own reference curve. An eleven
day spread between the largest and smallest is unremarkable at this gestation.

**The head numbers disagree because of shape, not size.** Biparietal diameter
measures the width across; head circumference measures the whole outline. A high
BPD against a mid HC describes a rounder, wider head. **HC is the more reliable
of the two precisely because it does not depend on shape**, and HC sat at the
52nd percentile. The same pattern appeared on 27 November.

**The femur is not short.** A short femur means **below the 5th percentile**, and
there is a serious argument in the literature that even that over-diagnoses and
the threshold should be −2SD. **14% is nearly three times above the line.** It is
a small femur inside the normal range, which is what the lower half of a normal
range is for.

And the thing a genuinely short femur would point at — growth restriction — is
absent on its own terms: abdominal circumference at the 40th percentile,
estimated weight at the 21st, and the report's own conclusion, *estimated fetal
weight is appropriate for gestational age.*

### The weight, checked independently

**Report: 238 g (0 lb 8 oz) ± 34 g, 21st percentile by Hadlock.**

Recomputing Hadlock's four-parameter formula from the four raw measurements
gives **228 g**; the three-parameter variant gives **231 g**. Both sit inside the
report's own ± 34 g band. **The figure is sound.** This is worth stating plainly
because an earlier Hadlock recomputation in this log was wrong and had to be
retracted — that one was run on a fetus too small for the formula, with
measurements it did not have. This one has all four parameters at a gestation
the formula was built for.

### The placenta — two changes, both good

**"High-lying" is new, and it answers a question that had been open.** It means
the placenta sits well clear of the cervix. **Placenta praevia is ruled out**,
which is one of the main reasons this scan exists.

**Grade 1 is on schedule, not early.** Grannum grade 0 runs to roughly 18 weeks
and grade 1 from about 18 to 29. At 18w5d this is the expected transition.
**Premature calcification means grade 3 before 36 weeks** — not remotely this.
Worth knowing too that placental grading has been dropped from obstetric
practice in several countries because it correlates so weakly with outcome.

**It is still anterior**, which remains the reason movement is not being felt
yet and will be felt later than the books say.

### Fluid, heart rate, position

**Deepest vertical pocket 4.8 cm** against a normal range of 2 to 8 —
comfortably mid-normal, and reported as normohydramnios. **Fetal heart rate 155**
on the report, with the Doppler strip on the film sheet reading 161. Both normal
for 18 weeks. **Cephalic presentation**, which means nothing at all this early —
he will turn many more times.

### The subchorionic hemorrhage, again unmentioned

**Second consecutive scan with no mention of it.** It was 0.082 mL in September,
absent in October, back at 0.136 mL on 30 October, unmentioned on 27 November
and unmentioned again now. One silence is inference; two is close to a finding.
**Still inferred from absence rather than stated**, and still worth one question.

### The one real gap — ask about the heart

**The survey lists "4-chamber view of the heart" and nothing else cardiac.**

ISUOG's guideline says the cardiac screening examination should include fetal
situs, the four-chamber view, **the outflow tracts and the great-vessel views**,
and states directly that this raises detection of major malformations above what
the four-chamber view alone achieves. One review puts the four-chamber view alone
at roughly **30% sensitivity, rising to 69–83% once the outflow tracts are
added.**

*Honest caveat: a single-centre study found extended views added nothing — but
it compared against a baseline that already included the outflow tracts.*

> **To ask Dra. Villafria: were the outflow tracts and the three-vessel-trachea
> view examined?** They may well have been and simply not itemised on the form,
> or a dedicated cardiac view may be planned. This is a question, not an alarm —
> but it is the only incomplete corner of an otherwise clean report.

*Sources: Makati Medical Center second/third-trimester ultrasound report, 23 December 2026, 10:16. Hadlock recomputation performed here from the report's own four measurements. Grannum grading timings from [Radiopaedia](https://radiopaedia.org/articles/placental-grading). Short-femur thresholds from [the PLoS ONE tertiary-centre cohort](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0128820). Cardiac view guidance from the [ISUOG practice guidelines](https://isuog.org). Verified 2026-12-24. Confidence: high on the findings, the arithmetic and the dating agreement; the head-shape explanation is geometry rather than diagnosis; the hemorrhage being resolved is still inferred from its absence rather than stated; the cardiac-view point is a gap in the report's wording, which is not the same as a gap in the examination.*

---

## 10 December 2026 — Due date moved to 21 May · 16w6d · **a one-day change, not a redating**

**Plain:** The app now runs on 21 May instead of 22 May. One day, which changes nothing medical, and makes the week tick over on Fridays.

**This was Dani's instruction, not a new measurement.** No scan said 21 May. The
crown-rump length on 2 October still gives 22 May, and that remains the best
dating evidence in the file.

**Nothing clinical turns on it.** ACOG redates on a disagreement of five to seven
days depending on gestation. One day is far inside the margin of every method
used here, including the one that set the date in the first place. Every window
in the schedule is two to four weeks wide; none of them notice a day.

**What it does change, which is the point:**

- **21 May 2027 is a Friday.** Gestational weeks begin on the same weekday as the
  LMP, and the LMP is the due date minus exactly forty weeks — so it is a Friday
  too. **The week now turns over on Friday mornings, Manila time**, instead of
  Saturdays.
- **Every derived date moves back one day.** The anomaly window is now
  **18 December to 15 January**. The 36-week buying deadline is **23 April**.
  24 weeks, the point at which no movement is worth reporting, is **29 January**.
- **The due date now falls on the Gemini cusp** — Taurus until 15:00 that
  afternoon, then Gemini. It was a clear Gemini before.

**Why the entries below still say 22 May, and why that is correct.** They are a
record of what was known and said at the time. The 27 November chart really did
read *EDC May 22, 2027*; the 2 October crown-rump length really did give 22 May.
Rewriting those to match a later preference would turn a log into a story. The
dates in the older entries stand as written, and this entry is the reason the
app disagrees with them by a day.

---

## 27 November 2026 — Thyroid bloods · 14w6d · **TSH normal, and TPO negative**

**Plain:** Your thyroid is now normal, and the antibody test was negative — so this is probably temporary and the tablet can most likely stop after the birth.

**Makati Medical Center, Pathology.** Ordered by **Dr. Nerissa Ang-Golangco**,
drawn 10:18, released 12:05. Same morning as both ultrasounds. **26 days after
starting the tablet — effectively the four-week recheck ATA asks for.**

| Test | Result | Reference | |
| --- | --- | --- | --- |
| **TSH** | **2.400** uIU/mL | 0.270 – 4.200 | **Normal — mid-range** |
| **Free T4** | **1.23** ng/dL | 0.925 – 1.678 | **Normal** |
| **Anti-TPO** | **<8.00** IU/mL | Less than 8 | **Negative** |

*(The asterisk beside the TPO result means the value fell below what the
analyser can quantify. That is what a clean negative looks like, not a problem
with the test.)*

### TSH 5.13 → 2.40

**A 53% fall, and it has cleared every line that mattered.** Below the 4.0
first-trimester limit, below the 2.5 target set for people on treatment, and
sitting mid-range rather than scraping in.

**Free T4 at 1.23 does the other half of the job: it rules out over-treatment.**
Too much levothyroxine pushes free T4 up and TSH down. Neither happened. The
picture is of a thyroid doing exactly what it should.

### Answered: the tablet is being taken three times a week

**Dani confirmed on 29 November that TFOUR is taken 3× a week, not daily.** That
reframes the 2.400 rather than undermining it, and the arithmetic is worth
seeing:

| | |
| --- | --- |
| Prescribed | 50mcg × 7 = **350 mcg/week** |
| Actually taken | 50mcg × 3 = **150 mcg/week** |
| Proportion | **43% of the prescribed dose** |
| Average daily equivalent | **~21 mcg/day** — just under a 25mcg-daily dose, the lowest standard strength |

**So the headline is this: the TSH came down from 5.13 to 2.400 on about
two-fifths of the prescribed dose.** That is genuinely informative. It says the
gland needed a nudge rather than replacement — which fits the negative
antibodies, the normal ultrasound, and the possibility that much of the
correction was the pregnancy's own hCG effect.

**Three times a week is not pharmacologically reckless.** Levothyroxine has a
**half-life of about seven days**, which is long enough that intermittent dosing
smooths out rather than spiking. Once-weekly regimens are a recognised option
for people who struggle with daily tablets — ATA patient guidance says so
explicitly — and a meta-analysis of weekly versus daily found TSH ran only
**1.2–1.8 mIU/L higher on weekly dosing, still inside the normal range**. Three
times a week sits between the two and is steadier than either extreme.

#### The one real risk, and it is not the one you would guess

**It is not that the dose is too low. It is that nobody else knows what the
dose actually is.**

**Dr. Ang-Golangco will read 2.400 as a 50mcg-daily number**, because that is
what she prescribed. From there:

- If she judges the dose correct and continues it, **she is right about the
  number and wrong about the dose producing it.**
- **If the schedule were "corrected" to daily, intake would rise 2.3-fold**, and
  a TSH already at 2.400 could fall below range. Over-replacement is the
  realistic failure mode here, not under.

**So nothing should change unilaterally in either direction.** The fix is one
sentence at the next consult: *"I've been taking it three times a week, not
daily."* She may formalise it as 25mcg daily, which is close to the real
intake, or leave it alone — but she can only choose with the true figure.

**Two practical notes.** Keep the same three days each week, so the next TSH
means something. And **do not assume this regimen keeps working**: thyroid
demand rises 25–50% across a pregnancy, so a dose that holds at 15 weeks may
not at 28. That is what the repeat bloods are for.

### Anti-TPO negative### Anti-TPO negative — the question that has been open since September

**This is the result that has been chased since the 18 September panel, and it
came back negative.**

**What it rules out: Hashimoto's.** This is not autoimmune thyroid disease. The
gland is not under attack, and there is no process here that gets worse with
time. **The normal ultrasound the same day said the same thing from the other
direction**, and the two agree.

**What it means practically:**

- **The tablet is very likely temporary.** Levothyroxine started in pregnancy in
  an antibody-negative woman is usually stopped after delivery, with TSH and
  free T4 rechecked at about six weeks. Not guaranteed — in one cohort 11 of 39
  who stopped had to restart — but that is the expected path.
- **It makes the original decision to treat the contested one**, as the
  31 October entry flagged. ATA 2017 says treatment *may be considered* at a TSH
  of 4.0 or above, which 5.13 cleared; other bodies set the bar at 10 for
  antibody-negative women. **Dani's instinct to question it was reasonable, and
  the antibody result is why that can now be said rather than guessed.**
- **Postpartum thyroiditis is much less likely.** It is strongly associated with
  TPO positivity, and she is negative.

### One honest caveat before anyone celebrates too hard

**The draw was at 14w6d, which is at the tail of the hCG dip, not past it.**

hCG stimulates the thyroid directly and holds TSH down, bottoming out around
**weeks 8–14**. A sample taken at 14w6d is at the very edge of that window, so
**some of this 2.40 may be borrowed rather than earned.** As hCG falls through
the second trimester, TSH tends to climb back, while demand rises at the same
time.

**So 2.40 is a good number, not a finished one.** This is exactly why the
monitoring runs to term instead of stopping at one clean result.

### Next

**Four weeks on is 25 December**, which is Christmas Day — so realistically the
week after, and before **midgestation on 2 January**. Then at least once around
**30 weeks, 13 March**. Any dose change restarts the four-week clock.

*Source: Makati Medical Center Department of Pathology and Laboratories, Lab No. 26807613, released 27 November 2026 12:05. Reference ranges as printed on the report. Verified 2026-11-29. Confidence: high on the results and on what TPO-negativity rules out; the hCG caveat is physiology applied to the draw date; which of the two readings above is correct depends on a fact only Dani holds.*

---

## 27 November 2026 — Thyroid ultrasound · 14w6d · **completely normal**

**Plain:** Your thyroid looks completely normal. No lumps, nothing to follow up.

**Makati Medical Center, Radiology.** Neck with colour Doppler. Referred by
**Dr. Nerissa Ang-Golangco**; read by **Dr. Carmencita Verayo**. Same day as the
anatomy scan.

| | |
| --- | --- |
| Right lobe | 4.8 × 1.1 × 1.2 cm |
| Left lobe | 4.2 × 1.3 × 1.0 cm |
| Isthmus | 0.9 mm |
| Parenchyma | **Homogenous, no focal masses** |
| Calcifications | **None** |
| Vascularity | **Normal** |
| Cervical lymph nodes | **None abnormal** |
| Extrathyroidal masses | **None** |

**Impression: normal-sized thyroid gland, homogenous parenchyma, normal
vascularity, no abnormal lymph nodes or masses.** There is nothing on this scan.

### The frightening table at the bottom is not about you

**The TI-RADS 1–5 list — "benign / not suspicious / mildly / moderately / highly
suspicious", with its FNA biopsy thresholds — is printed on every thyroid report
the department issues.** It is a scoring key for **nodules**.

**There are no nodules.** Nothing was scored, no category was assigned, and no
biopsy threshold applies. **It is a legend, not a result.**

### What it actually tells us, which is more than it looks

**It is a point in favour of this being temporary rather than permanent — and
that has been the open question since the levothyroxine started.**

Autoimmune thyroid disease, Hashimoto's, usually looks like something on
ultrasound: an **enlarged, darker, patchy gland, often with micronodules**
scattered through it. Her gland is **normal-sized, uniform and normally
supplied** — the opposite description.

**But it is not the answer, and it must not be read as one.** Hypoechogenicity
tracks with how advanced the disease is, and heterogeneity has been detected by
measurement in antibody-positive people whose glands looked normal to the eye.
**A clean ultrasound does not rule out early or mild autoimmune disease.** No
study found here puts a number on how often an antibody-positive gland looks
normal, so none is quoted. **TPO antibodies remain the test that answers this**,
and the draw is two days away.

### What it does not tell you at all — the important caveat

**An ultrasound shows what the thyroid looks like, not what it does.**

**The problem is a functional one.** A TSH of 5.13 says the gland is being asked
to work harder than it should need to. A structurally perfect thyroid can still
underperform, and this one being photogenic says nothing about its output.

**So this is not evidence for or against taking the tablet.** It is a
structural baseline — which is exactly why an endocrinologist orders it for a
raised TSH: to see whether there is a nodule or a Hashimoto's pattern behind the
number. There is neither.

### Two smaller observations

**No nodules is worth something going forward.** Pregnancy can make existing
thyroid nodules grow, and there are none to watch. One fewer thing on the list.

**On size.** Working the reported dimensions through the usual ellipsoid formula
gives roughly **5.7 mL in total**, which sits at the **low end** of the ranges
usually quoted for an adult woman. **This is an observation, not a finding:** the
lobe depths of 1.1–1.3 cm are comfortably normal — enlargement is generally
called above 2 cm — the volume formula carries real error, published ranges vary
widely, and **the radiologist who saw the images called it normal-sized, which
is the authoritative read.** Worth a passing mention at the next endocrinology
visit and nothing more.

*Source: Makati Medical Center Department of Radiology imaging report, 27 November 2026, procedure 4458147, electronically signed 14:11. Volume computed here from the report's own dimensions. Hashimoto ultrasound features from [Radiopaedia](https://radiopaedia.org/articles/hashimoto-thyroiditis?lang=gb) and the heterogeneity finding from [Kaneko et al. 2013](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3610302/). Verified 2026-11-27. Confidence: high on the report's contents and on ultrasound not measuring function; the autoimmune inference is directional and deliberately unquantified, because no figure was found for how often an antibody-positive gland appears normal.*

---

## 27 November 2026 — Anatomy survey · 14w6d · **the due date is settled, and everything is normal**

**Plain:** All twelve things they checked were normal, and the due date is now settled at 22 May on the clinic’s own chart.

**Makati Medical Center**, Maternal & Fetal Medicine. Attending **Dra. Ma. Fe
Villafria**, scanned by **Dr. Joanne De Grano-Marave**, FPOGS, FPSUOG. G1 P0.
*(Age on the report reads 28 — birthday was the day before.)*

### The headline is in the chart header, not the findings

**The chart now reads `LMP Aug 15, 2026` and `EDC May 22, 2027`, and puts the
age of gestation at 14 weeks 6 days.** That is the handbook's date, to the day.

**Three things resolved in one line of letterhead.**

1. **The due date question is closed.** It has been the top action item since
   30 October. The chart runs on **22 May**.
2. **The LMP was corrected to the 15th.** The clinic chart had recorded 14
   August; Dani always said the 15th. The crown-rump length implied the 15th in
   October, and the paperwork has now caught up with her.
3. **The 14 May date from the 30 October scan is gone**, and was never adopted.

### And the gap has closed on its own

| Scan | Scan's own EDD | Gap from 22 May | Redating threshold then | Verdict |
| --- | --- | --- | --- | --- |
| 30 Oct, 10w6d | 14 May | **8 days** | >7 days | Threshold crossed; not adopted |
| **27 Nov, 14w6d** | **19 May** | **3 days** | >7 days | **Comfortably inside. Keep 22 May.** |

**The two scans are converging on the handbook's date rather than away from it**,
which is the pattern you would expect if 22 May is right and the earlier
disagreement was measurement noise at the bottom of the biometry's useful range.

### The anatomy survey — twelve for twelve

**Every structure examined was reported normal.** This is the substance of the
scan and it is worth listing in full rather than summarising:

| | | | |
| --- | --- | --- | --- |
| Lateral ventricles ✓ | Cerebellum ✓ | Posterior fossa ✓ | Face ✓ |
| **4-chamber heart ✓** | Stomach ✓ | Kidneys ✓ | Urinary bladder ✓ |
| 3-vessel cord ✓ | Cord insertion ✓ | Spine ✓ | Extremities ✓ |

**The 4-chamber heart view matters more than the rest of the list**, because the
NT scan never happened — its window shut on 20 November. The residual reason to
want an NT was cardiac, and a normal 4-chamber view at 15 weeks covers part of
that gap. **The detailed cardiac views come at the anomaly scan**, 19 December
to 16 January.

**This does not replace the anomaly scan.** It is an early survey; several
structures are simply easier to see at 18–22 weeks.

### Measurements

| | Value | Reads as | Percentile |
| --- | --- | --- | --- |
| Biparietal diameter | 3.1 cm | 15w6d | **84th** |
| Head circumference | 10.6 cm | 15w1d | 41st |
| Abdominal circumference | 9.4 cm | 15w4d | 76th |
| Femur length | 1.7 cm | 15w1d | 53rd |
| Cerebellum | 1.4 cm | 15w2d | 62nd |
| **Estimated weight** | **121 g** (4.3 oz) | ±18 g | **68th** |
| Heart rate | **158 bpm** | | |
| Deepest fluid pocket | 3.2 cm | normohydramnios | |

**The weight figure is usable this time, unlike the last one.** Feeding the
report's own measurements into the Hadlock formula returns **120 g against the
121 g printed**, and at 15w2d the pregnancy is now **inside** the range the
formula was built on (14 weeks and up) and **5.2 times its zero-size floor**
rather than sitting on top of it. The 68th percentile can be read as meaning
something.

> **A correction to the 11 November entry while this is in view.** That entry
> argued the 46 g reading was unusable, and gave two reasons: the formula's
> 22.9 g floor with validation starting at 14 weeks, and separately that "46 g
> is a fourteen-week weight". **The first reason is sound and still carries the
> conclusion. The second was shakier than it was presented** — published early
> fetal-weight references differ substantially from each other at these
> gestations, and against Hadlock's own curve that cross-check does not hold.
> The conclusion is unchanged; one of the two arguments for it was not as strong
> as stated.

### Why the head reads 84th and the circumference reads 41st

**Not because anything is growing unevenly. Because the head is a slightly round
one.**

The report gives a **cephalic index of 85.3%** — biparietal diameter divided by
occipitofrontal diameter, which is width against length. Recomputing from the
image measurements gives 85.5%, so the figure is right. **Typical is around 78.**

**A rounder head is wider for its circumference**, so the width measurement
reads large while the circumference — which does not care about shape — reads
true. That is exactly the pattern here: BPD 84th, HC 41st. **The head
circumference is the more reliable of the two**, and it sits mid-range.

*Cutoffs for what counts as "round" vary between sources, so 85.3 is best read
as the upper part of normal rather than a label. The mechanism is geometry and
does not depend on the cutoff.*

**On HC/AC at 1.13, the 18th percentile.** Low-normal, driven by the abdomen
measuring at the 76th while the head sits at the 41st. **This ratio is a
third-trimester tool** for spotting asymmetric growth restriction; at 15 weeks
it is not answering a question anyone is asking. Noted so it is on the record
if it ever matters.

### Three new things on the record

**The placenta is anterior, developing, grade 0.** Front wall, immature, exactly
as it should be at this stage — grade 0 is normal until well into the third
trimester. **It is not previa**; nothing suggests it is near the cervix.

**The one practical consequence is about feeling movement.** An anterior
placenta sits between the baby and the front of the abdomen and cushions the
kicks. **First movements are commonly felt later with one** — nearer 20–22 weeks
than 16–18. **So a quiet stretch over the next month is expected, not a
warning.** It changes nothing about movement counting later, which starts in the
third trimester regardless.

**"Focal contractions at the posterior uterine wall."** This reads alarmingly
and is not. It is a patch of uterine muscle that has tightened up during the
scan, which looks like a lump or a fibroid on the screen and disappears again
within the hour. **It is not a contraction in the labour sense and means
nothing at 15 weeks.**

**The subchorionic hemorrhage is not mentioned.** It was 0.136 mL on 30 October.
On a structured report with an Other Findings line that was used for something
else, its absence is meaningful: **it has resolved.** Worth one confirming
question rather than assumed, but that is the reading.

### Everything else

**Heart rate 158**, down from 163 on 30 October — the expected direction, since
the rate peaks around 9–10 weeks and declines from there to about 140 at term.
**Cephalic presentation**, which still means nothing until about 36 weeks.
**Normohydramnios.**

*Source: Makati Medical Center second/third-trimester ultrasound report, 27 November 2026, 10:52. Hadlock recomputation and cephalic index recomputed here from the report's own figures. Cephalic index reference values from [Radiopaedia](https://www.radiopaedia.org/articles/cephalic-index?lang=us). Verified 2026-11-27. Confidence: high on the findings, the dating resolution and the arithmetic; the head-shape explanation is sound geometry rather than a diagnosis, and the subchorionic hemorrhage being resolved is inferred from its absence rather than stated.*

---

## 11 November 2026 — NIPT result · drawn at 11w0d · **everything low risk**

**Plain:** The blood screen came back low risk on everything, on a very good sample.

**Cordlife / EDGC (Eone-Diagnomics Genome Center)**, Incheon. Drawn **31 October**,
received 5 November, reported **11 November**. Requesting physician: Dra. Villafria.
Singleton. *The report also states fetal sex. It is deliberately not recorded
anywhere in this handbook — that one is being kept as a surprise.*

### The result, in one line

**Low Risk on every single item tested.** Nothing flagged, nothing equivocal,
no resample needed.

| | Result |
| --- | --- |
| Trisomy 21, 18, 13 | **Low Risk** |
| Trisomy 9, 16, 22 | Low Risk |
| XO, XXX, XXY, XYY | Low Risk |
| All other autosomal trisomies | Low Risk |
| **108 microdeletion / duplication syndromes** | **Low Risk** |
| Quality checks — sample, DNA, library, sequencing, reference | **All Pass** |

### The number that decides whether to trust it

**Fetal fraction: 17.5%.** This is the proportion of the DNA in the sample that
came from the placenta rather than from Dani, and **it is the single most
important quality figure on the page.** Below about 4% the test cannot be relied
on, and low fetal fraction is the usual reason NIPT comes back as a no-call or a
false reassurance. **17.5% is more than four times the threshold.** Everything
below rests on this being a genuinely good sample.

### What the risk actually moved from, and to

| | Before — age-based | Per 10,000 | After |
| --- | --- | --- | --- |
| Trisomy 21 | 1 in 710 | 14.1 | **under 2 in 10,000** |
| Trisomy 18 | 1 in 1,963 | 5.1 | under 2 in 10,000 |
| Trisomy 13 | 1 in 6,183 | 1.6 | under 2 in 10,000 |

**The starting risks were already low**, because the figure that drives them is
maternal age and Dani is 27. The test took the biggest of them down by **at
least sevenfold.**

**Two honest notes on how to read that table.**

**One: the "after" column is a floor, not a measurement.** The lab reports
anything below 2 in 10,000 as "<2/10,000" and stops. Run the arithmetic with
the report's own sensitivity and specificity and the real residual risk for
trisomy 21 after a Low Risk result works out at roughly **1 in 250,000**. The
printed figure is deliberately conservative, and sensibly so — biology sets a
floor the sensitivity numbers do not capture, chiefly **confined placental
mosaicism**, where the placenta being sequenced does not match the baby.

**Two: for trisomy 13 the floor is actually higher than the starting risk.**
1 in 6,183 is 1.6 per 10,000, which is already under the 2 per 10,000 the report
floors at. That is a quirk of the reporting format, not a test that failed to
help.

### Why a negative result here is strong, when this handbook warned about NIPT

**Because the warning was about positives, and this is a negative.** The guide's
NIPT section argued against the larger panels on the grounds that screening 110
rare conditions carries roughly a **1-in-10 chance of at least one false alarm**,
and that a positive result on a rare condition is more likely wrong than right.

**That risk was real and it did not land.** The Premium panel was taken, the
108-syndrome microdeletion screen came back clear, and the predicted false alarm
did not happen — which was always the likely outcome, just not a guaranteed one.
**The extra money bought reassurance rather than information**, and no harm came
of it. **For a Low Risk result the relevant number is not PPV but NPV, and here
it is above 99%** on every chromosome with a figure attached.

### What this result does not cover

**It is a screen, not a diagnosis.** The report says so itself, and four
limitations are worth carrying forward:

- **It does not screen for open neural tube defects.** Stated explicitly in the
  report. That is the anomaly scan's job.
- **It does not detect structural birth defects** — heart, kidneys, limbs,
  brain, spine, face. **A clear NIPT does not replace the anomaly scan**, and
  this is the most common misreading of a result like this one.
- **Confined placental mosaicism** can make placental DNA differ from the baby's.
- **Microdeletion detection specifically degrades** with low fetal fraction or a
  short deletion — less of a worry here, at 17.5%.

### What it changes about the NT scan — the reason, not the answer

**Still worth doing, for a different reason than before.** As an aneuploidy
screen the NT has now been comprehensively outclassed; there is nothing it could
add to a 17.5%-fraction NIPT on trisomy 21.

**But an enlarged NT matters independently of chromosomes.** In chromosomally
normal babies, an NT above 3.4mm carries a cardiac anomaly rate of about
**78 per 1,000 against a background of 5–8 per 1,000** — roughly a tenfold
difference, and a 2023 registry study found the association holds in euploid
fetuses. The 11–14 week scan is also the first proper look at the baby's
structure.

**So: book it for the anatomy, not for the Down syndrome risk. Window closes
20 November.**

### One loose end this result quietly reopens

**The lab recorded the gestational age at draw as 12w1d.** On the handbook's
dating, 31 October was **11w0d**. The lab has used the 30 October scan's 14 May
due date. It does not affect the result — the test needs 10w0d and either
dating clears it — but **the unresolved due date is now propagating into
outside records**, which is a second reason to settle it.

*Source: Cordlife / EDGC NIPT Test Report and Microdeletion/Duplication Report, reported 11 November 2026. Patient identifiers and sample IDs deliberately omitted. Residual-risk arithmetic computed from the report's own sensitivity and specificity tables. NT and cardiac figures from [Frontiers in Pediatrics 2023](https://www.frontiersin.org/articles/10.3389/fped.2023.1104179/full) and the pooled 2005 analysis it cites. Verified 2026-11-12. Confidence: high on the results and the quality metrics; the 1-in-250,000 figure is arithmetic from the lab's quoted performance and is an idealisation — the lab's printed floor is the safer number to quote.*

---

## 31 October 2026 — Endocrinology · 11w0d · **levothyroxine started**

**Plain:** Started a small thyroid tablet because one thyroid number was high in September.

**Dr. Nerissa Ang-Golangco, MD**, Internal Medicine – Endocrinology, Makati
Medical Center Online Clinic. (The 2 October transcript recorded the referral as
"Dr. Capellan" — another mis-heard name from the same notes that gave "Lapas"
and "Quadrocol". The prescription is the reliable record; the log has been
corrected throughout.)

| | |
| --- | --- |
| **Prescribed** | **Levothyroxine sodium (TFOUR) 50mcg** |
| Sig | One tablet, 1 hour before breakfast, daily |
| Quantity | #100 — about 14 weeks' supply |
| For | TSH 5.13 from the 18 September panel |

**Teleconsults are daily 5–7PM by Zoom or Viber**; face-to-face Mon/Wed 1–3PM
walk-in, Tue/Thu 9AM–12NN walk-in, Fri by appointment. *The clinic's phone number
and the prescription's security code are deliberately not recorded here, because
this handbook is shared by link. They are on the prescription photo.*

### Was treating the right call on a seven-week-old number?

**Yes, and the reasoning is worth having.** Outside pregnancy a single raised TSH
would normally be repeated before anyone started a tablet. **In pregnancy it is
not**, because the window that matters cannot be re-opened: the baby has no
working thyroid of its own until about week 12 and runs entirely on what crosses
from the mother until roughly week 16–18. Waiting to confirm costs part of the
only period in which the treatment does its main job.

**And 5.13 was above the line.** ATA 2017 uses **4.0 mIU/L** as the upper limit
for the first trimester where no local range exists. 5.13 clears it.

### "What if it normalized on its own and I am now taking TFOUR anyway?"

> **Correction, 8 November.** The first version of this entry argued that the
> 5.13 was drawn when TSH should be at its lowest, so normalization was
> unlikely. **That was wrong**, and the log's own September entry had it right.
> The corrected answer is below.

**It is genuinely possible that the TSH is lower now than 5.13.**

hCG looks enough like TSH to the thyroid that it stimulates it directly, pushing
TSH down. But that effect **bottoms out around weeks 8–14**, tracking the hCG
peak at roughly 8–12 weeks. **The sample was drawn at 4w6d — before most of
that dip.** At 12w1d today, she is inside it. So a TSH drawn this morning could
well read lower than it did in September.

**But a dip is borrowed, not banked.** hCG falls away through the second
trimester and TSH climbs back — while the demands rise: oestrogen raises
thyroxine-binding globulin, the placenta actively breaks T4 down, and iodine
losses increase. Women on levothyroxine before pregnancy typically need
**25–50% more of it** as pregnancy proceeds.

**So "normalized" and "fixed" are not the same thing.** A reassuring number read
during the hCG window says little about 20 or 30 weeks, which is exactly why
the monitoring runs to term rather than stopping at one good result.

**Which makes the timing of the repeat fortunate.** 29 November falls at
**15w1d — just past the dip**, so the number will not be flattered by hCG.

### What happens if the tablet turns out not to have been needed

**Not very much, and it is reversible.** 50mcg is a modest starting dose. Full
replacement for an adult with no thyroid at all runs around **1.6mcg per kilo**
— so between about 80mcg and 110mcg across a normal adult range. **50mcg is
roughly half of a full dose**, chosen as a starting point rather than a
replacement. *(Her pre-pregnancy weight is still not recorded, so this is the
general figure and not a calculation for her — an earlier version of this entry
wrongly stated a personalized number.)*

If it is more than needed, the TSH comes back **below range**, and the dose is
reduced or stopped. The signs of over-replacement are **palpitations, tremor,
feeling hot, anxiety, trouble sleeping** — worth mentioning if they appear, but
not the way the decision gets made.

**The asymmetry is the thing to hold onto: in pregnancy, too little thyroid
hormone is considered the worse error, and 50mcg is a long way from too much.**

### How you know whether to stop — and it is not by how you feel

**By a repeat TSH, on a schedule, and by nothing else.** ATA 2017 is specific
and rates it a strong recommendation on high-quality evidence: **TSH every four
weeks until midgestation, and at least once around 30 weeks.**

**Started about 1 November, so the first repeat is due around 29 November.**
The target on treatment is a TSH in range and **below 2.5** — though note this
one is a **conditional recommendation on low-quality evidence** in the same
guideline, unlike the four-weekly interval, which is strong. Treat 2.5 as the
aim, not a cliff edge.

**Do not stop it independently, and do not change the dose on a symptom.**
Stopping it if it was needed costs exactly the window the treatment exists for.

### The one test that decides whether this is temporary

**TPO antibodies.** They say whether this is autoimmune thyroid disease or a
one-off strain of pregnancy:

- **TPO positive** — the thyroid is under immune attack, it will not recover,
  and treatment is likely long-term.
- **TPO negative** — more likely a transient demand problem. **Levothyroxine is
  usually stopped after delivery** and TSH and free T4 rechecked at about six
  weeks. It is not automatic: in one cohort of women who stopped, **11 of 39
  redeveloped subclinical hypothyroidism and restarted.**

**And TPO negative would make the decision to treat a contested one rather than
a clear one — worth knowing, and not a reason to stop.** ATA 2017 says
treatment *may be considered* at a TSH of 4.0 or above, which 5.13 clears. Other
bodies set the bar higher for antibody-negative women, some only treating above
10. The one randomized trial in TPO-negative women found a benefit using a
cutoff above 4 and none using 2.5. **So the prescription sits inside mainstream
guidance but not unanimous guidance**, and which side of that line this falls on
depends on an antibody test that may not have been done.

**Ask whether TPO antibodies and free T4 were drawn on 31 October.** If they
were not, that is the next request. It is the difference between a tablet for
the pregnancy and a tablet for good.

### Taking it at night instead — yes, and here it may suit better

**Bedtime dosing is well studied and comes out equivalent to morning dosing.**
A [2022 randomized crossover trial](https://www.frontiersin.org/articles/10.3389/fmed.2022.828762/full)
found no significant difference in TSH between taking it 60 minutes before
breakfast and taking it at bedtime at least 60 minutes after the last meal
(2.95 vs 3.64, p = 0.107), and the meta-analysis it cites found the same.
**Equivalent, not better** — the older claim that bedtime is superior has not
held up.

**Two reasons it may suit this pregnancy specifically:**

1. **Morning sickness.** A dose taken at 7am and vomited at 7.20 is a dose lost,
   and there is no way to know how much was absorbed. Bedtime sidesteps it.
2. **It solves the prenatal clash instead of creating one.** The prenatal
   vitamin contains **iron and calcium, both of which block levothyroxine**, and
   they need about four hours of separation. Levothyroxine at night and the
   prenatal in the morning separates them cleanly, where two morning tablets
   fight each other.

**The rules if switching:**

- **At least 3 hours after the last food.** Worth being clear that the trial
  above only required **60 minutes** after the last meal and still showed
  equivalence; 3–4 hours is the more conservative clinical advice and costs
  nothing. An empty stomach is the whole point.
- **Four hours clear of iron, calcium, and antacids.**
- **Pick one time and keep it.** The dose is titrated against a TSH measured
  under whatever routine is being followed, so moving the time around makes the
  result uninterpretable. Switch once, then do not drift.
- **Tell Dr. Ang-Golangco**, so the 29 November TSH is read against the right
  routine. This is not asking permission — it is making the number mean
  something.

*Sources: prescription, Dr. Nerissa Ang-Golangco, 31 October 2026. [ATA 2017 guideline recommendations](https://eguideline.guidelinecentral.com/i/1545288/22) for the monitoring interval, the 4.0 mIU/L first-trimester limit and the below-2.5 target — **note this is a guideline reproduction, not the primary journal text, which was not reachable from here**; [Frontiers in Medicine 2022 crossover trial](https://www.frontiersin.org/articles/10.3389/fmed.2022.828762/full) for bedtime dosing; [CMAJ review](https://dx.doi.org/10.1503/cmaj.161388) for postpartum discontinuation and the antibody-negative threshold debate. Verified 2026-11-08.*

*Confidence: **high** on the four-weekly monitoring interval, the absorption rules, the bedtime equivalence and postpartum discontinuation being usual. **Moderate** on the below-2.5 target, which is a conditional recommendation. **Contested, as described above**, on whether an antibody-negative woman at 5.13 should be treated at all. **Nothing here is a statement about this particular thyroid** — only the 29 November blood test answers that.*

---

## 30 October 2026 — Second scan · 10w6d · **and a dating conflict**

**Plain:** Baby growing well, heart rate 163. This scan suggested a due date eight days earlier, which was not adopted.

**Makati Medical Center**, Section of Maternal & Fetal Medicine. Attending:
**Dr. Maria Fe P. Villafria**. Scanned by **Dr. Joanne De Grano-Marave**, FPOGS,
FPSUOG. (Reported on the second/third-trimester template — that is a form
choice, not a finding.)

| | Finding |
| --- | --- |
| **Fetal heart rate** | **163 bpm** |
| Estimated fetal weight | 46 g — 56th percentile (Hadlock) — **ignore this, see below** |
| Biparietal diameter | 1.4 cm → 12w0d |
| Head circumference | 5.8 cm → 12w1d |
| Abdominal circumference | 4.8 cm → 11w6d |
| Femur length | 0.3 cm → 11w0d |
| Average ultrasound age | 12w0d |
| Amniotic fluid, deepest pocket | 3.2 cm — normohydramnios |
| Presentation | Cephalic |
| **Subchorionic hemorrhage** | **11.0 × 5.5 × 4.3 mm, 0.1 mL** |

**Impression as reported:** Single live intrauterine pregnancy, 12 weeks by
average biometry. Cephalic presentation. Normohydramnios. Subchorionic
hemorrhage as described. Estimated fetal weight appropriate for gestational age.

### The good news first

**Heart rate 163.** Exactly where it should be. It was 128 at the 2 October
scan; the rate climbs through the first trimester and settles in the 120–160s,
so 163 at this stage is unremarkable in the best sense.

**Normal fluid, a live baby, nothing structurally flagged.** That is the real
substance of this scan, and it does not depend on any of the calculated numbers.

**The 46 grams and the 56th percentile should be ignored — a correction to what
this log said first.** They were recorded here as reassurance. They are not
reassurance; they are a formula being run a long way outside its range, and the
arithmetic is checkable. See *"Things in this report worth knowing about"*
below. **This is not a new worry — 46 g is not a finding of any kind, in either
direction.** It simply carries no information, and the genuine good news in the
paragraph above is untouched by it.

**Normal fluid, nothing else flagged.** The cephalic note means nothing at this
stage — the baby will turn many times before it matters, from about 36 weeks.

### The dating conflict, which is the real content of this scan

**This report gives an EDD of 14 May 2027. The app has been running on 22 May,
from the crown-rump length of 2 October. That is eight days apart, and it is the
one thing on this page worth a conversation.**

| Source | EDD | What she would be today |
| --- | --- | --- |
| **Crown-rump length, 2 Oct — in use** | **22 May 2027** | **10w6d** |
| Average biometry, this scan | 14 May 2027 | 12w0d |
| Report header, LMP 14 Aug | 21 May 2027 | 11w0d |

**The two scans cannot both be right, and there is a way to see which.** The
2 October scan measured a crown-rump length of **8.5 mm**. If today were really
12w0d, then on 2 October — 28 days earlier — she would have been **8w0d**. An
embryo at 8 weeks measures roughly **14–18 mm**. One at 6w6d measures about
**8–10 mm**. The 8.5 mm actually recorded fits 6w6d and does not fit 8 weeks;
it is close to half the size an eight-week embryo would be.

**This scan also disagrees with itself by eight days** — the same gap it is
claiming. Femur says 11w0d, head circumference says 12w1d. At eleven weeks these
four measurements are at the very bottom of their useful range; the femur was
**3 millimetres**, written as `0.3 cm`, where a single millimetre is worth about
three days and the rounding alone covers a day or two. Crown-rump length before
9 weeks is the most accurate dating in obstetrics, roughly ±5–7 days.

**This does not mean the legs are behind and the head is ahead.** Those are four
separate length-to-age lookups, not a comparison of one body part against
another, and the whole spread sits in the smallest measurement on the page. The
guide's dating section answers this at length under *"Does that mean the legs
are behind and the head is ahead?"* — the short version is that limb
proportions are an anomaly-scan question at 18 to 22 weeks, when the femur is
3 centimetres rather than 3 millimetres.

**So the recommendation here is to keep 22 May** — but this is a clinical
judgement and **it is Dra. Villafria's to make, not this handbook's.** The app
continues on 22 May because changing the date on the strength of a weaker
measurement would be the worse error, and because an unstable due date is itself
a problem.

**Honest limitation.** ACOG's Committee Opinion 700 sets the thresholds for when
a scan should replace an existing date — more than 7 days at this stage, and
this discrepancy is 8. **acog.org is blocked by this session's network policy,
so its full text could not be read here.** Secondary sources give the thresholds
consistently; the stronger claim that an established first-trimester date should
never be revised by a later scan appears on calculator sites and **could not be
verified in ACOG's own words**. Treat the threshold as real and the "never" as
unconfirmed.

**What to ask:** *"The CRL on 2 October gave 22 May and this scan gives 14 May.
Which are we working to, and is it going in the chart?"* Everything downstream
hangs on the answer — the anomaly scan window, any planned section date, and
what counts as term.

### The subchorionic hemorrhage is back

| Date | Age | Finding |
| --- | --- | --- |
| 18 Sept | 4w6d | 4.0 × 11.6 × 3.3 mm — **0.082 mL** |
| 2 Oct | 6w6d | **None seen** |
| **30 Oct** | **10w6d** | 11.0 × 5.5 × 4.3 mm — **0.1 mL** |

**Either it reformed, or it was there on 2 October and not seen.** Different
sonographer, different approach, and a small collection low at the inferior pole
is easy to miss. The second is at least as likely as the first.

**What matters more than its presence is its size, and it is tiny.** The report
rounds to 0.1 mL; the dimensions it gives work out at **0.136 mL** on the
ellipsoid formula the September report used, against **0.080 mL** then. So it is
**about 1.7 times the September volume — not "essentially unchanged", which is
what this log said first and is too generous.** In absolute terms it has gone
from **under two drops to under three**, which is why the growth does not change
the reading. Small subchorionic hemorrhages are common, most resolve,
and the ones that carry risk are the large ones taking up a meaningful fraction
of the sac. This is not that.

**It is not a reason to change anything** — but it is a reason to ask again
about activity, now that it is documented a second time, and to keep the red
flags screen in mind: fresh red bleeding is the thing to ring about, brown is
old blood draining.

### Things in this report worth knowing about

**The weight is the machine guessing, and there is a clean way to show it.** The
report names **Hadlock** as the formula. Hadlock's four-measurement equation was
built on fetuses from **14 weeks to term** — it has no business being run at
eleven. Feeding it the measurements actually on this report reproduces the
answer (44.8 g against the 46 g printed, so the right formula has been
identified). Then feed it **zeros — a fetus of no size at all** — and it
returns **22.9 grams.** The equation has a floor of nearly 23 g before it has
measured anything, so it cannot describe a real eleven-week fetus, which weighs
about **7 grams**. A 46 g answer at this stage is arithmetic, not a baby.

**And 46 g is a fourteen-week weight**, which is the same story told another way:
roughly 7 g at 11 weeks, 14 g at 12, 23 g at 13, 45 g at 14. The report's own
EDD would make the baby 12 weeks, where the chart says 14 g. **This is not a sign
of a large baby** — the 2 October crown-rump length rules that out flatly — it
is the formula off the end of its table, exactly like the femur.

**The heart rate is probably close to the fastest this heart will ever beat.**
It starts near 110 around week six, climbs to a peak of roughly 170 at nine or
ten weeks, then falls away for the rest of the pregnancy and settles near 140 at
term. 128 on 2 October was the climb; **163 now is at or just past the summit.**
At that rate it is about **235,000 beats a day**, a little over double Dani's own.

**The bleed is under three drops.** A drop is about 0.05 mL. 0.136 mL is 2.7 of
them — the thing that caused a fortnight of worry in September is a volume you
could lose off a fingertip.

**Several fields on this report do not belong at eleven weeks, and that is the
template's fault, not a finding.** It was written on the second- and
third-trimester form. "Cephalic presentation" is the clearest example: the baby
is swimming freely and will turn many times over, and which way up it lies does
not begin to matter until about **36 weeks**. "Normohydramnios" is a real
reassurance but is being judged against second-trimester cutoffs. The deepest
pocket of fluid measured 3.2 cm in a sac that at this stage holds perhaps
**40 mL in total — under three tablespoons.**

**That fluid is about to change into something else.** Right now it is mostly
fluid transferring across the membranes and the baby's own thin skin. The kidneys
have only just started working; **from about sixteen weeks the fluid is mostly
fetal urine**, and by twenty weeks the skin has sealed and the transfer stops.

**And the week itself is a boundary.** The embryonic period ends with week ten,
so at **10w6d this is days into the fetal period** — the organs are built, and
from here it is growth and finishing rather than construction. It is also why the
risk of structural damage from an exposure drops sharply after week ten. One
oddity of the timing: the intestines spend the previous weeks developing
**outside the abdomen, inside the base of the umbilical cord**, and move back in
around weeks ten to twelve. It is normal, it is why a gut-wall problem cannot be
diagnosed before about twelve weeks — and it is happening this week.

### The nuchal translucency was not measured

**This scan carries no NT measurement.** The NT window runs **11w0d to 13w6d**,
which on the current dating is **31 October to 20 November** — it opens tomorrow
and she has **three weeks**.

If NT screening is wanted, it has to be booked, and it has to happen inside that
window; it cannot be done late. **Ask whether this was meant to be the NT scan.**
Note that NT is the ultrasound and NIPT is the blood test — separate things in
overlapping windows, and declining one is not declining the other.

*Source: Makati Medical Center ultrasound report, 30 October 2026, 10:12. Verified 2026-10-30. Confidence: high on the findings as reported; high on the Hadlock and volume arithmetic, both recomputed from the report's own numbers; the dating recommendation is reasoning from the two scans, not a clinical decision.*

---

## 2 October 2026 — Consultation with Dra. Villafria · 6w6d

**Plain:** First full consultation. Progesterone prescribed, due date settled, the bleed had gone.

From notes taken at the visit. **These were captured by an automatic
note-taker, so names and numbers in them are treated as drafts until checked
against the paperwork** — three items below did not survive that check.

### The plan

| | |
| --- | --- |
| **Progesterone support** | **Dydrogesterone**, until 12 weeks |
| Folic acid | Continue for six more weeks |
| Prenatal vitamin | Switching to a smaller tablet, easier to swallow |
| Two further items | Names unverified — see below |
| Endocrinology referral | **Dr. Nerissa Ang-Golangco**, for the TSH — seen 31 Oct |
| Due date, as given | 22 May, give or take two weeks |

**Progesterone is now prescribed, and the reasoning is sound.** Until about
12 weeks the pregnancy is kept going by the **corpus luteum** — the cyst on the
left ovary that every scan has noted. After that the **placenta** takes over
hormone production, which is a steadier arrangement. That handover is the
*luteoplacental shift*, and the support bridges it. On the current dating,
**12 weeks falls on 7 November 2026**.

### Activity, as advised

- **No abdominal work** — no crunches, no sit-ups
- **No jumping or high-impact** anything
- **Light weights to about 5 lb** are fine
- **Walking is encouraged**
- **Working from home** recommended; currently going in two days a week
- **Stay away from the renovation site.** Dust, solvents and old paint are the
  reason, and the move-in can be postponed

### Three things in the notes that do not match the paperwork

**1. The heart rate.** The notes record **166 bpm**. The ultrasound report and
the image itself both read **128 bpm**. The notes also describe the rate as
*"slightly low but appropriate for age"* — a description that fits 128 at 6w6d
and does not fit 166. **128 is the documented figure** and the one this log
uses. Both are normal for the stage; the discrepancy is a transcription
artifact, not a clinical disagreement.

**2. "Thyroid crisis at delivery."** As written, that does not match the
finding. **Thyroid crisis — thyroid storm — is a complication of an
*overactive* thyroid.** The picture here is the opposite: a mildly *under*active
one. The risks that are actually established for untreated subclinical
hypothyroidism in pregnancy are **miscarriage and preterm birth**, which is
reason enough to treat it and is almost certainly what was said. Worth asking
Dr. Ang-Golangco to state the risk in her own words rather than relying on this line.

**3. "Next OB appointment in approximately 4 months."** Four months from
2 October is early February, which is **24w3d** — and that interval would skip
**both** of the first-trimester windows:

| | When | Where 4 months lands |
| --- | --- | --- |
| NT scan | 31 Oct – 20 Nov 2026 | Missed |
| NIPT, if wanted | from 24 Oct 2026 | Missed |
| Anomaly scan | 19 Dec 2026 – 16 Jan 2027 | Missed |

**Four *weeks* lands on 30 October at 10w6d**, which is exactly the right place —
the day before the NT window opens, and with progesterone running out at
12 weeks and needing review. That is near-certainly what was meant. **Confirm
the interval before leaving it four months.**

### On NIPT

Offered as optional, available 11–13 weeks, and **not strongly recommended**
given Dani's age and no family history. That is a defensible position: the
chance of the conditions NIPT screens for rises with maternal age, and at 27 the
prior probability is low.

Two things to keep straight, because they are easily conflated: **NIPT is a
blood test and the NT scan is an ultrasound.** They are different things in
overlapping windows. Declining NIPT is a reasonable choice; the NT scan is
standard first-trimester care and is not the same decision.

### Travel

**Japan in December**, at around **17–18 weeks** — the second trimester, which is
the best window there is for travel. Dra. Villafria is aware. Much walking
expected; sensible shoes advised. *Note: the prayer calendar still carries a
Korea trip for 5–9 December. **Resolved on 24 October: it is Japan, 12–16
December.** The calendar and the travel section now carry those dates.*

### Also

**Telling the family this weekend.**

*Source: consultation notes, 2 October 2026, captured by an automatic note-taker and reconciled against the ultrasound report of the same morning. Confidence: high for the plan as recorded, **low for any drug name or number not independently confirmed**.*

---

## 2 October 2026 — Follow-up scan · 6w6d · **heartbeat**

**Plain:** The heartbeat was seen for the first time — 128 beats a minute.

**Makati Medical Center**, Section of Maternal & Fetal Medicine and OB-GYN
Ultrasound. Attending: **Dr. Maria Fe P. Villafria**. Scanned by **Dr. Sharon
Leah R. Enghog**, FPOGS, FPSUOG. First trimester ultrasound, outpatient.

| | Finding |
| --- | --- |
| **Cardiac rate** | **128 beats per minute** |
| **Crown-rump length** | **8.5 mm → 6 weeks 6 days** |
| **Subchorionic hemorrhage** | **None** |
| Gestational sac | Single, regular in shape, upper in location |
| Yolk sac | 3.6 mm |
| Uterus | 70.8 × 67.3 × 61.9 mm, anteverted, homogeneous, regular |
| Cervix | 34.6 × 28.5 × 34.2 mm, **long and closed** |
| Right ovary | 34.2 × 26.6 × 18.5 mm (8.9 mL) |
| Left ovary | 34.8 × 30.1 × 21.6 mm (11.9 mL), corpus luteum 23.0 × 15.5 mm |
| Cul-de-sac | No fluid. Not adherent, positive sliding sign |
| **Ultrasound EDD** | **22 May 2027** |

**Impression as reported:** Single live intrauterine pregnancy, 6 weeks and 6
days by crown-rump length. No subchorionic hemorrhage. Normal-sized uterus, long
cervix. Normal-sized ovaries with corpus luteum in the left. EDD 22 May 2027.

### There is a heartbeat

**128 beats per minute at 6w6d.** That is squarely where it should be — the
embryonic heart starts around 100 and climbs through the following fortnight to
roughly 170 by weeks 9 to 10, so 128 at not-quite-seven-weeks is on the expected
curve rather than at either edge of it.

This is the milestone that changes the odds. Once a heartbeat is seen at around
seven weeks in a pregnancy with no bleeding, the chance of continuing is
**high** — the published figures sit in the 90s. The first three weeks of
uncertainty since 18 September are over.

### The subchorionic hemorrhage has gone

The September scan found a collection at the inferior pole, 4.0 × 11.6 × 3.3 mm,
volume 0.082 mL. This report records **none**. Not smaller — absent. That is the
usual course for a small one, and it is the single best outcome that line could
have had.

The cul-de-sac findings back it up: no free fluid, positive sliding sign, same
as before.

### The date is now settled

**22 May 2027**, by crown-rump length. See the dating section of the guide for
what moved and why. Two things worth noting here:

**The scan agrees with Dani, not with the chart.** The implied last period is
**15 August** — the date she gave from the start, against the chart's 14th.

**The second number on the report is not a disagreement.** The header reads AOG
7 weeks 2 days, because the ultrasound machine was set to an assumed LMP of
12 August. The measurement is 6w6d. Where a machine's assumed date and a
measured embryo disagree, the measurement wins; the header is arithmetic on an
input, not a finding.

### Everything else is as it should be

**Cervix long and closed** — 34.6mm, which is what you want and will be measured
again at the anomaly scan. **Corpus luteum still present** on the left and
slightly smaller than in September (23.0 × 15.5 against 24.2mm), which is the
expected course as the placenta takes over hormone production over the next few
weeks. **Uterus noticeably larger** than three weeks ago — 70.8mm against
58.5mm. **Yolk sac 3.6mm**, within normal.

*Source: Makati Medical Center first-trimester ultrasound report, 2 October 2026, 09:33. Verified 2026-10-02. Confidence: high.*

---

## 18 September 2026 — First OB scan · 4w6d

**Plain:** First scan. Too early to see the baby, but the sac was in the right place. A small bleed was found, which later cleared.

**Makati Medical Center**, Department of Obstetrics and Gynecology, Section of
Maternal & Fetal Medicine and OB-GYN Ultrasound.
Attending: **Dr. Maria Fe P. Villafria**. Scanned by Dr. Ma. Linda E. Quevedo,
FPOGS, FPSUOG, FPSMFM. First trimester ultrasound, outpatient. G1 P0.

### Measurements

| | Finding |
| --- | --- |
| **Gestational sac** | Single, regular in shape, **upper uterine segment** |
| Mean sac diameter | 6.1 mm → **5w2d** |
| Yolk sac | 1.1 mm, present |
| Embryo (CRL) | Not yet seen |
| Cardiac activity | Not yet appreciated |
| Developing placenta | Not yet seen |
| **Subchorionic hemorrhage** | Inferior pole, 4.0 × 11.6 × 3.3 mm — **volume 0.082 mL** |
| Uterus | 58.5 × 58.6 × 54.6 mm, anteverted, homogeneous, regular |
| Cervix | 43.9 × 29.1 × 30.7 mm, **long and closed** |
| Right ovary | 27.6 × 13.4 × 14.4 mm (2.8 mL), no other findings |
| Left ovary | 39.5 × 43.5 × 22.5 mm (20.3 mL), **corpus luteum 24.2 mm** |
| Cul-de-sac | No fluid. Not adherent, **positive sliding sign** |
| Blood pressure | **120/70** |

**Impression as reported:** Early intrauterine pregnancy, 5 weeks 2 days by mean
sac diameter. Subchorionic hemorrhage seen. Normal ovaries with corpus luteum in
the left.

**Recommendation as reported:** Repeat scan after 1–2 weeks to confirm fetal
viability, or earlier if clinically indicated.

### What the good news is

**The pregnancy is in the right place.** "Single, regular in shape, located in
the upper uterine segment" is the single most important line on this report. The
main thing an early scan looks for is an ectopic pregnancy, and this rules it
out. The cul-de-sac finding supports it — no free fluid, positive sliding sign,
which means no blood in the pelvis and no adhesions.

**The yolk sac is there.** Its appearance is the expected next milestone after
the sac itself, and it confirms this is a true gestational sac rather than a
pseudosac. It is the structure feeding the embryo until the placenta takes over.

**No heartbeat yet is normal at 5w2d, not a bad sign.** Cardiac activity is
usually first seen around 6 weeks, and a crown-rump length is generally
measurable from about then too. Finding neither at 5w2d is exactly what the
timetable predicts. This is precisely why the repeat scan is scheduled — not
because anything looked wrong.

**The corpus luteum is doing its job.** It is the structure left behind after
ovulation, and it produces the progesterone holding the pregnancy up until the
placenta takes over around weeks 8–10. At 24.2 mm it explains why the left ovary
(20.3 mL) is so much larger than the right (2.8 mL). Both were reported normal.

**The cervix is long and closed**, which is what you want at every stage.

### The subchorionic hemorrhage — read this part carefully

A subchorionic hemorrhage is a small pocket of blood between the membrane
surrounding the pregnancy and the wall of the uterus. It is a common finding.

**Hers is very small: 0.082 mL.** For scale, that is under a tenth of a
millilitre — a fraction of a drop. Size is the thing that matters most in the
research, and small is the category you want to be in.

Being straight about what the evidence says, because it cuts both ways:

- A first-trimester SCH is associated with a modestly increased risk of
  miscarriage — around a 1.9× odds ratio in a large 2024 singleton study.
- **But size drives it.** Miscarriage was around 18.8% with large hematomas
  against 7.7% with small ones. The raised abruption risk attached specifically
  to large collections.
- One honest counterweight: diagnosis *before* 7 weeks was itself associated with
  higher risk, and this was found at 5 weeks. So the early timing is a reason to
  take the follow-up scan seriously rather than to relax entirely.
- **Most small SCHs resolve on their own** and the pregnancy continues normally.

**On activity:** the evidence does not support routine bed rest, and studies have
not found that SCH diagnosed in early pregnancy changes delivery method or drives
adverse outcomes across the board. But **this is exactly the question to put to
Dra. Villafria**, because it has two concrete consequences here:

- **The November marathon walk.** Ask specifically. Depending on the event date
  that falls somewhere in weeks 11–16.
- **Travel.** Vietnam was cancelled on 18 September, which removes the nearest
  conflict. Japan, 12–16 December, is the next trip, at 17 weeks.

**How Dra. Villafria described it:** *minor bleeding.* That is the plain-language
name for exactly this finding — a subchorionic hemorrhage **is** a small bleed,
sitting between the membrane and the uterine wall. "Minor" matches the
measurement: 0.082 mL, at the small end of the scale that the research says
drives the risk.

**Seeing blood versus having a bleed are different things.** The collection on
the scan is internal. Many women with an SCH never see any bleeding at all. Some
have brown or pink spotting as it drains, which is old blood leaving and is
common rather than alarming.

**What to report, and how fast:**

| What | What to do |
| --- | --- |
| Brown or pink spotting, no pain | Tell Dra. Villafria at the next contact. Normal with a known SCH. |
| Fresh red bleeding, light | Call the same day. |
| Bleeding like a period, or with clots | **Call now.** |
| Soaking a pad in an hour | **Makati Med ER.** |
| Cramping that builds, or one-sided pain | **Call now**, whatever the bleeding is doing. |
| Any fluid leaking | Call now. |

There is no prize for waiting it out, and no such thing as wasting her time with
this. A call that turns out to be nothing is the correct outcome.

### The dating, reconciled

The report gives **LMP 14 August 2026** and **EDC 21 May 2027**. That checks out
exactly: 14 Aug + 280 days = 21 May, Naegele's rule on a 28-day cycle.

| Source | EDD | Notes |
| --- | --- | --- |
| **Report EDC (LMP 14 Aug, 28-day cycle)** | **2027-05-21** | The chart date |
| Dani's recalled LMP 15 Aug, 28-day cycle | 2027-05-22 | One day out from the chart |
| Dani's recalled LMP 15 Aug, 29-day cycle | 2027-05-23 | The app's previous date |
| Mean sac diameter, 5w2d | 2027-05-19 | Printed on the film as 05/19/2027 |

Two small discrepancies worth knowing about, neither of them a problem:

1. **The report has LMP 14 August; Dani recalled the 15th.** A one-day
   difference, and the clinic's date is the one the chart runs on.
2. **The header says AOG 5w0d; the sac says 5w2d.** The header is LMP dating,
   the impression is sac dating. They disagree by 2 days.

**Two days is well inside the threshold for redating.** ACOG Committee Opinion
700 replaces LMP dating with scan dating at 8w6d or earlier only when the two
disagree by **more than 5 days**. It does not here, so LMP dating stands — and
those thresholds are written for crown-rump length anyway, which this scan could
not measure. A mean sac diameter is not a recommended dating measurement.

**At the time, the app used 2027-05-19 — the date printed on the scan film.**

Her paperwork carried both. The report header gave EDC 21 May from LMP dating;
the film printed EDD 05/19/2027 from the sac. The app followed the film, because
that was the dating Dani had been given and the reason she read 5w2d on
18 September rather than 5w0d.

> **Superseded on 2 October 2026.** The crown-rump length measured that day gives
> **22 May 2027**, and that is the date the app runs on now. The reasoning above
> is kept as a record of what was known in September, not as current guidance.
> It also called this correctly: the gap was inside the redating threshold,
> neither date was wrong, and the CRL settled it.

### Actions — all closed by the 2 October scan

- [x] **Book the repeat scan for 28 September – 5 October.** Done, 2 October.
- [x] **Ask about the SCH and activity.** Moot: the hemorrhage had resolved.
- [x] **Progesterone support.** Moot for the same reason.
- [x] **Confirm which due date.** Settled: neither. The CRL gives **22 May**.
- [ ] Start or confirm folic acid, if not already.

### The Vietnam conflict, resolved

The repeat scan window (28 Sept – 5 Oct) overlapped the planned Vietnam trip in
early October. **Vietnam was cancelled on 18 September**, so the conflict is
gone and the scan can be booked anywhere in the window.

The scan itself still matters just as much. Book it.

### Next

**Repeat scan, 28 Sept – 5 Oct 2026.** Confirming fetal viability — cardiac
activity and crown-rump length.

*Sources: [ACOG Committee Opinion 700 — Methods for Estimating the Due Date](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date); [First-trimester subchorionic hematoma and pregnancy loss, Scientific Reports 2024](https://www.nature.com/articles/s41598-024-81759-3); [Subchorionic hemorrhage, StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK559017/); [Subchorionic hemorrhage in first-trimester pregnancies, Radiology](https://pubs.rsna.org/doi/10.1148/radiology.200.3.8756935). Verified 2026-09-18. Confidence: high on the report transcription and the dating arithmetic; high on the ACOG threshold; medium on SCH prognosis, where study populations and size definitions vary.*

---

## 18 September 2026 — Thyroid, fasting glucose and vitamin D · 4w6d

**Plain:** One thyroid number came back high. Blood sugar was normal and vitamin D was just under the line.

**Lab 26596449, page 2.** Same report as the hepatitis and rubella serology,
same draw, released 18 September 12:02. Page 1 was the only page seen until
29 September.

| Test | Result | Reference |
| --- | --- | --- |
| Glucose (fasting) | 76 mg/dL | 74 – 99 |
| Total T3 | 1.11 ug/dL | 0.85 – 2.02 |
| Total T4 | 10.06 ug/dL | 5.15 – 14.12 |
| **Vitamin D, total** | **29.6 ng/mL** — flagged low | 30.0 or above is sufficient |
| **TSH** | **5.130 uIU/mL** — flagged high | 0.270 – 4.200 |

### The TSH is the one thing in this pregnancy that needs a decision

**TSH 5.13 against a ceiling of 4.20 — and pregnancy uses a lower ceiling
still, commonly 4.0 in the first trimester.** With a normal T4 beside it, that
pattern has a name: **subclinical hypothyroidism**. Not an emergency, not a
crisis, and not something to leave sitting either.

**Why it matters more in pregnancy than it would otherwise.** The baby cannot
make any thyroid hormone of its own until around week 12 and runs entirely on
yours until then. Subclinical hypothyroidism in pregnancy is associated with a
raised risk of miscarriage and preterm birth. The evidence that treating it
improves the child's later neurocognitive outcomes is *not* strong — that is
worth knowing so nobody oversells it — but the pregnancy-loss association is
why guidelines lean towards treating rather than watching.

**Timing makes this more striking, not less.** hCG mildly stimulates the thyroid
and normally pushes TSH *down* through the first trimester, reaching its lowest
point around **weeks 8–14**, tracking the hCG peak at roughly 8–12 weeks. This sample was drawn at **4w6d**, so the number was
taken before much of that dip, and it was still above range.

**What decides the treatment is a test you have not had: TPO antibodies.**
Under the 2017 American Thyroid Association guidance:

| Situation | What the guidance says |
| --- | --- |
| TPO antibodies **positive**, TSH above the pregnancy range | **Treat** |
| TPO antibodies **negative**, TSH above 10 | **Treat** |
| TPO antibodies **negative**, TSH above the pregnancy range but under 10 | **Consider treating**, aiming to bring TSH to 2.5 or below |

At 5.13 you are in the third row unless the antibodies come back positive, in
which case the first. Either way the treatment is **levothyroxine**, typically
started at 25–50mcg — a cheap daily tablet, taken on an empty stomach, kept
apart from iron and calcium by several hours. It is one of the most
well-established medications in pregnancy.

**One technical point worth raising with her.** What was measured was **total**
T3 and T4, not **free** T4. Oestrogen raises thyroxine-binding globulin sharply
in pregnancy, which inflates the total figures by roughly half by mid-pregnancy.
Total T4 is the wrong denominator from here on; **free T4** is the pregnancy
test. At 4w6d the distortion is still small, so the 10.06 is probably a fair
reading — but any repeat should be free T4.

**What to ask for:** TPO antibodies, free T4, and a repeat TSH. All three from
one draw.

### The fasting glucose is normal

**76 mg/dL** against 74–99, and comfortably under the 92 that pregnancy uses as
its fasting threshold. It sits alongside the HbA1c of 5.2%, and the two together
are the baseline the OGTT at 24–28 weeks will be read against. Nothing to do.

### Vitamin D is 0.4 below the line

**29.6 ng/mL** against the lab's own sufficiency cutoff of 30.0. Technically
insufficient; practically, borderline, and the least urgent thing on the page.
Deficiency is common in Metro Manila despite the sunshine, because of sun
avoidance and long days indoors. The fix is a daily supplement — the prenatal
vitamin usually contains some already, so the question for Dra. Villafria is
whether what you are taking is enough rather than whether to start something
new.

*Source: Makati Medical Center, Lab 26596449 page 2, released 18 September 2026. Treatment thresholds from the [2017 American Thyroid Association guidelines](https://www.e-lactancia.org/media/papers/TiroidesLevotiroxinaLiotironinaBFGuia-Thyr2017.pdf) and [NHS Lothian's summary of subclinical hypothyroidism in pregnancy](https://apps.nhslothian.scot/refhelp/guidelines/endocrinology/thyroid-conditions-and-pregnancy/subclinical-hypothyroidism-and-pregnancy/). Verified 2026-09-29. Confidence: high for the result, high for the guidance, and **this is a summary of published guidance, not a treatment decision — that is Dra. Villafria's.***

---

## 18 September 2026 — Complete blood count · 4w6d

**Plain:** Blood count normal. Not anaemic, and the clotting cells are fine — so the easy bruising is not a clotting problem.

**Lab 26596440**, Hematology. Ordered 4 September, released 18 September
10:48. Retrieved from the Makati Med portal on 29 September, eleven days after
it was released and after three separate questions had been blocked on it.

| | Result | Reference |
| --- | --- | --- |
| **Haemoglobin** | **13.5 g/dL** | 12.3 – 16.0 |
| Red blood cells | 4.68 ×10⁶/µL | 4.50 – 5.10 |
| Haematocrit | 41.1 % | 35.9 – 48.0 |
| MCV | 88 fL | 80 – 96 |
| MCH | 29 pg | 27.5 – 33.2 |
| **MCHC** | **32.8 %** — flagged low | 33.4 – 35.5 |
| RDW | 12.3 % | 11.6 – 14.6 |
| White blood cells | 5.91 ×10³/µL | 4.40 – 11.00 |
| Neutrophils / Lymphocytes | 60 % / 31 % | 40–70 / 22–43 |
| Monocytes / Eosinophils / Basophils | 6 % / 2 % / 1 % | 0–7 / 0–4 / 0–1 |
| **Platelets** | **209,000 /µL** | 150,000 – 450,000 |
| MPV | 11.9 fL | 7.00 – 12.00 |

### Platelets are normal, so the bruising is not a clotting problem

**209,000** sits comfortably in range. Gestational thrombocytopenia is the
common reason platelets drop in pregnancy and this is nowhere near it —
spontaneous bruising from low platelets belongs to counts far below this.
Bruising more easily is instead the ordinary hormonal one: oestrogen and
progesterone make small vessels more fragile, blood volume is climbing, and
shins meet furniture.

This is also the number an anaesthetist wants before an epidural, so the
booking baseline is now on file.

### Not anaemic — but this still does not settle iron

**Haemoglobin 13.5** is comfortably normal, and well above the 11.0 g/dL
first-trimester threshold for anaemia in pregnancy. The supporting indices agree:
**MCV 88** and **MCH 29** are mid-range, and small, pale red cells are what iron
deficiency produces. **RDW 12.3** is normal too, and RDW usually rises early in
iron deficiency, before anything else moves.

That is a genuinely good picture. **It still does not answer the ferritin
question**, because haemoglobin measures whether the tank has run dry, not how
much is left in it. A first-trimester haemoglobin catches only about 30% of
people whose ferritin is already low, and demand climbs steeply from the second
trimester. Ferritin remains worth asking for — the difference now is that it is
a stock-check rather than a worry.

### The one flagged value is a non-finding

**MCHC 32.8** against a floor of 33.4 is the only thing the lab marked. It is
not measured; it is calculated from the two numbers above it — haemoglobin
divided by haematocrit, ×100. Doing that by hand: 13.5 ÷ 41.1 × 100 = **32.8**.
It is the least informative of the red cell indices and the one most prone to
analyser quirks.

What would make a low MCHC meaningful is company: a low MCV, a low MCH, a raised
RDW, a low haemoglobin. **All four are normal here.** A value 0.6 below a
reference floor, alone, with every related index mid-range, is noise. Worth one
sentence to Dra. Villafria for completeness, not worth thinking about.

*Source: Makati Medical Center, Department of Pathology and Laboratories, Lab 26596440, released 18 September 2026. Pregnancy anaemia thresholds per ACOG. Verified 2026-09-29. Confidence: high.*

---

## 18 September 2026 — Booking bloods, serology and urinalysis · 4w6d

**Plain:** Every infection screen was clear, and you are immune to rubella and hepatitis B.

**Makati Medical Center**, Department of Pathology and Laboratories. Ordered
4 September 2026 by Dr. Marinette Tuason Sto. Domingo; collected and released
18 September.

### Serology and infection screen — Lab 26596449, 26596452

| Test | Result | Reading |
| --- | --- | --- |
| **Rubella IgG** | Reactive, **219.0 IU/mL** | **Immune.** The result you want. |
| **HBsAg** | Nonreactive | No hepatitis B infection. |
| **Anti-HBs** | Reactive, **288.00 IU/L** | **Immune, from vaccination.** |
| **Anti-HCV** | Nonreactive | No hepatitis C. |
| **RPR (qualitative)** | Nonreactive | Syphilis screen negative. |

**Two of these come with lab boilerplate that reads worse than the result is.
Read this before you read the report.**

**Rubella IgG reactive means protected, not infected.** The printed comment
— *"reactive result suggests possible infection"* — is generic text attached to
the assay, not a finding about her. IgG is the long-term antibody: it is what
remains after childhood MMR vaccination or a past infection, and its presence is
the definition of immunity. Acute infection would show as **IgM**, which was not
what was measured. At 219 IU/mL she is far above the usual protective threshold
of around 10 IU/mL.

This matters more than almost any other line on the page. Rubella caught during
early pregnancy is one of the few infections that causes serious congenital
harm, and there is no way to vaccinate against it while pregnant. **Being
already immune removes that risk entirely.**

**Anti-HBs reactive with HBsAg nonreactive is the textbook vaccinated picture.**
The comment says "current or past infection, or recent vaccination" — but read
the two lines together and it resolves cleanly: HBsAg is the marker of actual
infection, and it is **negative**. Anti-HBs is the protective antibody, and at
288 IU/L it is a strong titre (above 10 is considered protective). She is
vaccinated and immune, not a carrier. Practically, this means **the baby will
not need hepatitis B immunoglobulin at birth** on her account.

### HIV screen — Accession 26-09-1131

| Test | Result | Cut-off | Reading |
| --- | --- | --- | --- |
| **HIV Ag/Ab (screening)** | **0.31 S/CO** | 1.0 | **Nonreactive.** Negative. |

Collected and released 18 September, same batch as the rest. Method:
**chemiluminescent microparticle immunoassay (CMIA)**.

**What the number means.** S/CO is "signal to cut-off" — the sample's signal
divided by the line the lab draws for a positive. Anything **under 1.0 is
negative**, and 0.31 is comfortably under it. It is not a percentage and not a
viral load; there is no such thing as a "better" negative than another.

**Ag/Ab is the fourth-generation test**, which looks for two things at once: the
p24 **antigen**, which the virus itself sheds within about two weeks of
infection, and the **antibodies** the body makes over the following weeks.
Catching the antigen is what makes it far more sensitive in the early window
than the older antibody-only tests.

**The footnote is standard text, not a caveat about her.** Every HIV report
carries it: a nonreactive result cannot exclude a very recent exposure, because
nothing detectable has had time to appear. It is printed on all of them.

**Why it is on the prenatal panel at all.** It is offered to everyone in
pregnancy, and the reason is simple and worth knowing: when HIV is known about,
treatment in pregnancy brings the chance of passing it to the baby to under 1%.
Undiagnosed, it is far higher. The test is on the list because the outcome is so
changeable, not because anything was suspected.

**This closes the infection screen.** Rubella, hepatitis B, hepatitis C,
syphilis and HIV were the five, and all five are now back and clear.

### Chemistry — Lab 26596443

| Test | Result | Reference |
| --- | --- | --- |
| **Hemoglobin A1c (NGSP)** | **5.2 %** | Less than 5.7 % |
| Hemoglobin A1c (IFCC) | 33 mmol/mol | Less than 39 |

Normal, with room to spare. The 5.7–6.4 % band is where increased diabetes risk
starts, and 6.5 % and above is the diagnostic range. **A useful baseline going
into the OGTT at 24–28 weeks** — it means she starts this pregnancy with normal
glucose handling, so a later abnormal OGTT would be genuinely gestational rather
than something pre-existing that had gone unnoticed.

### Routine urinalysis — Lab 26596441

| | Result |
| --- | --- |
| Colour / transparency | Yellow, clear |
| pH | 7.0 (ref 4.8–7.8) |
| **Specific gravity** | **1.002 — flagged low** (ref 1.015–1.025) |
| **Protein** | **Negative** |
| Glucose, ketones, bilirubin | Negative |
| **Nitrites, leucocyte esterase** | **Negative** |
| Blood | Negative |
| RBC / WBC / epithelial cells | 0 /HPF |
| Bacteria | 10 /HPF (ref 0–50) |
| Crystals, casts | None seen |

**Clean.** Three things worth naming:

- **Protein negative** is the pre-eclampsia baseline. Pre-eclampsia is high blood
  pressure *plus* protein in the urine, so a clean booking sample beside a
  booking BP of 120/70 is exactly the pair of numbers she wants on file.
- **No sign of a urinary infection** — nitrites, leucocyte esterase and WBCs all
  negative. Worth noting because UTIs are common in pregnancy, often silent, and
  matter more than they do otherwise.
- **The low specific gravity just means very dilute urine** — she was well
  hydrated when she gave the sample. Not a problem in itself. The only caveat is
  that a very dilute sample is slightly less sensitive, so faint findings can be
  missed. Nothing to redo on its own.

### Actions

- [ ] **Get the blood type and Rh status.** Not in this set, and it is standard
      booking work. See the note below on why it is not urgent.
- [ ] **Ask for the hematology / CBC result** (Lab 26596440). It was released the
      same morning but is not in this batch — that is the haemoglobin and
      platelet baseline, and anemia is common in Philippine pregnancies.
- [ ] Confirm whether **HIV screening** was included; it is standard in the
      Philippine prenatal panel and is not among these reports.
- [ ] Mention the Pap smear inflammation note at the next visit.

### On Rh, since there is a bleed

The instinct with any first-trimester bleeding is to worry about anti-D
immunoglobulin. **Current guidance says not to.** ACOG's 2024 clinical practice
update states that patients under 12 weeks with vaginal bleeding or pregnancy
loss **do not require routine Rh testing, and RhIg prophylaxis is not
recommended** — recent evidence found fetal red cells in maternal circulation
stayed below the sensitization threshold in 99.8% of cases before 12 weeks.
SOGC, RCOG and WHO have moved the same way.

So: still get the blood type, because it is needed for the 28-week anti-D dose
and for delivery. But it is **not an emergency because of this bleed**, and it
can be added to the next blood draw.

### Next

Repeat scan, 28 Sept – 5 Oct. Chase the CBC and blood type.

*Sources: [ACOG Clinical Practice Update — Rh D Immune Globulin at Less Than 12 Weeks](https://pubmed.ncbi.nlm.nih.gov/39255498/); [ASRM position statement on Rho(D) immune globulin in the first trimester (2026)](https://www.asrm.org/practice-guidance/practice-committee-documents/position-statement-on-rhod-immune-globulin-administration-in-the-first-trimester-2026/); American Diabetes Association HbA1c thresholds, as printed on the report. Verified 2026-09-18. Confidence: high on the result readings; high on the Rh guidance.*

---

## 4–5 September 2026 — Pap smear · pre-pregnancy work-up

**Plain:** Pap smear normal.

**Makati Medical Center**, Lab CF2608270. Cytology, conventional processing.
Requesting clinician: Dr. Marinette Tuason Sto. Domingo. Reported by
Dr. Alejandro E. Arevalo, MD, FPSP.

| | Result |
| --- | --- |
| Clinical impression | Essentially normal gyne findings |
| Adequacy of specimen | Satisfactory for evaluation |
| **General categorization** | **Negative for intraepithelial lesion or malignancy** |
| Comments | Inflammation |
| LMP recorded | **14 August 2026** |

**"Negative for intraepithelial lesion or malignancy" — NILM — is a normal Pap.**
No precancerous or cancerous cells. That is the whole point of the test and it
came back clear.

**The inflammation note is common and usually non-specific.** It describes what
the cells looked like, not a diagnosis. It can follow a minor irritation, a
recent infection, or nothing identifiable at all. It is worth mentioning at the
next visit so Dra. Villafria can decide whether it needs anything, but on its own
beside a NILM result it is not a finding to chase.

**One useful side effect:** this report independently records **LMP 14 August
2026** — written down two weeks before the scan, for a different purpose, by a
different department. That is third-party corroboration of the date the whole
dating calculation rests on.

---

## 4 September 2026 — What was ordered, and what came back

**Plain:** A record of which tests were asked for and which ones actually came back.

The request form, signed by **Dr. Marinette Tuason-Sto. Domingo** (Lic. 88082)
and addressed to the Makati Med laboratory, ordered **twelve** tests. **All
twelve results are in hand.**

Three of them spent eleven days appearing to be missing because they sit on
**page 2 of Lab 26596449** — the same report as the hepatitis and rubella
serology, whose page 1 carries no hint that the thyroid, the fasting glucose and
the vitamin D are overleaf. Worth remembering for every report from here: **check
the page count in the top right corner.**

### Everything ordered, against everything received

| # | Test | Ordered | Received | Result | Where it is |
| --- | --- | --- | --- | --- | --- |
| 1 | CBC | yes | **yes** | Normal. Hb 13.5, platelets 209,000, WBC 5.91 | Portal 26596440 |
| 2 | Urinalysis | yes | **yes** | Clean. No protein, no infection | Portal 26596441 |
| 3 | FBS (fasting sugar) | yes | **yes** | 76 mg/dL — normal | Portal 26596449 **page 2** |
| 4 | HbA1c | yes | **yes** | 5.2 % — normal | Portal 26596443 |
| 5 | **T3, T4, TSH** | yes | **yes** | T3 and T4 normal. **TSH 5.13 — high** | Portal 26596449 **page 2** |
| 6 | HBsAg | yes | **yes** | Nonreactive — no hepatitis B | Portal 26596449 |
| 7 | Anti-HBs | yes | **yes** | Reactive 288 — immune | Portal 26596449 |
| 8 | Anti-HCV | yes | **yes** | Nonreactive — no hepatitis C | Portal 26596449 |
| 9 | Rubella IgG | yes | **yes** | Reactive 219 — immune | Portal 26596449 |
| 10 | Vitamin D (25-OH) | yes | **yes** | 29.6 ng/mL — just under the 30 cutoff | Portal 26596449 **page 2** |
| 11 | RPR | yes | **yes** | Nonreactive — syphilis screen clear | Portal 26596452 |
| 12 | HIV Ag/Ab | yes | **yes** | Nonreactive, 0.31 S/CO | **Paper only** — Accession 26-09-1131 |

### Ordered separately, outside that form

| Test | Received | Result | Where it is |
| --- | --- | --- | --- |
| Pap smear | **yes** | NILM — normal. Comment: inflammation | Portal CF2608270 |
| First OB ultrasound | **yes** | Intrauterine, 5w2d, subchorionic hemorrhage | **Paper and films only** |
| Blood pressure | **yes** | 120/70 | Clinic, 18 Sept |

### Never ordered — the boxes are blank, so these were choices

| Test | Verdict |
| --- | --- |
| **Blood typing with Rh** | **Done — Rh positive.** No anti-D needed at 28 weeks or after the birth. |
| **Ferritin** | **Needs adding.** Not on the form at all. The CBC rules out anaemia but says nothing about iron stores. |
| **Varicella IgG** | **Ask.** Chickenpox immunity. Often skipped where childhood infection is known — check that was the reasoning. |
| 75g OGTT | Correct to omit. Belongs at 24–28 weeks. |
| Group B strep swab | Correct to omit. Belongs at 36–37 weeks. |

**Running total: 12 ordered, 12 received, 0 missing, 3 to add.** Eleven results
normal. One — the TSH — needs a decision.

### The portal has been checked, and it holds six results

Checked 29 September. The Makati Med portal lists **Laboratory 6** and **zero**
under every other section — Radiology, CVDL-Heart Station, Breast Clinic,
Pulmonary, Nuclear Medicine, Other Centers.

| Result ID | Section | Released | What it is |
| --- | --- | --- | --- |
| CF2608270 | Cytology | 5 Sept | Pap smear |
| 26596440 | Hematology | 18 Sept | CBC |
| 26596441 | Clinical microscopy | 18 Sept | Urinalysis |
| 26596443 | Clinical chemistry | 18 Sept | HbA1c |
| 26596449 | Clinical chemistry | 18 Sept | Hepatitis and rubella serology |
| 26596452 | Serology | 18 Sept | RPR |

**Six result IDs, twelve results.** The count is right and the conclusion drawn
from it on 29 September — that three tests were missing — was wrong: one of
those six PDFs runs to two pages and carries five results rather than four. A
portal index counts documents, not tests.

**The portal is not a complete record, so do not treat it as one.** Two results
that exist are absent from it: the **HIV screen** (Accession 26-09-1131, issued
on paper) and the **18 September ultrasound**, which is why Radiology reads zero
despite the scan having happened. Anything that arrives on paper stays on paper.

### What the three newly-missing results would tell you

**The thyroid panel is the one to chase first.** Thyroid demand rises sharply in
the first trimester — the baby cannot make its own thyroid hormone until about
week 12 and relies entirely on yours until then. An underactive thyroid is
common, and its symptoms are exhaustion, feeling cold, low mood and weight
change, every one of which is indistinguishable from ordinary early pregnancy.
It is found by a blood test and treated with a cheap daily tablet. Missing it
is the expensive outcome; finding it is trivial.

Rough first-trimester reading: **TSH up to about 4.0** is generally treated as
normal, though laboratories set their own pregnancy ranges and guidance has
moved on this. Between **2.5 and 4.0**, some guidelines suggest checking thyroid
antibodies (TPO) before deciding anything. Above 4.0 with a normal free T4 is
*subclinical hypothyroidism*, which in pregnancy is usually treated.

**The fasting blood sugar** pairs with the HbA1c already back at 5.2%, which was
reassuring on its own. In pregnancy a fasting glucose **under 92 mg/dL** is
normal; 126 or above would point to diabetes that predates the pregnancy rather
than a gestational one. Together the two make the baseline that the OGTT at
24–28 weeks is compared against.

**The vitamin D** is the least urgent and still worth having. Deficiency is
common in Metro Manila despite the sunshine, precisely because of sun avoidance.
Above **30 ng/mL** is comfortable; below **20** is deficient. It is corrected
with an inexpensive daily supplement, and the pregnancy vitamin usually contains
some already.

*Source: the signed laboratory request form, photographed 29 September 2026, read against the results received. Thyroid and vitamin D thresholds from [American Thyroid Association](https://www.thyroid.org/hypothyroidism-in-pregnancy/), [Korean Thyroid Association 2023 guidelines](https://www.e-enm.org/journal/view.php?doi=10.3803%2FEnM.2023.1696) and [ACOG on vitamin D screening](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2011/07/vitamin-d-screening-and-supplementation-during-pregnancy). Verified 2026-09-29. Confidence: high for the reconciliation, medium for the thresholds, which are laboratory- and guideline-dependent.*

---

## Template for the next entry

Copy this block. The site picks up any `## ` heading dated `YYYY-MM-DD`.

```
## <date> — <type> · <week>

**<facility>**. Attending: <name>.

### Measurements
| | Finding |
| --- | --- |
| Blood pressure | |
| Weight | |

### What it means

### Actions
- [ ]

### Next
```

### Worth recording every visit

Blood pressure, weight, urine dip (protein and glucose), and from around 20
weeks fundal height. From 24 weeks, fetal heart rate. These are the numbers that
only mean something as a trend — which is the entire reason for keeping this log.

---

## Plain English

Every abbreviation and piece of jargon used anywhere in this handbook, in
ordinary words. If something you were told isn't here, it belongs here — add it.

### On the scan report

| Term | What it means |
| --- | --- |
| **AOG** | Age of gestation. How far along you are, in weeks and days. |
| **EDD / EDC** | Estimated due date / estimated date of confinement. Same thing, two names. |
| **LMP** | Last menstrual period — the first day of your last period. Dating counts from here. |
| **Gestational sac** | The fluid-filled bubble the baby grows inside. The first thing visible on a scan. |
| **Yolk sac** | A small ring inside the sac that feeds the embryo until the placenta takes over. Seeing it is a good sign. |
| **MSD** | Mean sac diameter. The average width of that bubble, used to estimate dating very early on. |
| **CRL** | Crown-rump length. The baby measured head to bottom — the most accurate way to date a pregnancy. |
| **Subchorionic hemorrhage** | A small pocket of blood between the membrane around the pregnancy and the wall of the womb. |
| **Corpus luteum** | What's left of the follicle that released your egg. It makes the hormone holding the pregnancy up until the placenta takes over. |
| **Anteverted** | Your womb tilts forward. Completely normal — most do. |
| **Cul-de-sac** | The space behind the womb. Doctors look for fluid there, which can signal bleeding. |
| **Sliding sign** | Organs move freely against each other. "Positive" means no scarring sticking them together — the good result. |
| **G1 P0** | First pregnancy, no previous births. |
| **Intrauterine** | Inside the womb, where it should be — as opposed to ectopic. |
| **Ectopic** | A pregnancy growing outside the womb, usually in a tube. An emergency, and the main thing early scans rule out. |

### On the blood and urine results

| Term | What it means |
| --- | --- |
| **HbA1c** | Average blood sugar over 2–3 months, in one number. |
| **Reactive / Nonreactive** | The lab's yes / no. Whether it's good news depends on the test — reactive is good for rubella, bad for hepatitis B surface antigen. |
| **IgG** | The long-lasting antibody. Its presence means past infection or vaccination — in other words, immunity. |
| **IgM** | The short-lived antibody. This is the one that signals a *current* infection. |
| **HBsAg** | Hepatitis B surface antigen — the marker of actually having hepatitis B. |
| **Anti-HBs** | The protective antibody against hepatitis B, usually from vaccination. |
| **RPR** | The screening test for syphilis. |
| **HIV Ag/Ab** | The fourth-generation HIV test. Looks for the virus's own protein (antigen) *and* your antibodies, so it picks things up earlier than antibody-only tests. |
| **S/CO** | "Signal to cut-off." The sample's reading divided by the line for a positive. Under 1.0 is negative. Not a percentage. |
| **CMIA** | Chemiluminescent microparticle immunoassay — the machine method. It describes how the lab measured it, not what was found. |
| **NILM** | "Negative for intraepithelial lesion or malignancy" — a normal Pap. No abnormal cells. |
| **CBC** | Complete blood count. Checks your red cells, white cells and platelets. |
| **Rh positive / negative** | A blood group feature. If you're negative and the baby is positive, you may need an injection called anti-D. |
| **/HPF** | "Per high-power field" — how many were seen in one view down the microscope. |
| **Haemoglobin (Hb)** | The part of red blood cells that carries oxygen. Low means anaemia. Pregnancy uses lower cut-offs than usual, because blood volume rises. |
| **Ferritin** | Your iron *stores* — the tank behind the haemoglobin. It empties first, so it drops long before anaemia shows up. |
| **Anaemia** | Not enough oxygen-carrying capacity in the blood. Usually, though not always, caused by low iron. |
| **MCV** | The average size of your red blood cells. Small cells are a hint that iron is low. |
| **Platelets** | The cells that let blood clot. Checked before delivery and before any epidural. |

### Tests coming up

| Term | What it means |
| --- | --- |
| **NIPT** | A blood test from 10 weeks that screens for Down syndrome and two other chromosome conditions. A screen, not a diagnosis. |
| **NT scan** | Nuchal translucency. Measures fluid at the back of the baby's neck, at 11–14 weeks. |
| **Anomaly scan** | The detailed 18–22 week scan that checks the baby's structure head to toe. |
| **OGTT** | Oral glucose tolerance test. You drink something very sweet, then have bloods taken. Tests for pregnancy diabetes. |
| **GBS** | Group B strep. A common harmless bacterium, swabbed for at 35–37 weeks. If present, you get antibiotics during labour. |
| **Tdap** | The whooping cough vaccine, given in every pregnancy so the baby is protected before their own shots. |
| **RSV vaccine** | Protects the newborn against a common winter chest virus. |

### Words about the birth

| Term | What it means |
| --- | --- |
| **Trimester** | A third of the pregnancy. First is weeks 1–13, second 14–27, third 28 onwards. |
| **Preterm** | Born before 37 weeks. |
| **Early term** | 37–38 weeks. Safe, but slightly more breathing and feeding trouble than full term. |
| **Full term** | 39–40 weeks. The lowest-risk window. |
| **Elective** | Planned in advance, rather than because something went wrong. An elective caesarean is a chosen one. |
| **Indication** | A medical reason to do something. "No indication" means there's no medical need. |
| **Placenta previa** | The placenta sitting over the cervix, blocking the exit. Means a caesarean. |
| **Placenta accreta** | The placenta growing too deeply into the womb wall. Serious, and more likely after previous caesareans. |
| **VBAC** | Vaginal birth after caesarean. Often still possible next time. |
| **Pre-eclampsia** | High blood pressure plus protein in the urine. Why they check both at every visit. |
| **Fundal height** | The bump measured from pubic bone to top of the womb, to track growth. |
| **Braxton Hicks** | Practice tightenings. Irregular and painless — not real labour. |
| **Epidural** | Pain relief injected near the spine, numbing you from the waist down. |

### Words about the baby

| Term | What it means |
| --- | --- |
| **Embryo** | What the baby is called up to 8 weeks. |
| **Fetus** | What the baby is called from 8 weeks until birth. |
| **Vernix** | The waxy white coating protecting the baby's skin in the womb. |
| **Lanugo** | Fine soft hair covering the baby before birth. |
| **Meconium** | The baby's first bowel movement — dark and sticky. |
| **Neonatal** | To do with a newborn, roughly the first month. |
| **NICU** | Neonatal intensive care unit. |
| **Congenital** | Present from birth. |
