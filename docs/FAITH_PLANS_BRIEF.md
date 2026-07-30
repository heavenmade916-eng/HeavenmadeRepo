# HeavenMade — Faith Plans Build Brief

> Source of truth for building the nine Premium Faith Plan buttons. Work one
> plan at a time. Do not attempt all nine in one pass.

## 1. Where this lives

Premium tab → "Premium Faith Plans / Walk a journey."

Each card shows a title, tagline, day count, PLUS badge, and a "Start
journey →" affordance. The job is to build what "Start journey" opens into,
for each of the nine buttons.

The screen header is the contract:

> PREMIUM FAITH PLANS — Walk a journey — Pick a season. Receive daily verse,
> devotion, prayer, and one small challenge.

Every single day of every plan contains all four: a verse, a devotion, a
prayer, and one small challenge. No exceptions, no days that skip an
element.

Each card's tagline and day count are contracts too. "21 gentle days of
mending" must actually be gentle and actually be 21 days. "One small
surrender at a time" means exactly one surrender per day, not a list of
five.

## 2. What already exists — reuse it, don't rebuild it

- Supabase is connected and handles the premium check. Gate every plan
  behind the existing entitlement logic. Do not write a new subscription
  check, a new auth flow, or a new user table.
- Plan progress goes in Supabase alongside existing user data, following
  whatever table and naming conventions the project already uses.
- The bottom nav persists on every plan screen. Home / Feel / Coach /
  Premium / Me stays visible, Premium stays active.
- Audio already exists — the Listen buttons on Feel cards and Sleep with
  Scripture. Reuse that same mechanism for plan verses and prayers.
  Pre-render and store each audio asset once; do not regenerate it on every
  play.
- Prayer Journal already exists. Plan prayers and written responses should
  flow into it rather than creating a parallel store.
- The Coach already exists. It should be able to see which plan and day the
  user is on.

## 3. Design — match the app exactly

Do not introduce a new visual language. Everything below already exists in
the app; reuse the actual components, not lookalikes.

- Background: the same deep navy with the faint grid texture used across
  all screens.
- Accent: the existing amber/gold. Primary CTAs use the same amber→orange
  gradient as the "Talk to AI Coach" button.
- Type: serif for headings and verse text, sans for body and labels —
  exactly as on the Feel and Bible screens.
- Section labels: small-caps, letter-spaced, amber — the same treatment as
  "PREMIUM FAITH PLANS," "BE STILL," "ACCOUNT."
- Cards: the same corner radius, translucent lighter-navy fill, and
  hairline border used everywhere else.
- Pills: the same rounded badge style as "SCRIPTURE," "A PRAYER FOR YOU,"
  "ENCOURAGEMENT," "PLUS."
- Back navigation: "← Back" top-left, matching the Feel detail and Bible
  chapter screens.
- Reuse the Feel detail screen's stack wholesale. The verse card → prayer
  card → encouragement card → italic reflection box, with Save / Share /
  Listen actions, is already the app's established pattern for exactly this
  content. A plan day should look like a Feel card that knows where it is
  in a journey.
- Carry each card's own colour through into its plan. The gradient on the
  "Healing from Heartbreak" card becomes the accent inside that plan; the
  anchor-blue of "Anxious to Anchored" becomes its accent. The plan should
  feel like it opened out of the card the user tapped.
- Progress: each card already has a progress bar. Wire it up and use the
  same bar inside the plan.

## 4. What every plan screen does

Build one engine and reuse it nine times.

**Plan overview** (what "Start journey" opens first time): plan title,
tagline, day count, what they'll build by the end, and a single Start
button. Returning users skip this and land on today's day.

**Opening check-in** (day 1 only): one question on a 1–10 scale,
plain-worded and personal, never framed as a score or an assessment. Asked
again on the final day and shown as a comparison.

**A day screen**, containing in this order:

1. Day number and title
2. Verse card — with Listen
3. Devotion
4. Prayer card — in the reader's first person, with Listen
5. The one small challenge
6. The response input — the user types an answer that gets saved
7. "Mark day complete" → progress advances

**Day gating.** One day unlocks per calendar day. Allow catching up on one
missed day, then let the streak break. Gating is what makes it a journey
rather than a document.

**Week milestones** after days 7, 14, 21, 28 as applicable — 60–90 words
reflecting back what the user has actually written so far.

**Completion screen.** Names what they built, opens their artifact, points
them somewhere next. Does not congratulate them for using an app.

**The artifact.** Every plan ends with everything the user wrote compiled
into one scrollable, saveable page. This is the reason the plan is worth
paying for — it's the thing they'd lose by cancelling. Each plan's artifact
is specified in Section 8.

