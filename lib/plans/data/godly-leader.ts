// Real content, verified against the user-supplied WEB Bible PDF.
// Arc: Days 1-8 character before competence, integrity in private. Days
// 9-15 leading by serving. Days 16-23 words — correction, encouragement,
// hard conversations, silence. Days 24-30 building others; leadership
// measured by who grew. Response mechanic: day 3 names one person to
// invest in; days 10, 17, and 24 fold in a check-in on that person; days 8,
// 15, 23, and 30 are a weekly self-assessment on integrity, humility,
// patience, courage, and attentiveness (worded response prompts stand in
// for the brief's bespoke rule-of-life artifact — see docs/VERSE_MAP.md
// "Known engine simplification"). Cautions respected: written for anyone
// with influence over anyone — a parent, an older sibling, a small group
// leader, a team lead — not only formal authority.
import type { FaithPlanDef } from "../types";

export const godlyLeader: FaithPlanDef = {
  id: "godly-leader",
  title: "Becoming a Godly Leader",
  tagline: "30 days shaping a steady heart.",
  duration: 30,
  color: "from-cyan-500/30 to-blue-500/30",
  emoji: "👑",
  checkInQuestion: "How much of your influence right now is shaped by character versus performance?",
  artifactName: "Your Rule of Life",
  artifactDescription: "A personal leadership rule of life, plus a record of investing in one specific person for thirty days.",
  whatYoullBuild: "A personal rule of life for how you lead — whoever you lead, however small or unofficial that leadership is — and a thirty-day record of investing in one actual person, because leadership here gets measured by who grew, not by who was in charge.",
  completionTitle: "Measured by who grew.",
  completionCopy: "Not by a title, a platform, or how in-charge anything felt — by one actual person you invested in for thirty days, and by a rule of life built in private long before anyone was watching. That's the whole definition this plan has been working from. Keep leading the same way tomorrow: quietly, toward someone specific, whether or not anyone official ever calls it leadership.",
  milestoneDays: [8, 15, 23, 30],
  days: [
    {
      day: 1,
      title: "Before the crown",
      verseRef: "1 Kings 3:7-9",
      verseText: "Now, LORD my God, you have made your servant king instead of David my father. I am just a little child. I don't know how to go out or come in... Give your servant therefore an understanding heart to judge your people, that I may discern between good and evil.",
      devotion:
        "Solomon says this on the night he could have asked for anything — wealth, victory, a long life — and God had explicitly told him to ask. His actual request opens with an admission most new leaders would edit out before saying out loud: I am just a little child, I don't know how to go out or come in. Whatever influence you're carrying right now — official or not, a title or just people who happen to watch how you handle things — this plan starts here rather than with technique, because Solomon's request wasn't for skill. It was for an understanding heart. That's this plan's whole thirty-day bet: character first, skill built on top of it.",
      prayer: "God, like Solomon, I don't fully know how to go out or come in with the influence I've been given. Give me an understanding heart before you give me anything else.",
      challenge: "Name one specific person or group you currently have influence over — even informally — and write what you'd honestly ask God for regarding them tonight.",
      responsePrompt: "Who do you have influence over, and what would you honestly ask God for regarding them?",
    },
    {
      day: 2,
      title: "Guided by the hands",
      verseRef: "Psalm 78:72",
      verseText: "So he was their shepherd according to the integrity of his heart, and guided them by the skillfulness of his hands.",
      devotion:
        "Two things are named as the basis for David's leadership here, in a specific order: integrity of heart first, skillfulness of hands second. Not integrity instead of skill — both are named, both mattered — but the sequence is deliberate, and it's the sequence this plan is built on too. Skill without integrity underneath it eventually guides people somewhere the leader wouldn't want them led. Today, don't inventory your skills. Inventory the heart doing the guiding, honestly, before anything gets built on top of it.",
      prayer: "God, let the integrity of my heart come before the skillfulness of my hands. I don't want to guide anyone well on skill alone.",
      challenge: "Write one honest sentence about the current integrity of your heart — not your competence, just your heart — toward the people you influence.",
      responsePrompt: "What's the honest state of your heart right now, toward the people you influence?",
    },
    {
      day: 3,
      title: "One name",
      verseRef: "2 Timothy 2:2",
      verseText: "The things which you have heard from me among many witnesses, commit the same things to faithful men who will be able to teach others also.",
      devotion:
        "Paul doesn't ask Timothy to reach a crowd here — he asks him to commit what he's learned to specific, named, faithful people, few enough to actually be taught well, who could then continue the same pattern with others. Leadership measured by who grew starts small and specific, not broad and abstract. Today's task sets the frame for the rest of this plan: name one actual person — not humanity in general, not \"my team\" as a category — that you sense you're meant to invest in over these thirty days. It can be someone younger, someone struggling, someone you already lead in some way, official or not.",
      prayer: "God, show me the one specific person you want me investing in over these thirty days — not a vague audience, an actual name.",
      challenge: "Name one specific person you'll invest in for the rest of this plan, and write one sentence about why them.",
      responsePrompt: "Who's the one person you're investing in for these thirty days, and why them?",
    },
    {
      day: 4,
      title: "No one is watching",
      verseRef: "Genesis 39:9",
      verseText: "No one is greater in this house than I am, and he has not kept back anything from me but you, because you are his wife. How then can I do this great wickedness, and sin against God?",
      devotion:
        "Joseph says this alone with Potiphar's wife, with no witness, full authority over the household already in his hands, and every practical reason to believe he could get away with it. His refusal isn't framed around Potiphar's potential discovery — it's framed around God, the one witness Joseph can't get away from regardless of who else is or isn't watching. Character before competence means exactly this: what you do when your authority is real, the opportunity is private, and no one with influence over your reputation is in the room. Today, name honestly where your own version of this test currently sits.",
      prayer: "God, you're the witness even when no one else is in the room. Show me honestly where my own private test is right now, and give me Joseph's answer.",
      challenge: "Name one place where your integrity is currently only tested in private, with no human witness, and write what faithfulness there actually looks like.",
      responsePrompt: "Where is your integrity currently only tested in private, and what does faithfulness there look like?",
    },
    {
      day: 5,
      title: "What guides you home",
      verseRef: "Proverbs 11:3",
      verseText: "The integrity of the upright shall guide them, but the perverseness of the treacherous shall destroy them.",
      devotion:
        "\"Guide\" is the word worth sitting with here — integrity doesn't just protect the upright from consequence, it actively guides them, functioning like a compass rather than a fence. That's a useful correction if you've mostly thought of integrity as the thing that keeps you out of trouble. This verse pictures it as the thing that actually points you somewhere, decision after decision, especially in the moments too small or too fast for a full ethical deliberation. Today, notice one place integrity quietly guided a small decision you almost didn't think about.",
      prayer: "God, let integrity guide me today, not just protect me — even in the small, fast decisions I barely notice making.",
      challenge: "Notice one small decision today where integrity guided you before you consciously thought about it, and name it.",
      responsePrompt: "What small decision did integrity quietly guide today?",
    },
    {
      day: 6,
      title: "A very little",
      verseRef: "Luke 16:10",
      verseText: "He who is faithful in a very little is faithful also in much. He who is dishonest in a very little is also dishonest in much.",
      devotion:
        "Nothing in this verse is about scale — it's entirely about consistency, the pattern carrying across from a very little to much regardless of which direction it runs. It's tempting to treat small dishonesties as separate from the bigger integrity that supposedly matters more: the little white lie, the slightly padded report, the small thing kept back. This verse refuses that separation. The small and the large are the same pattern, just at different volumes. Today, find one \"very little\" thing — genuinely small — and be faithful in exactly that, on the theory this verse states directly: it's not actually separate from the much.",
      prayer: "God, I want to be faithful in the very little today, not just save my integrity for the decisions that feel like they matter more.",
      challenge: "Find one genuinely small thing today — a small honesty, a small promise — and be faithful in it deliberately.",
      responsePrompt: "What small thing were you faithful in today, on purpose?",
    },
    {
      day: 7,
      title: "Not your youth",
      verseRef: "1 Timothy 4:12",
      verseText: "Let no man despise your youth; but be an example to those who believe, in word, in your way of life, in love, in spirit, in faith, and in purity.",
      devotion:
        "Timothy was young for the responsibility Paul had given him, likely younger than several people he was leading, and the instruction here isn't to wait until age catches up to the role. It's to be an example now, across six specific areas, and let the example itself answer the objection rather than arguing against it directly. If part of what disqualifies you in your own mind is age, inexperience, or lack of an official title, this verse doesn't dismiss the objection — it just redirects the response. Today, pick one of the six areas Paul names and be the example, regardless of whether you feel qualified yet.",
      prayer: "God, don't let me wait for permission I think I'm missing. Let my life be the example today, in whichever of these six areas I'm weakest.",
      challenge: "Pick one of the six areas — word, way of life, love, spirit, faith, purity — and be a deliberate example in it today.",
      responsePrompt: "Which of the six areas did you focus on today, and what did that look like?",
    },
    {
      day: 8,
      title: "In all things",
      verseRef: "Titus 2:7-8",
      verseText: "In all things show yourself an example of good works. In your teaching, show integrity, seriousness, incorruptibility, and soundness of speech that can't be condemned, that he who opposes you may be ashamed.",
      devotion:
        "A week of naming private tests, small faithfulness, and youth-despite-inexperience closes on this wide phrase: in all things. Not a separate category of \"leadership behavior\" reserved for visible moments, but a single, undivided integrity running through everything. Before moving into next week's arc — leading by serving — pause and take an honest inventory of the week behind you. This is the plan's first weekly self-assessment: five words, five honest ratings, no need to perform improvement that isn't real yet.",
      prayer: "God, thank you for a week of learning where my character actually stands. Show me honestly, not generously, where I am on each of these.",
      challenge: "Rate yourself honestly, 1 to 5, on integrity, humility, patience, courage, and attentiveness this week, and name the one needing the most attention.",
      responsePrompt: "Rate yourself 1-5 on integrity, humility, patience, courage, and attentiveness — which one needs attention most?",
      isWeekMarker: true,
    },
    {
      day: 9,
      title: "Whose feet",
      verseRef: "John 13:14-15",
      verseText: "If I then, the Lord and the Teacher, have washed your feet, you also ought to wash one another's feet. For I have given you an example, that you should also do as I have done to you.",
      devotion:
        "Foot washing was a task for the lowest servant in the household, and Jesus performs it himself, explicitly naming his own authority — Lord and Teacher — in the same breath as the towel. The example isn't leadership despite the low task; it's leadership demonstrated specifically through the low task, chosen on purpose. This week turns from private character to how that character gets lived out toward the people you lead. Today, find the actual, current equivalent of foot washing available to you — something beneath your role, not despite it — and do it.",
      prayer: "God, show me the foot-washing task available to me today — the thing beneath my role that would actually serve someone well.",
      challenge: "Do one task today that's beneath your usual role or position, specifically for someone you lead or influence.",
      responsePrompt: "What was today's foot-washing task, and who was it for?",
    },
    {
      day: 10,
      title: "Who was greatest",
      verseRef: "Mark 9:33-35",
      verseText: "He came to Capernaum... they had disputed with one another on the way about who was the greatest. He sat down and called the twelve; and he said to them, \"If any man wants to be first, he shall be last of all, and servant of all.\"",
      devotion:
        "The disciples' argument happened privately, on the road, and Jesus already knew what they'd been arguing about before he asked — the question about status was apparently loud enough internally even when unspoken aloud. His answer doesn't rebuke the ambition directly; it redefines what \"first\" actually means. Today, before continuing this week's theme, check in on the person you named on day three. How are they actually doing? What have you noticed since you started paying deliberate attention?",
      prayer: "God, quiet whatever version of 'who is the greatest' is running underneath my own ambitions today, the way you quieted the twelve.",
      challenge: "Check in with the person you're investing in — a real conversation, even brief — and notice one thing about how they're doing.",
      responsePrompt: "How is the person you're investing in doing? What did you notice or learn checking in today?",
    },
    {
      day: 11,
      title: "Emptied",
      verseRef: "Philippians 2:5-8",
      verseText: "Have this in your mind, which was also in Christ Jesus, who, existing in the form of God, didn't consider equality with God a thing to be grasped, but emptied himself, taking the form of a servant, being made in the likeness of men.",
      devotion:
        "\"Didn't consider equality with God a thing to be grasped\" describes a choice against holding tightly to status that was actually, legitimately his. That's a sharper standard than simply being humble about status you don't really have — it's releasing status you do have, on purpose, for the sake of the people being served. If part of your leadership currently involves gripping something tightly — a title, a decision-making authority, credit for something you led well — this verse names that grip specifically and asks what it would mean to empty it a little today.",
      prayer: "God, show me what I'm gripping tightly that Christ, with far more right to grip, let go of instead. Help me empty it a little today.",
      challenge: "Name one piece of status, credit, or authority you're gripping tightly, and release a specific piece of it today.",
      responsePrompt: "What did you grip loosely today that you'd normally hold on to?",
    },
    {
      day: 12,
      title: "Not lording it over",
      verseRef: "1 Peter 5:1-3",
      verseText: "Shepherd the flock of God which is among you, exercising the oversight, not under compulsion, but voluntarily; not for dishonest gain, but willingly; not as lording it over those entrusted to you, but making yourselves examples to the flock.",
      devotion:
        "Three specific corrections run through this instruction to elders: not under compulsion but voluntarily, not for gain but willingly, not lording it over but as an example. Each pairing names a real temptation available to anyone with oversight over others — reluctant duty, self-interested motive, controlling posture — and answers it directly rather than vaguely. Today, check your own oversight against these three pairs honestly: which one is closest to true of you right now, and which is furthest?",
      prayer: "God, check my oversight against all three of these today — not reluctant, not self-interested, not controlling. Show me which one needs the most correction.",
      challenge: "Honestly identify which of the three pairs — compulsion/voluntary, gain/willing, lording/example — needs the most correction in you right now.",
      responsePrompt: "Which of the three pairs is furthest from true of you right now, and what would correcting it look like?",
    },
    {
      day: 13,
      title: "Under bondage to all",
      verseRef: "1 Corinthians 9:19",
      verseText: "For though I was free from all, I brought myself under bondage to all, that I might gain the more.",
      devotion:
        "Paul names his own freedom explicitly here before describing what he chose to do with it — not forced servitude, a freely chosen one, entered into specifically for the sake of the people he was trying to reach. That distinction matters for leadership: serving from freedom is different from serving because you feel trapped into it, even when the outward actions look identical. Today, notice honestly whether your service toward the people you lead currently feels chosen or compelled, and bring the compelled parts to God directly.",
      prayer: "God, where my service has started to feel compelled rather than chosen, show me. I want to serve the way Paul did — freely, not trapped.",
      challenge: "Name one act of service you currently do out of obligation rather than choice, and pray honestly about it today.",
      responsePrompt: "What service currently feels compelled rather than freely chosen, and what did you bring to God about it?",
    },
    {
      day: 14,
      title: "Not ourselves",
      verseRef: "2 Corinthians 4:5",
      verseText: "For we don't preach ourselves, but Christ Jesus as Lord, and ourselves as your servants for Jesus' sake,",
      devotion:
        "The order in this verse corrects a subtle drift available to anyone whose influence grows: Christ as Lord first, the leader positioned as servant second, both stated plainly rather than assumed. It's worth checking your own instincts against this order today — when you picture the people you lead thinking well of your leadership, is Christ actually the one being pointed to, or has the pointing quietly redirected toward you? Today, do one thing that visibly points toward Christ rather than toward your own competence or character.",
      prayer: "God, let today's leadership point to you, not to me. Show me where the pointing has quietly redirected toward myself instead.",
      challenge: "Do one specific thing today that visibly gives credit to Christ rather than to your own effort or character.",
      responsePrompt: "What did you do today that pointed toward Christ instead of toward yourself?",
    },
    {
      day: 15,
      title: "Tenderly affectionate",
      verseRef: "Romans 12:10",
      verseText: "In love of the brothers be tenderly affectionate to one another; in honor prefer one another,",
      devotion:
        "\"Prefer one another\" closes a week about serving on a specific, practical note — actively ranking someone else's honor above your own in a given moment, not as a occasional grand gesture but a repeated posture. That's a fitting close to this week and a fitting checkpoint before moving into next week's arc on words. Before you go on, take the second weekly self-assessment honestly: how did serving actually go this week, underneath whatever got visibly done?",
      prayer: "God, thank you for a week of learning what serving actually costs. Show me honestly where I preferred myself instead of others.",
      challenge: "Rate yourself honestly, 1 to 5, on integrity, humility, patience, courage, and attentiveness this week, and name what changed since day eight.",
      responsePrompt: "Rate yourself 1-5 again — what changed since day eight's self-assessment, and what hasn't?",
      isWeekMarker: true,
    },
    {
      day: 16,
      title: "A gentle answer",
      verseRef: "Proverbs 15:1",
      verseText: "A gentle answer turns away wrath, but a harsh word stirs up anger.",
      devotion:
        "This verse doesn't promise a gentle answer will always resolve the underlying conflict — only that it turns away the wrath specifically, the escalation, the spiral a harsh word would otherwise stir up. That's a modest, practical claim, not a guarantee everything gets fixed by tone alone. This week turns to the words a leader actually uses — correction, encouragement, hard conversations, and silence — starting with this basic mechanism. Today, notice one moment where a harsher answer was available and choose the gentler one instead, and watch what it actually does to the temperature of the conversation.",
      prayer: "God, give me a gentle answer today in the moment a harsh one would come more naturally. Let me watch what it actually does.",
      challenge: "Notice one moment today where a harsh response was available, and deliberately choose a gentle one instead.",
      responsePrompt: "What harsh response did you trade for a gentle one today, and what happened?",
    },
    {
      day: 17,
      title: "Truth, in love",
      verseRef: "Ephesians 4:15",
      verseText: "...but speaking truth in love, we may grow up in all things into him who is the head, Christ,",
      devotion:
        "Both halves of this phrase are load-bearing, and leaders tend to drift toward one at the expense of the other — truth without love curdling into harshness, love without truth curdling into avoidance. \"Speaking truth in love\" refuses the trade-off, holding both as one act rather than two competing options. Before today's regular task, check in again with the person you're investing in: is there a truth you've been avoiding telling them out of a misplaced kindness, or a kindness you've been withholding in the name of honesty?",
      prayer: "God, show me if I've traded truth for comfortable silence, or love for harsh honesty, with the person I'm investing in. Give me both today.",
      challenge: "Check in with the person you're investing in, and notice honestly whether you owe them more truth, more warmth, or both.",
      responsePrompt: "Checking in on the person you're investing in — do you owe them more truth, more warmth, or both right now?",
    },
    {
      day: 18,
      title: "Caught in a fault",
      verseRef: "Galatians 6:1",
      verseText: "Brothers, even if a man is caught in some fault, you who are spiritual must restore such a one in a spirit of gentleness, looking to yourself so that you also aren't tempted.",
      devotion:
        "The instruction to restore in gentleness comes with an unusual built-in check — looking to yourself so that you also aren't tempted, a reminder aimed at the corrector, not just the person being corrected. Correction done from a posture of moral distance, forgetting your own vulnerability to the same fault, tends to curdle into something harsher than this verse intends. Today, before correcting anything in someone else, name honestly one way you're vulnerable to the very same fault, and let that shape the gentleness of how you approach it.",
      prayer: "God, before I correct anyone today, show me my own vulnerability to the same fault. Let that keep the correction gentle.",
      challenge: "Before any correction you give today, name privately one way you're vulnerable to the same issue.",
      responsePrompt: "What correction did you give today, and what vulnerability in yourself did you check first?",
    },
    {
      day: 19,
      title: "Between you and him alone",
      verseRef: "Matthew 18:15",
      verseText: "If your brother sins against you, go, show him his fault between you and him alone. If he listens to you, you have gained back your brother.",
      devotion:
        "The instruction is specific about scale — go, and keep it between you and him alone, not a group text, not raised in front of others, not delayed until it can be mentioned indirectly. \"Between you and him alone\" is doing real work here, protecting the person being corrected from public exposure and protecting the relationship itself from an audience it doesn't need. Hard conversations led this way cost the leader something — the harder, more private route, instead of the easier public or indirect one. Today, if there's a hard conversation you've been avoiding or having indirectly, take the private, direct route instead.",
      prayer: "God, give me the courage to go, privately and directly, instead of avoiding the hard conversation or having it indirectly.",
      challenge: "If there's a hard conversation you've been avoiding or handling indirectly, have it privately and directly today.",
      responsePrompt: "What direct, private conversation did you have today that you'd been avoiding or handling sideways?",
    },
    {
      day: 20,
      title: "Fitly spoken",
      verseRef: "Proverbs 25:11",
      verseText: "A word fitly spoken is like apples of gold in settings of silver.",
      devotion:
        "\"Fitly\" carries the weight in this verse — not just a good word, but one fitted precisely to its moment, its hearer, its actual need. The same true sentence, said at the wrong time or to the wrong person, loses most of its value; said fitly, it's compared to something valuable enough to be crafted, not just spoken. Today's task is about encouragement specifically: find one word that's actually fitted to a specific person's current situation, not a generic compliment, and say it.",
      prayer: "God, give me a word today that's actually fitted to someone's real situation, not a generic compliment I could say to anyone.",
      challenge: "Say one specific, well-fitted word of encouragement to someone today — precise to their actual situation, not generic.",
      responsePrompt: "What fitly-spoken word did you give today, and to whom?",
    },
    {
      day: 21,
      title: "Seasoned with salt",
      verseRef: "Colossians 4:6",
      verseText: "Let your speech always be with grace, seasoned with salt, that you may know how you ought to answer each one.",
      devotion:
        "\"Each one\" is the operative phrase here — this verse doesn't hand over a single formula for speech that works identically for everyone, it asks for grace seasoned with enough attentiveness to know how to answer this specific person, differently than the last one. Leadership words that are technically true but delivered identically regardless of who's receiving them tend to miss their target more often than they land. Today, before speaking to someone you lead, pause and consider them specifically — not a category, this person — before choosing how to answer.",
      prayer: "God, give me the attentiveness to answer each person as themselves today, not with a formula I apply to everyone the same way.",
      challenge: "Before your next conversation with someone you lead, pause and consider what this specific person needs, not a generic approach.",
      responsePrompt: "Who did you speak to today with specific attentiveness to them, rather than a generic approach?",
    },
    {
      day: 22,
      title: "A time to keep silence",
      verseRef: "Ecclesiastes 3:7",
      verseText: "...a time to tear, and a time to sew; a time to keep silence, and a time to speak;",
      devotion:
        "Silence gets named here as its own deliberate season, on equal footing with speaking, not as a failure to have anything to say. Leaders under pressure to seem decisive or wise often default to filling every moment with words, treating silence as an absence rather than a choice. This week has been about words — correction, encouragement, hard conversations — and it closes today on the discipline of withholding them. Today, find one moment where the leaderly move is actually silence, not another word, and practice it.",
      prayer: "God, show me the moment today when the wisest thing I can offer is silence, not another word. Give me the discipline to actually keep it.",
      challenge: "Find one moment today where you'd normally speak, and deliberately choose silence instead.",
      responsePrompt: "Where did you choose silence today instead of speaking, and what did that reveal?",
    },
    {
      day: 23,
      title: "Sweet to the soul",
      verseRef: "Proverbs 16:24",
      verseText: "Pleasant words are a honeycomb, sweet to the soul, and health to the bones.",
      devotion:
        "The imagery here is physical, not just emotional — sweetness, health, bones — suggesting pleasant words do something closer to nourishment than mere pleasantry. A week spent on gentleness, truth, correction, and silence closes on this reminder: the goal of leaderly speech was never simply accuracy. It was health, in the person receiving it. Before moving into the final week, take the third weekly self-assessment honestly, especially on the words-related qualities — patience and attentiveness — this week actually tested.",
      prayer: "God, thank you for a week that tested my words closely. Show me honestly where they were health to someone, and where they weren't.",
      challenge: "Rate yourself honestly, 1 to 5, on integrity, humility, patience, courage, and attentiveness this week, focused especially on your words.",
      responsePrompt: "Rate yourself 1-5 again, focused on this week's words — where were they health, and where weren't they?",
      isWeekMarker: true,
    },
    {
      day: 24,
      title: "Iron sharpens iron",
      verseRef: "Proverbs 27:17",
      verseText: "Iron sharpens iron; so a man sharpens his friend's countenance.",
      devotion:
        "Iron doesn't sharpen iron without friction, contact, and some resistance — the image isn't gentle, and the sharpening it describes isn't passive proximity. This final week turns to building others, and it's worth naming honestly that real investment in someone includes friction sometimes, not just encouragement. Check in with the person you've been investing in one more time today: has the investment included any actual sharpening, any honest challenge, or has it stayed comfortable the whole way through?",
      prayer: "God, show me if my investment in this person has included real sharpening, or if I've kept it too comfortable to actually help them grow.",
      challenge: "Check in with the person you're investing in, and if there's been no real sharpening yet, offer one honest challenge today.",
      responsePrompt: "Checking in one more time — has your investment in this person included real sharpening, or just comfort?",
    },
    {
      day: 25,
      title: "Until we all attain",
      verseRef: "Ephesians 4:11-12",
      verseText: "He gave some to be apostles; and some, prophets; and some, evangelists; and some, shepherds and teachers; for the perfecting of the saints, to the work of serving, to the building up of the body of Christ,",
      devotion:
        "The gifts named here aren't given for their own display — the stated purpose is the perfecting of others, the building up of a body that extends past the gifted person. Whatever specific gift or role you carry, this verse frames its whole point as what it produces in other people, not what it demonstrates about you. Today, name one gift you have and one specific way it could be used today purely to build up someone else, with no visible credit attached to you.",
      prayer: "God, let my gift build someone else up today, with no need for the credit to trace back to me.",
      challenge: "Use one of your specific gifts today purely to build up someone else, in a way that gives them the credit, not you.",
      responsePrompt: "What gift did you use today to build someone else up, without needing credit for it?",
    },
    {
      day: 26,
      title: "Hands laid on him",
      verseRef: "Deuteronomy 34:9",
      verseText: "Joshua the son of Nun was full of the spirit of wisdom, for Moses had laid his hands on him. The children of Israel listened to him, and did as the LORD commanded Moses.",
      devotion:
        "This verse arrives right after Moses' death, the transition already complete — Joshua full of wisdom specifically because Moses had laid hands on him earlier, an investment made well before this moment of need. Moses couldn't lead Israel into the promised land himself; his real legacy was Joshua, prepared in advance. Today, ask honestly: if your own leadership ended tomorrow, who's currently been prepared enough to continue what actually matters? If the honest answer is no one yet, let that shape today's investment.",
      prayer: "God, like Moses with Joshua, let me be investing now in someone who could continue what matters, long before I'm gone from the picture.",
      challenge: "Name honestly who could currently continue what you're building if you stepped away tomorrow, and take one step to prepare them further.",
      responsePrompt: "Who could continue what you're building if you stepped away tomorrow — and what did you do today to prepare them?",
    },
    {
      day: 27,
      title: "What you saw in me",
      verseRef: "Philippians 4:9",
      verseText: "Do the things which you learned, received, heard, and saw in me, and the God of peace will be with you.",
      devotion:
        "Paul points to something observable here, not just taught — learned, received, heard, and saw, four verbs, the last one specifically about what was watched rather than what was said. Building others includes teaching, but this verse names something wider: the parts of your character that get transmitted just by being watched, whether or not you're consciously teaching in the moment. Today, consider honestly what the person you're investing in has actually seen in you, beyond what you've deliberately said, and whether it's consistent with what you've been saying.",
      prayer: "God, let what's seen in me match what I've been saying. Make the watched parts of my life as trustworthy as the taught parts.",
      challenge: "Ask yourself honestly what the person you're investing in has seen in you that you never explicitly taught them.",
      responsePrompt: "What has this person seen in you, beyond what you've explicitly taught them — and does it match?",
    },
    {
      day: 28,
      title: "My children, walking in truth",
      verseRef: "3 John 1:4",
      verseText: "I have no greater joy than this: to hear about my children walking in truth.",
      devotion:
        "The joy named here isn't in the writer's own accomplishments — it's entirely relocated onto someone else's walk, someone else's truth, someone else's growth. That's the clearest possible statement of what this whole plan has been measuring leadership by. Take the final weekly self-assessment today, and add one more question to the usual five: when you picture the person you've invested in over these four weeks, is there real joy there, genuinely for their sake?",
      prayer: "God, give me this kind of joy — not in my own growth, but genuinely in theirs. Thank you for four weeks of learning what that costs and what it gives back.",
      challenge: "Rate yourself honestly, 1 to 5, on all five qualities one final time, and write one honest sentence about your joy over the person you invested in.",
      responsePrompt: "Rate yourself 1-5 one final time, and write one sentence about your actual joy over this person's growth.",
      isWeekMarker: true,
    },
    {
      day: 29,
      title: "Who you walk with",
      verseRef: "Proverbs 13:20",
      verseText: "One who walks with wise men grows wise, but a companion of fools suffers harm.",
      devotion:
        "This verse cuts both directions for a leader — who you're currently walking with is shaping you, the same way your own walk has been shaping the person you invested in over the last month. Leadership doesn't exempt anyone from this dynamic; it just means the influence runs in more than one direction at once. Today, look honestly at who you're currently walking with, and whether that company is making you wiser or quietly wearing you down.",
      prayer: "God, show me honestly who I'm currently walking with, and whether that company is making me wiser or wearing me down.",
      challenge: "Name who you currently walk closely with, and write one honest sentence about whether that company is making you wiser.",
      responsePrompt: "Who are you walking closely with right now, and is it making you wiser?",
    },
    {
      day: 30,
      title: "Imitators, not originals",
      verseRef: "1 Corinthians 11:1",
      verseText: "Be imitators of me, even as I also am of Christ.",
      devotion:
        "Paul's confidence here is bounded, not absolute — imitate me, but only insofar as I'm imitating Christ, a chain of imitation with Christ at its actual origin, not Paul. That's the honest close for thirty days built around one person you invested in. You were never meant to be their final destination, only one more link pointing them toward the same Christ you've been imitating imperfectly the whole way through. Today, look back at your rule of life across all four weekly self-assessments, and write your finished purpose statement for how you'll keep leading — imperfectly, imitably, pointing past yourself.",
      prayer: "God, I've been an imperfect link in this chain for thirty days, same as Paul was. Thank you for the one person I invested in. Keep me imitating you well enough to be worth imitating, long after today.",
      challenge: "Read back through all four weekly self-assessments, and write one sentence for how you'll keep leading this way tomorrow.",
      responsePrompt: "Looking back at all four self-assessments and thirty days invested in one person — how will you keep leading tomorrow?",
    },
  ],
};
