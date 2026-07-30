// Real content, verified against the user-supplied WEB Bible PDF.
// Arc: Days 1-7 see the pattern (triggers, times, what precedes it —
// observation before change). Days 8-14 surrender (grace, confession, why
// willpower alone keeps failing). Days 15-21 replace (a habit leaves a
// hole; what fills it). Written to apply across a range of habits without
// naming addictions it isn't equipped for — where a habit involves
// substances, self-harm, or clinical compulsion, day 1 points toward real
// help rather than treating this plan as sufficient. Relapse is never
// framed as spiritual failure.
import type { FaithPlanDef } from "../types";

export const breakingBadHabits: FaithPlanDef = {
  id: "breaking-habits",
  title: "Breaking Bad Habits with Christ",
  tagline: "21 days, one small surrender at a time.",
  duration: 21,
  color: "from-emerald-500/30 to-teal-500/30",
  emoji: "🌱",
  checkInQuestion: "How much control does this habit feel like it has over you right now?",
  artifactName: "Your Trigger Map",
  artifactDescription: "21 days of noticing what triggers this habit, what you did instead, and the streak that resulted.",
  whatYoullBuild: "A clear map of what actually triggers this habit — the times, the precursors, the patterns — and 21 days of practice choosing something else in that moment, one small surrender at a time.",
  completionTitle: "You saw the pattern, and you chose again.",
  completionCopy: "This didn't erase the habit in 21 days — that was never realistic, and anyone promising it was overselling. What you have is a map of your own triggers and 21 days of proof you can choose differently when you see them coming.",
  milestoneDays: [7, 14, 21],
  days: [
    {
      day: 1,
      title: "What I hate, I do",
      verseRef: "Romans 7:15",
      verseText: "For I don't understand what I am doing. For I don't practice what I desire to do; but what I hate, that I do.",
      devotion:
        "Paul — an apostle, someone who wrote a large portion of the New Testament — describes this exact confusion: doing the thing he doesn't want to do, not doing the thing he does want to do. This isn't a beginner's problem he grew out of. It's named plainly, in his own mature writing, as an ongoing reality. If part of what's brought you to this plan is shame about a pattern you can't seem to break through sheer willpower, Paul's honesty here is worth sitting with: this confusion is a normal, named part of the Christian life, not evidence you're uniquely broken. Before anything else in this plan, one honest note: if the habit you're working on involves substances, self-harm, or something that feels beyond what daily reflection can address, please also reach out to a real person — a doctor, a counselor, a helpline. This plan is a companion for that work, not a replacement for it.",
      prayer: "God, I don't fully understand my own pattern here — wanting one thing, doing another, over and over. I'm not asking to understand it perfectly today. I'm just naming it honestly, the way Paul did.",
      challenge: "Write down the specific habit this plan is for, as plainly and non-judgmentally as you can.",
      responsePrompt: "What's the habit, named plainly? What triggered it today, if it happened?",
    },
    {
      day: 2,
      title: "Crouching at the door",
      verseRef: "Genesis 4:7",
      verseText: "If you do well, won't it be lifted up? If you don't do well, sin crouches at the door. Its desire is for you, but you are to rule over it.",
      devotion:
        "This is God speaking to Cain, before the murder of Abel, warning him about something already crouching, waiting, with desire aimed specifically at him. The image is worth sitting with: not a sin that ambushes without warning, but one that crouches — present, watching, at a door Cain could still choose not to open. Most habits work this way too. There's usually a door, a moment before the moment, where the pattern is crouching rather than already acting. Today's practice is simply locating that door for your own habit: what does the crouching look like, right before the habit actually happens?",
      prayer: "God, help me see the door before it opens — the crouching moment, not just the habit itself once it's already happening. Its desire is for me, but you're asking me to rule over it, and today I want to start recognizing where that ruling actually has to happen.",
      challenge: "Identify the moment right before your habit typically kicks in — the 'door' where it's crouching, not yet acted on.",
      responsePrompt: "What does the moment right before the habit look like — the door, before it opens?",
    },
    {
      day: 3,
      title: "Guard your heart",
      verseRef: "Proverbs 4:23",
      verseText: "Keep your heart with all diligence, for out of it is the wellspring of life.",
      devotion:
        "\"Wellspring\" pictures a source, not a symptom — this verse locates the real work upstream, at the heart, rather than downstream, at the visible behavior. Most attempts to break a habit focus entirely downstream: white-knuckling the moment of temptation, relying on willpower right at the point of action. This verse suggests a different location for the actual diligence: the heart, further back, where the wellspring actually originates. What's feeding the wellspring that produces this habit — a feeling you're avoiding, a need you're meeting the wrong way, an emptiness you're filling? Today's diligence starts there, not at the moment of action.",
      prayer: "God, I've been trying to guard the downstream moment — the point of action — instead of the wellspring itself. Show me what's actually feeding this today, further upstream than I've been looking.",
      challenge: "Ask what need or feeling this habit is actually trying to meet, underneath the behavior itself.",
      responsePrompt: "What's the wellspring — the actual need or feeling underneath this habit?",
    },
    {
      day: 4,
      title: "Drawn away and enticed",
      verseRef: "James 1:14-15",
      verseText: "But each one is tempted when he is drawn away by his own lust and enticed. Then the lust, when it has conceived, bears sin. The sin, when it is full grown, produces death.",
      devotion:
        "This verse traces a sequence — drawn away, enticed, conceived, full grown — describing temptation as a process with stages, not a single instant. That's useful precisely because it means there are multiple points along the way where the process could be interrupted, not just one make-or-break moment. \"Drawn away\" is the earliest stage, well before the habit itself occurs. Today's practice is noticing that earliest stage specifically — the drawing away, before the enticement even fully forms — since that's usually the easiest point to interrupt, long before the sequence has built any momentum.",
      prayer: "God, help me notice the earliest stage — the drawing away — before this has any momentum built up. That's where I want to learn to interrupt it, not just at the end when it's already full grown.",
      challenge: "Notice the earliest moment you felt 'drawn away' today, even before real temptation set in.",
      responsePrompt: "What was the earliest moment of being 'drawn away' today, before the habit itself happened?",
    },
    {
      day: 5,
      title: "Nothing new",
      verseRef: "Ecclesiastes 1:9",
      verseText: "That which has been is that which shall be, and that which has been done is that which shall be done; and there is no new thing under the sun.",
      devotion:
        "This verse can read as bleak, but it's also strangely useful for pattern-recognition work: your specific struggle with this specific habit is not a new category of human experience. People have struggled with exactly this shape of pattern for as long as there have been people. That's not meant to minimize your struggle — it's meant to locate you inside something ancient and common rather than uniquely, shamefully novel. Patterns repeat, this verse says plainly, which is discouraging in one sense and genuinely helpful in another: the pattern repeating means it's a pattern, identifiable, with a shape, not a random, unpredictable event each time.",
      prayer: "God, this pattern isn't new — not to humanity, and honestly not entirely new in my own life either. Help me see it as a pattern with a shape, not a mysterious event that just happens to me each time.",
      challenge: "Look for the repeating shape in your last several instances of this habit — same time of day, same trigger, same feeling before?",
      responsePrompt: "What's the repeating shape you're noticing — same time, same trigger, same feeling?",
    },
    {
      day: 6,
      title: "The dog and the vomit",
      verseRef: "Proverbs 26:11",
      verseText: "As a dog that returns to his vomit, so is a fool who repeats his folly.",
      devotion: "Blunt on purpose. No softening today — just an honest look at the repeating shape, without shame attached to naming it.",
      prayer: "God, that's an honest picture of the repeating pattern. I'm not going to flinch from naming it plainly today.",
      challenge: "Write down, without softening, exactly what the repeated pattern has actually cost you.",
      responsePrompt: "What has the repeated pattern actually cost you, stated plainly?",
    },
    {
      day: 7,
      title: "Search me",
      verseRef: "Psalm 139:23-24",
      verseText: "Search me, God, and know my heart. Try me, and know my thoughts. See if there is any wicked way in me,",
      devotion:
        "A week of observation closes here — not with a solution yet, but with an invitation for God to search deeper than your own self-observation has managed. You've spent seven days trying to see your own pattern clearly, which is real, necessary work, and also inherently limited: you can't fully see yourself from inside yourself. This verse asks for something your own observation can't provide — God's search, going further than a week of self-tracking can reach. What have you noticed this week that you're ready to actually name to God, not just to yourself?",
      prayer: "Search me, God, deeper than a week of my own noticing has managed. Try me, and know my thoughts. Show me what I haven't been able to see about this pattern on my own.",
      challenge: "Review everything you've noticed this week. Bring it to God as a whole, not just piece by piece.",
      responsePrompt: "A week of observation — what's the clearest thing you've noticed about your own pattern?",
      isWeekMarker: true,
    },
    {
      day: 8,
      title: "Crucified with Christ",
      verseRef: "Galatians 2:20",
      verseText: "I have been crucified with Christ, and it is no longer I who live, but Christ lives in me. That life which I now live in the flesh, I live by faith in the Son of God, who loved me and gave himself up for me.",
      devotion:
        "This section shifts from observation to surrender, and this verse names something more radical than willpower-based self-improvement: not \"I try harder,\" but \"it is no longer I who live.\" Breaking a habit through sheer self-management is a different project than what this verse describes — a genuine exchange, an old self surrendered rather than merely disciplined. That's a bigger claim than most habit-change advice makes, and it's worth taking seriously today: what would it actually mean to stop relying on your own willpower as the primary engine here, and instead lean on a life lived by faith in someone else's strength?",
      prayer: "I have been crucified with Christ, and I want that to be true of this pattern specifically — not just my effort improved, but something actually exchanged. Live in me today, in the moments I've been trying to white-knuckle alone.",
      challenge: "Notice one moment today where you're relying purely on willpower, and consciously hand it to Christ instead.",
      responsePrompt: "Where did you catch yourself relying on pure willpower today, and what did handing it over look like?",
    },
    {
      day: 9,
      title: "He restores",
      verseRef: "Psalm 23:3",
      verseText: "He restores my soul. He guides me in the paths of righteousness for his name's sake.",
      devotion:
        "\"Restores\" assumes something worn down, depleted — and habits that feel compulsive often are exactly that, a soul running on empty reaching for whatever offers quick relief. This verse doesn't start with instruction; it starts with restoration, the refilling that has to happen before guidance can really take hold. If part of why this habit keeps recurring is genuine depletion — exhaustion, loneliness, unprocessed stress — willpower alone was never going to out-muscle that. What would actual restoration look like for you today, before any more effort at guidance or discipline?",
      prayer: "Restore my soul first, God, before you guide my paths. I think some of this pattern comes from running on empty, and I need the restoring more than another round of instruction on what to do differently.",
      challenge: "Do one genuinely restorative thing today — real rest, not just distraction — before trying to white-knuckle anything.",
      responsePrompt: "What would actual restoration look like for you today, underneath the habit itself?",
    },
    {
      day: 10,
      title: "Not by might",
      verseRef: "Zechariah 4:6",
      verseText: "This is the LORD's word to Zerubbabel, saying, \"Not by might, nor by power, but by my Spirit,\" says the LORD of Armies.",
      devotion:
        "Zerubbabel faced an enormous rebuilding task with limited resources, and this word came specifically to correct an assumption — that it would take might and power, sheer force of will and resource, to get it done. Instead: by my Spirit. That's a direct challenge to how most people approach breaking a habit — more discipline, more willpower, more grit. This verse suggests a different engine entirely. Ten days into surrender, it's worth being honest: has this been primarily an exercise in gritting harder, or has it actually involved leaning on something outside your own might and power?",
      prayer: "Not by my might, God, nor by my power, but by your Spirit. I've been gritting harder for ten days. Today I want to actually lean on your Spirit instead of just trying to muscle through with more willpower.",
      challenge: "Notice today whether you're relying on gritted willpower or actually asking for the Spirit's help in the moment.",
      responsePrompt: "Has this week been more gritted willpower or more actual reliance on the Spirit? Be honest.",
    },
    {
      day: 11,
      title: "Blessed is the forgiven",
      verseRef: "Psalm 32:1-2",
      verseText: "Blessed is he whose disobedience is forgiven, whose sin is covered. Blessed is the man to whom the LORD doesn't impute iniquity, in whose spirit there is no deceit.",
      devotion:
        "This blessing is pronounced on someone forgiven, not someone who never failed — which matters enormously for a plan about breaking a habit, since relapse along the way is close to inevitable and this verse doesn't wait for a perfect record before pronouncing blessing. If you've had a slip in these eleven days, this verse isn't describing someone else, someone who managed to avoid that. It's describing you, specifically, forgiven rather than condemned. The phrase \"no deceit\" is worth noting too — the blessing goes with honesty about the failure, not with hiding it. If something needs to be confessed rather than minimized today, that honesty is itself part of what this verse blesses.",
      prayer: "God, if I've slipped this week, I'm not hiding it today. I'm bringing it honestly, trusting the blessing this verse describes is for exactly this — forgiven, not because I avoided failing, but because you don't hold it against me.",
      challenge: "If there's been a slip this week, name it honestly to God today rather than minimizing or hiding it.",
      responsePrompt: "Has there been a slip this week? Name it honestly, without minimizing.",
    },
    {
      day: 12,
      title: "Show me your ways",
      verseRef: "Psalm 25:4-5",
      verseText: "Show me your ways, LORD. Teach me your paths. Guide me in your truth, and teach me,",
      devotion:
        "Three requests in quick succession — show, teach, guide — none of them \"give me the strength to do this myself.\" This verse pictures someone who genuinely doesn't know the way asking to be shown it, rather than someone confident in their own direction asking for backup. That posture might be worth adopting today if you've been operating as if you already know exactly what to do and just need more resolve to do it. Sometimes the actual gap isn't willpower — it's genuinely not knowing the way through this particular pattern yet. What would it look like to ask, honestly, to be shown rather than just to be strengthened?",
      prayer: "Show me your ways, LORD, today — not just strengthen my own plan, but actually teach me the path through this, because I'm not sure I fully know it yet.",
      challenge: "Ask God to show you one specific practical step today, rather than just asking for willpower.",
      responsePrompt: "What specific step did you sense being shown today, rather than just gritted through?",
    },
    {
      day: 13,
      title: "Renounced, not concealed",
      verseRef: "Proverbs 28:13",
      verseText: "He who conceals his sins doesn't prosper, but whoever confesses and renounces them finds mercy.",
      devotion:
        "Two verbs matter here, not one — confesses and renounces, both required, neither sufficient alone. Confession without renouncing can become a cycle of guilt without change; renouncing without confession can become willpower dressed up as spirituality, missing the mercy this verse actually offers. Concealment, this verse says plainly, doesn't prosper — the habit thrives in secrecy, in the parts you haven't said out loud to anyone. Is there a part of this pattern you've been concealing, even from the people closest to you, that might need daylight today?",
      prayer: "God, I confess what I've been concealing about this, and I'm renouncing it too — not just naming it, but actually turning from it. Thank you for the mercy this verse promises meets both.",
      challenge: "Tell one trusted person something about this pattern you've been concealing, even partially.",
      responsePrompt: "What have you been concealing, and what did it feel like to bring it into daylight?",
      isWeekMarker: true,
    },
    {
      day: 14,
      title: "Ready to pardon",
      verseRef: "Nehemiah 9:17",
      verseText: "But you are a God ready to pardon, gracious and merciful, slow to anger, and abundant in loving kindness, and didn't forsake them.",
      devotion:
        "This is said about Israel at their most repeatedly unfaithful — a whole history of turning away, recorded a few verses earlier — and the conclusion isn't a harsher standard for repeat offenders. It's this: ready to pardon, not reluctantly, not after enough proof of improvement, but ready, as a settled disposition. If these two weeks have included both real progress and real failure — which is likely, since that's how change actually works for almost everyone — today's word is still readiness to pardon, not a harsher bar now that you've had two weeks to improve. Two weeks in, take an honest inventory: what pattern is actually visible in your trigger map so far, without judging the mixed results as failure?",
      prayer: "You are a God ready to pardon, gracious and merciful, slow to anger — not reluctant, not requiring more proof from me first. Thank you for meeting my mixed, imperfect two weeks with that same readiness.",
      challenge: "Look back over two weeks of trigger notes. Name the clearest pattern, without judging the mixed results.",
      responsePrompt: "Two weeks in — what pattern is actually visible now, and how do you feel about the mixed progress?",
      isWeekMarker: true,
    },
    {
      day: 15,
      title: "The empty house",
      verseRef: "Luke 11:25-26",
      verseText: "When he returns, he finds it swept and put in order. Then he goes and takes seven other spirits more evil than himself, and they enter in and dwell there. The last state of that man becomes worse than the first.",
      devotion:
        "This parable's warning is specific: an empty house, swept clean, with nothing to fill the space, ends up worse off than before — because emptiness isn't stability, it's vacancy waiting to be filled by something. This is the whole reason this final section is about replacing, not just removing. A habit successfully stopped without anything replacing it tends not to stay stopped; the hole it leaves gets filled by something, and not always something better. Today's task is honest: what actually fills the time, attention, or comfort this habit used to occupy? If you don't have an answer yet, that's the real work of this final week.",
      prayer: "God, I don't want to just sweep this habit out and leave an empty house. Show me what you want to fill this space with — something that actually holds, not just an absence waiting to be filled by something worse.",
      challenge: "Name specifically what you'll do instead, in the actual moment the habit usually occurs.",
      responsePrompt: "What triggered the pull today, and what did you do instead?",
    },
    {
      day: 16,
      title: "Put on the new",
      verseRef: "Ephesians 4:22-24",
      verseText: "that you put away, as concerning your former way of life, the old man that grows corrupt after the lusts of deceit, and that you be renewed in the spirit of your mind, and put on the new man, who in the likeness of God has been created in righteousness and holiness of truth.",
      devotion:
        "Three movements in this verse, all necessary: put away, be renewed, put on. Removing the old habit is only the first movement; without the renewal and the putting-on, you're back to yesterday's empty house. \"Put on\" pictures something worn, actively chosen, not passively hoped for — a new man that has to be put on the way you put on clothing, deliberately, each day. What's the new thing you're actively putting on today, specifically, not just the old thing you're trying to put away?",
      prayer: "God, I want to actually put on something new today, not just put away the old. Renew my mind, and show me specifically what to wear instead.",
      challenge: "Name one specific new practice you're 'putting on' today in place of the old habit.",
      responsePrompt: "What triggered the pull today, and what specifically did you 'put on' instead?",
    },
    {
      day: 17,
      title: "A clean heart",
      verseRef: "Psalm 51:10",
      verseText: "Create in me a clean heart, O God. Renew a right spirit within me.",
      devotion:
        "\"Create\" is a strong word here — not repair, not improve, but create, the same word used for God's original creative act. David isn't asking for a slightly better version of his current heart; he's asking for something made new. That's a bigger ask than most habit-change advice offers, which tends to focus on incremental improvement. This verse gives permission for a bigger prayer: not just \"help me do a little better today,\" but \"create something genuinely new in me.\" What would it look like to pray that size of prayer today, rather than settling for the smaller, more manageable request?",
      prayer: "Create in me a clean heart, God — not just a slightly improved version of the old one. Renew a right spirit within me, something genuinely new, not just incrementally better.",
      challenge: "Pray this verse as your whole prayer today, without adding qualifications or smaller requests.",
      responsePrompt: "What did today's trigger look like, and what did you do instead?",
    },
    {
      day: 18,
      title: "A heart of flesh",
      verseRef: "Ezekiel 36:26",
      verseText: "I will also give you a new heart, and I will put a new spirit within you. I will take away the stony heart out of your flesh, and I will give you a heart of flesh.",
      devotion:
        "\"Stony\" versus \"flesh\" is the contrast worth sitting with — stone doesn't feel, doesn't respond, doesn't change; flesh does all three. Habits that feel compulsive often involve a kind of numbing, a stony quality where the same action happens on autopilot, disconnected from actually feeling the moment. This verse promises the opposite: a heart that can actually feel again, replacing the stone. If part of this habit has been a way of not feeling something difficult, this verse's promise is double-edged in a good way — feeling more, including the harder feelings, alongside feeling more of what's actually good.",
      prayer: "God, take away whatever's gone stony in me — the numbed, autopilot part — and give me a heart of flesh instead, even if that means feeling more of what I've been avoiding.",
      challenge: "Notice one feeling you might have been numbing through this habit, and let yourself actually feel it today instead.",
      responsePrompt: "What feeling might you have been numbing, and what did it feel like to let it be present instead?",
    },
    {
      day: 19,
      title: "A lamp to my feet",
      verseRef: "Psalm 119:105",
      verseText: "Your word is a lamp to my feet, and a light for my path.",
      devotion:
        "A lamp illuminates the next step, not the whole road — this verse doesn't promise seeing all the way to day 21 and beyond, just enough light for the step directly in front of you. That's a useful scale for the final stretch of this plan: you don't need a fully mapped-out future free of this habit, permanently secured. You need enough light for today's next step, the one directly in front of you right now. What's the one next step, illuminated clearly enough for today, even without seeing the whole road?",
      prayer: "Your word is a lamp to my feet today, God — not a floodlight on the whole future, just enough for this next step. That's enough. Show me that much.",
      challenge: "Identify just today's next step, without demanding to see the whole future clearly.",
      responsePrompt: "What did today's trigger look like, and what was the 'next step' you took instead?",
    },
    {
      day: 20,
      title: "Choose life",
      verseRef: "Deuteronomy 30:19",
      verseText: "I call heaven and earth to witness against you today that I have set before you life and death, the blessing and the curse. Therefore choose life, that you may live, you and your descendants,",
      devotion:
        "This is framed as an actual choice, repeated — \"choose life\" isn't a one-time decision made at the start of this plan, it's a decision available again today, and it will be available again tomorrow, and the day after this plan technically ends. Twenty days in, it's worth naming plainly: this isn't the finish line. It's one more day of the same choice you've been making, or relearning to make, all along. That choice doesn't run out when day 21 arrives. What does choosing life look like specifically today, in the actual moment this habit tends to show up?",
      prayer: "I choose life today, God — not because this is nearly over, but because this is the same choice available every day, including the days after this plan ends. Thank you for making it available again today.",
      challenge: "Make today's choice explicitly, out loud, in the moment the habit's pull shows up.",
      responsePrompt: "What did today's trigger look like, and what did choosing life look like in that moment?",
    },
    {
      day: 21,
      title: "A new song",
      verseRef: "Psalm 40:2-3",
      verseText: "He brought me up also out of a horrible pit, out of the miry clay. He set my feet on a rock, and gave me a firm place to stand. He has put a new song in my mouth, even praise to our God.",
      devotion:
        "This verse doesn't skip the pit to get to the song — it names both, in order: horrible pit, miry clay, and only then a rock to stand on and a new song. If these 21 days have felt more like the pit-and-clay part than the new-song part, that's not evidence the plan failed. According to this verse's own sequence, that's just where the process actually starts. You have 21 days of trigger notes now — a real map of what pulls at this habit, when, and why — plus a genuine record of choosing differently, imperfectly, repeatedly. That's the firm place to stand this verse describes. The new song doesn't require the pattern to be permanently gone. It just requires a firmer place to stand than you had on day one, which you now have.",
      prayer: "God, thank you for bringing me up out of whatever pit this pattern had me in — not fully out, maybe, but with firmer footing than 21 days ago. I have a new song forming, even if the old pattern still shows up sometimes. Keep my feet on the rock. Keep teaching me to choose again, one day at a time, past today.",
      challenge: "Read back through your full 21-day trigger map. Write one sentence about what's firmer now than on day one.",
      responsePrompt: "Looking back at all 21 days — what's firmer now than it was on day one?",
    },
  ],
};