**Resurfacing.** After a plan ends, its content should come back
unprompted — their own anchor list surfacing when they tap the Anxiety mood
tile months later, a letter reappearing a year on. Build the hooks for this
now even if the triggers ship later.

## 5. What to store per day

Match the project's existing naming conventions. Each day needs:

- day number, title (2–5 words)
- verse reference and verse text
- devotion — 180–260 words, hard cap 300
- prayer — 40–70 words, hard cap 90
- challenge — 15–35 words, hard cap 45
- response prompt — 8–20 words
- week-marker flag

Per plan: id, title, tagline, duration, response-mechanic type, artifact
name and description, check-in question, milestones, completion copy.

## 6. Scripture rules — non-negotiable

1. World English Bible (WEB) only. Public domain. Do not use NIV, ESV,
   NKJV, NLT, NASB, or MSG — all copyrighted and all a legal problem for
   this app. This applies to the Bible reader too; if it currently carries
   NIV text, that needs replacing.
2. Never invent a reference. If you're not fully certain a verse says what
   you need, use a different verse you are certain of.
3. Never bend a verse to fit a theme. Check context first. Jeremiah 29:11
   is written to exiles about a seventy-year wait. Philippians 4:13 is
   about contentment in scarcity, not achievement. Use them correctly or
   not at all.
4. No verse repeats within a plan. Minimal overlap across the library.
5. Don't reuse verses already in the Feel cards or Verse of the Day pool.
   Check first.
6. Read the whole Bible, not the popular forty verses. Narrative, prophets,
   wisdom literature, minor prophets. If your verse list looks like a
   bookstore wall calendar, start over.

## 7. Voice

The app already has one. Match it. Lines currently shipping:

"Short. Sacred. Stirring." "A quiet record." "Healing is slow holy work.
Don't apologize for the pace." "Rest is not weakness. It's how grace works
in you." "You don't need the whole map. Just the next step." "Nearness is
the cure. He is already close."

Short sentences, often fragments. Plain words carrying weight rather than
religious words carrying decoration. Warm but unsentimental — it never
calls the reader "friend," "beloved," or "dear one." Direct address: "you,"
not "we." It lands, then stops — no closing paragraph explaining what was
just said.

**Banned outright:** "in today's fast-paced world" · "take a moment to" ·
"remember that God loves you" as a closing beat · "journey" as a noun for
the reader's life · "season" more than twice per plan · "unpack," "lean
into," "dive into," "navigate," "embrace" · "as we reflect on this
passage" · any sentence starting "The truth is," · any devotion ending on
a rhetorical question with an obvious answer · the "Not X. Not Y. But Z."
construction more than twice per plan — it's the most recognizable AI tic
in Christian writing and it's currently everywhere.

The test for every day: could this paragraph appear unchanged in one of the
other eight plans? If yes, rewrite until it couldn't.

**What each element does**

- Devotion — does exactly one thing. Either unfold what the verse meant in
  its own setting and bring it forward, or tell one small concrete human
  scene and let the verse cut through it, or name a lie the reader is
  probably believing today and answer it. Not all three. Never open by
  restating the verse; open in the middle of something.
- Prayer — the reader's own words, first person, specific to the day. May
  be honest, unresolved, blunt — the Psalms are, and the app's existing
  prayers are ("Jesus, my shoulders ache from carrying what was never
  mine"). Don't end every one with "Amen."
- Challenge — one concrete action, under ten minutes, doable today, and
  checkable — they know whether they did it.
  - Good: "Text one person the thing you've been meaning to say and
    haven't."
  - Bad: "Meditate on God's faithfulness throughout your day."
- Response prompt — different every day, answerable in a sentence or two,
  and it must produce something worth keeping, because it accumulates into
  the artifact.

**Structural variation.** Across 211 days, identical shape will be felt by
day five. Deliberately: two or three very short days per plan; one
story-driven day per week; at least two days per plan that sit in
something unresolved and don't fix it; and varied openings — never more
than three consecutive days opening the same way.

## 8. The nine buttons

Each entry below is what that card's "Start journey" opens into. Honour the
day count and tagline exactly.

### "30 Days from Anxious to Anchored" — Trade racing thoughts for rooted peace. · 30 days

Arc: Days 1–7 name it — anxiety made specific instead of ambient. Days 8–14
hand it over — what surrender is and isn't. Days 15–22 practice presence —
God's nearness now rather than his plan later. Days 23–30 build the
anchor — what holds when the feeling returns, because it will.

Daily response: the anxious thought they're carrying, stored paired with
that day's verse.

Artifact: "Your Anchor List" — 30 thought/verse pairs, searchable when the
same fear comes back.

Cautions: ordinary anxiety, not clinical. Never imply an anxiety disorder
is a faith deficiency, never suggest stopping treatment, never promise the
anxiety ends.

### "30 Days of Purpose" — Hear the quiet call beneath the noise. · 30 days

Arc: Days 1–7 who you already are — identity before assignment. Days 8–14
what you've been given. Days 15–22 who it's for — purpose aimed at people,
not self-actualization. Days 23–30 the next actual step.

Daily response: inventory answers days 1–6; then a one-sentence purpose
statement drafted and revised on days 7, 14, 21, 28 with all prior versions
visible.

Artifact: a finished purpose statement with its revision history.

Cautions: avoid both the prosperity register and the LinkedIn register.
Purpose in scripture is smaller and more local than either. At least three
days should honour unglamorous work.

### "30 Days Closer to God" — Build a rhythm of nearness. · 30 days

The tagline promises a rhythm, so this is a habit-formation plan, not a
topical one. Arc: Days 1–7 set the time and place — day 1's challenge is
naming both, specifically. Days 8–14 show up badly — what to do with days
you don't feel it and days you miss. Days 15–22 learn to listen. Days
23–30 make it yours, so it outlives the plan.

Daily response: did you meet Him at your time and place — yes/no plus one
line. Renders as a 30-square grid.

Artifact: an established rhythm and a 30-day log.

Cautions: missed days are the crux. Handle them without shame or this plan
manufactures guilt instead of habit.

### "Healing from Heartbreak" — 21 gentle days of mending. · 21 days

"Gentle" is a promise. Nothing brisk, nothing that hurries them. Arc: Days
1–7 grief only — naming the loss, permission to feel its size, and no
mention of forgiveness, silver linings, or lessons this week. Days 8–14
anger and honesty, the Psalms of lament. Days 15–18 release — forgiveness
may enter here, framed as slow and optional. Days 19–21 hope held
lightly — not a new relationship, not "everything happens for a reason."

Daily response: three sealed unsent letters — day 4 to the person, day 11
to God, day 18 to themselves a year out. All revealed on day 21.

Artifact: the three letters, plus their day 1 check-in beside their day 21
check-in.

Cautions: the most dangerous plan in the app to get wrong. Never frame the
loss as God's plan for their good. Never imply the ending reveals a
character flaw. Never rush forgiveness. Keep language open enough to hold a
death or a divorce, not just a breakup. Must ship alongside the app's
crisis-escalation path.

### "Overcoming Fear Through Faith" — 14 days of courageous trust. · 14 days

Arc: Days 1–4 name the fears — day 1's challenge builds the ladder, ranked
smallest to largest. Days 5–9 what's actually true, scripture against each
category. Days 10–14 climb, one small act daily starting at the bottom.

Daily response: from day 5 — what you did, and what happened.

Artifact: 14 logged acts of courage.

Cautions: courage here is ordinary — a hard conversation, a phone call, an
admission. Keep the bottom rungs genuinely small so day 5 is achievable.

### "Breaking Bad Habits with Christ" — 21 days, one small surrender at a time. · 21 days

The tagline promises exactly one surrender per day. Enforce it literally.
Arc: Days 1–7 see the pattern — triggers, times, what precedes it;
observation before change. Days 8–14 surrender — grace, confession, why
willpower alone keeps failing. Days 15–21 replace — a habit leaves a hole,
what fills it.

Daily response: what triggered it, roughly what time, what you did
instead.

Artifact: visible trigger patterns and a streak. Also build: an
always-available "urge" action inside this plan — one tap to a short
prayer and a verse, usable at 2am outside the daily session. Write ten of
these, ~40 words each.

Cautions: applicable across a range of habits without naming addictions it
isn't equipped for. Where a habit involves substances, self-harm, or
clinical compulsion, point toward real help rather than treating the plan
as sufficient. Never frame relapse as spiritual failure.

### "Trusting God in Uncertainty" — 14 days for the season between. · 14 days

For someone in a genuine in-between — waiting on a diagnosis, a job, an
answer. Arc: Days 1–5 the unknown itself, waiting as its own suffering; do
not resolve it early. Days 6–10 evidence — what God has already done, in
scripture and in their own history. Days 11–14 trust as a present-tense
act, not a feeling and not a guaranteed outcome.

Daily response: one past time they didn't know how it would work out, and
what happened.

Artifact: a personal record of faithfulness to reread in the next
uncertain season.

Cautions: never promise the outcome they want. Some waits end badly. At
least two days must be true for the person whose answer is no.

### "Growing in Prayer" — 21 days into deeper conversation. · 21 days

The most instructional plan in the set — it teaches a method. Arc: Days
1–5 adoration, who you're talking to. Days 6–10 confession, honesty without
self-flagellation. Days 11–15 thanksgiving, specific not general. Days
16–21 supplication, then all four together.

Daily response: a suggested duration growing from 2 minutes on day 1 to 15
by day 21, plus one line on how it went.

Artifact: a working prayer practice and 21 days of entries.

Cautions: teach the frame then loosen it — the last three days make clear
it's scaffolding, not a rule. Address dryness and distraction directly;
they're why people quit.

### "Becoming a Godly Leader" — 30 days shaping a steady heart. · 30 days

Note the tagline: character, not technique. Not a management course. Arc:
Days 1–8 character before competence, integrity in private. Days 9–15
leading by serving. Days 16–23 words — correction, encouragement, hard
conversations, silence. Days 24–30 building others; leadership measured by
who grew.

Daily response: weekly self-assessment on integrity, humility, patience,
courage, attentiveness; plus naming one person to invest in on day 3 and
logging check-ins thereafter.

Artifact: a personal leadership rule of life and a record of investment in
one person.

Cautions: write for anyone with influence over anyone — parents, team
leads, small group leaders, older siblings — not just people with formal
authority.

## 9. Safety guardrails — all nine plans

- Never frame suffering as punishment or deserved consequence.
- Never imply enough faith produces a specific outcome — healing,
  reconciliation, a job.
- Never position prayer as a replacement for medical or psychological care.
  Where content touches anxiety, addiction, or grief, the posture is
  both/and.
- Do not diagnose. Do not use clinical language ("your trauma response,"
  "your attachment style").
- Any day touching despair or hopelessness must be reviewed against the
  app's crisis-escalation path before shipping.
- Stay within what the broad Christian tradition holds in common. Avoid
  taking sides on baptism mode, eschatology, spiritual gifts,
  predestination, church governance, or gender roles in ministry. If a
  passage forces the question, choose a different passage.

## 10. Process

1. Build the shared plan engine and screens first, wired to the existing
   Supabase entitlement check, with one plan's content stubbed. Confirm the
   flow works end to end before writing 211 days of anything.
2. Start content with Anxious to Anchored — flagship card, largest
   audience.
3. Before writing prose, produce the verse map: every reference for that
   plan with a one-line note on why it sits where it does. Check the arc
   holds, check for repeats, check nothing is out of context. Show the map
   before writing.
4. Write in batches of 5 days, then stop and self-review.
5. Suggested order after the first: Closer to God → Healing from Heartbreak
   → Growing in Prayer → Overcoming Fear → Breaking Bad Habits → Trusting
   in Uncertainty → 30 Days of Purpose → Becoming a Godly Leader.

## 11. Self-review — run on every batch of five

Report results honestly. Flag failures rather than quietly fixing them, so
patterns stay visible.

- Every day has all four promised elements: verse, devotion, prayer,
  challenge.
- Every verse is WEB, quoted exactly, reference verified.
- No verse used outside its actual meaning in context.
- No verse repeats within the plan; none reused from Feel or Verse of the
  Day.
- No banned phrase from Section 7 appears.
- No day could be dropped into a different plan unchanged.
- Every challenge is under ten minutes, concrete, and checkable.
- Every prayer is first-person and specific to the day.
- Every response prompt differs from the others and produces something
  worth keeping.
- Read aloud — anything that sounds like a devotional-shaped average gets
  rewritten.
- Openings across the batch are varied.
- The plan's specific cautions are respected.
- Screens match the existing design system; no new components where an
  existing one fits.
- Premium gating uses the existing Supabase check; no parallel entitlement
  logic.

## 12. Done means

- The card's "Start journey" opens a working plan, gated by the existing
  Supabase premium check.
- Day count matches the card exactly; the tagline is honoured in
  substance, not just displayed.
- The arc is legible — someone reading day 3 and day 27 can tell they're in
  different parts of it.
- Milestones, completion screen, and artifact all built.
- Progress persists in Supabase and the card's progress bar reflects it.
- A `VERSE_MAP.md` listing every reference used per plan, so overlap
  across the library can be checked.
- Section 11 checklist run and results reported.

## Addenda (session notes, not part of the original brief)

- **Scripture source of truth:** the app's bundled `public/bible/*.json`
  dataset was discovered to be NIV text (copyrighted), not WEB, despite
  what it may have looked like. Faith Plan verses must be sourced from a
  verified WEB text (a WEB Bible PDF was supplied and extracted), not from
  the app's current Bible reader, until the full 66-book replacement
  happens (tracked separately, after Faith Plans ship).
- **Supabase schema:** no tables exist in the project yet (verified via
  direct inspection), including no Supabase-backed premium entitlement —
  today's premium status is `localStorage`-only. A minimal schema (profiles
  premium flag, plan progress, plan day responses, RLS) needs to be created
  as part of Step 1 of the Process above before the engine can be "wired to
  the existing Supabase entitlement check" as instructed.
