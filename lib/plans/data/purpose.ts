// Real content, verified against the user-supplied WEB Bible PDF.
// Arc: Days 1-7 who you already are — identity before assignment. Days 8-14
// what you've been given. Days 15-22 who it's for — aimed at people, not
// self-actualization. Days 23-30 the next actual step. Response mechanic:
// inventory answers days 1-6, then a one-sentence purpose statement drafted
// and revised on days 7, 14, 21, 28 (the engine's generic response box and
// text-only Completion artifact stand in for the brief's bespoke
// revision-history view — see docs/VERSE_MAP.md "Known engine
// simplification"). Cautions respected: no prosperity or LinkedIn register;
// days 9, 11, and 13 explicitly honor unglamorous, physical, or hidden work.
import type { FaithPlanDef } from "../types";

export const purpose: FaithPlanDef = {
  id: "purpose",
  title: "30 Days of Purpose",
  tagline: "Hear the quiet call beneath the noise.",
  duration: 30,
  color: "from-amber-500/30 to-orange-500/30",
  emoji: "🔥",
  checkInQuestion: "How much of your worth right now depends on what you produce?",
  artifactName: "Your Purpose Statement",
  artifactDescription: "One sentence, drafted on day 7 and revised three more times as thirty days of listening actually changed it.",
  whatYoullBuild: "A six-day inventory of who you actually are, what you've actually been given, and who it's actually for — and a one-sentence purpose statement, written once and revised three more times, instead of manufactured in an afternoon.",
  completionTitle: "The call was never loud.",
  completionCopy: "Thirty days ago this might have felt like it needed a stage, a title, or an audience to count. What you have instead is quieter than that: a sentence, revised four times, closer to true each time — and thirty days of proof that the next step is usually smaller and more local than the noise around \"purpose\" makes it sound.",
  milestoneDays: [7, 14, 21, 28],
  days: [
    {
      day: 1,
      title: "Image, not résumé",
      verseRef: "Genesis 1:27",
      verseText: "God created man in his own image. In God's image he created him; male and female he created them.",
      devotion:
        "Before Adam names a single animal, tends a single garden, or does one recognizable day's work, this verse has already happened to him. The image comes first — stamped into him on a day with nothing yet accomplished, nothing yet produced, no résumé of any kind. That ordering is the whole starting point of this plan: whatever purpose turns out to mean for you over the next thirty days, it gets built on top of something already true, not used to earn something not yet true. If you've been treating your worth as a running tally of output, this verse is asking you to set that tally down for a day and start from the image instead.",
      prayer: "God, I keep treating my worth like something I have to earn a fresh supply of every day. Today I'm starting from your image instead — placed in me before I did anything at all.",
      challenge: "Write one sentence describing yourself without mentioning anything you do, produce, or achieve.",
      responsePrompt: "Who are you when nothing you've done gets mentioned?",
    },
    {
      day: 2,
      title: "Known before formed",
      verseRef: "Jeremiah 1:5",
      verseText: "Before I formed you in the womb, I knew you. Before you were born, I sanctified you. I have appointed you a prophet to the nations.",
      devotion:
        "Jeremiah's specific assignment — prophet to the nations — isn't yours, and this plan won't pretend otherwise. What's worth taking from this verse is the sequence underneath the assignment: knowing comes first, then setting apart, then the actual task, in that order. God didn't wait to see what Jeremiah would become useful for before deciding to know him. The knowing was already finished before Jeremiah existed to be useful for anything. Today's inventory question follows that same order — not \"what am I for,\" not yet, but simply: what do you already sense is true about how God knows you, underneath and before any task gets assigned to it?",
      prayer: "You knew me before I existed to be useful for anything, God. I'm not rushing to the assignment today. I'm just sitting with being known first.",
      challenge: "Name one thing you believe is true about how God knows you — not what he wants from you, just how he knows you.",
      responsePrompt: "What do you sense is true about how God knows you, before any task attached to it?",
    },
    {
      day: 3,
      title: "Made, not self-made",
      verseRef: "Psalm 100:3",
      verseText: "Know that the LORD, he is God. It is he who has made us, and we are his. We are his people, and the sheep of his pasture.",
      devotion:
        "\"Know that\" is a command aimed at something people forget by default, not something exotic — that you didn't make yourself. It sounds obvious stated plainly, and it's still the thing most quietly abandoned by anyone chasing purpose hard enough: the slow slide into believing your direction, your gifts, even your usefulness are self-generated, self-earned, self-authored. This verse resets that quietly, three times in three short lines — made by him, his, his people. Today's inventory question is a check against the self-made drift: where in your life have you started acting like you built yourself from nothing?",
      prayer: "You made me, God — I didn't make myself. Show me where I've quietly started acting otherwise, and let today reset that.",
      challenge: "Name one area of your life where you've been acting self-made, and say out loud who actually made you.",
      responsePrompt: "Where have you drifted into acting self-made, and what does 'he made me' change about it?",
    },
    {
      day: 4,
      title: "Who am I",
      verseRef: "Exodus 3:11",
      verseText: "Moses said to God, \"Who am I, that I should go to Pharaoh, and that I should bring the children of Israel out of Egypt?\"",
      devotion:
        "Moses asks this while standing in front of a burning bush that isn't being consumed, having just heard God's voice call his name twice — and his honest, immediate reaction to being addressed by God directly is still self-doubt, not confidence. Purpose in Scripture doesn't arrive as a feeling of readiness; it arrives, repeatedly, to people mid-objection. God's answer to Moses, a few verses later, isn't a resume-building pep talk about Moses' qualifications. It's simply \"I will be with you.\" If your honest answer to any sense of calling right now is closer to Moses' \"who am I\" than to confidence, this verse says that's not disqualifying. It's the normal starting position.",
      prayer: "Who am I, God? That's my honest question too, not manufactured confidence. I'm bringing you the real objection instead of a performed readiness.",
      challenge: "Write down your own honest \"who am I\" objection — the real one, not a spiritual-sounding version of it.",
      responsePrompt: "What's your actual 'who am I' objection, stated honestly?",
    },
    {
      day: 5,
      title: "What the eye skips",
      verseRef: "1 Samuel 16:7",
      verseText: "...sees. For man looks at the outward appearance, but the LORD looks at the heart.",
      devotion:
        "Samuel had already looked at Eliab, Jesse's oldest son, and assumed this was surely the one God had chosen — tall, presentable, obviously suited for the part. God corrects him with this line before Samuel even gets to David, the youngest, the one nobody had bothered to call in from the sheep. The correction matters for your own inventory this week: what you assume disqualifies you — too young, too old, too ordinary, too far from the visible version of \"called\" — may be exactly the kind of outward reading this verse says God doesn't use. Today, name what you privately assume the LORD skips over in you, and hold it against this verse instead of your own assumption.",
      prayer: "God, I've been reading myself the way Samuel read Eliab — by what's visible. Show me what you actually see when you look at my heart instead.",
      challenge: "Name one thing about yourself you assume disqualifies you, and say it out loud against this verse.",
      responsePrompt: "What do you privately assume disqualifies you, and what does 'the LORD looks at the heart' say to that?",
    },
    {
      day: 6,
      title: "Hidden first",
      verseRef: "Colossians 3:3",
      verseText: "...hidden with Christ in God.",
      devotion:
        "This is the last inventory day before tomorrow's first draft, and it's worth closing this section on a word that resists the whole instinct behind purpose-chasing: hidden. Not displayed, not platformed, not finally visible after years of obscurity — hidden, and stated as a settled fact, not a temporary phase to escape. If part of what's driving your search for purpose is a hope that it will finally make you seen, this verse quietly redirects that. The life this verse describes is secure specifically because it's hidden, tucked inside Christ, not because it's finally been put on display. Tomorrow you'll write a first draft of a purpose statement. Before that, sit with the fact that your life is already secure whether or not that statement ever gets seen by anyone.",
      prayer: "My life is hidden with Christ in you, God — already secure, whether anyone ever sees it or not. Let that be settled before I write anything down tomorrow.",
      challenge: "Write one sentence about what would change in how you search for purpose if being seen were never part of the goal.",
      responsePrompt: "What changes if 'being seen' isn't part of what you're actually looking for?",
    },
    {
      day: 7,
      title: "Draft one",
      verseRef: "Ephesians 2:10",
      verseText: "For we are his workmanship, created in Christ Jesus for good works, which God prepared before that we would walk in them.",
      devotion:
        "Workmanship, not raw material left unfinished — this verse pictures something already made, with good works already prepared in advance for it to walk into, not invented under pressure. That's the frame for today's first draft: not manufacturing a purpose from nothing, under a deadline, but noticing what's already been prepared and naming it as honestly as you currently can. A week of inventory sits behind this — who you are before any task, who God says he made, what you privately assume disqualifies you. Write one sentence now. It's allowed to be rough. It's allowed to change. That's the actual point of the next three weeks.",
      prayer: "God, you prepared good works for me in advance — I'm not inventing this from nothing today. Here's my honest first attempt at naming it.",
      challenge: "Write a one-sentence purpose statement — rough, honest, a first draft, not a final answer.",
      responsePrompt: "Write your purpose statement, draft one. One sentence, as honest as you can make it right now.",
      isWeekMarker: true,
    },
    {
      day: 8,
      title: "Whatever you were given",
      verseRef: "1 Peter 4:10",
      verseText: "As each has received a gift, employ it in serving one another, as good managers of the grace of God in its various forms.",
      devotion:
        "\"As each has received\" assumes something specific and slightly deflating for anyone hoping their gift will turn out to be rare or singular: everyone got one. Not some people, waiting to find out if they made the cut — each. The word doing the real work in this verse is \"manager,\" not \"owner.\" Whatever you were given isn't yours to hoard, inflate, or apologize for being smaller than someone else's; it's held in trust, meant to move toward other people. This week shifts the inventory from who you are to what you've actually been handed. Today, name it plainly, without ranking it against anyone else's.",
      prayer: "Whatever you gave me, God, I'm naming it today without comparing it to anyone else's. Show me how to manage it well instead of hoarding it or apologizing for it.",
      challenge: "Name one specific gift or ability you have, and one specific person it could serve this week.",
      responsePrompt: "What's one gift you've received, and who could it actually serve?",
    },
    {
      day: 9,
      title: "Faithful in a few things",
      verseRef: "Matthew 25:21",
      verseText: "Well done, good and faithful servant. You have been faithful over a few things, I will set you over many things.",
      devotion:
        "The servant being praised here didn't manage a kingdom — he was faithful over a few things, plural but modest, the ordinary scale most work actually happens at. There's no mention of size, visibility, or scale in the commendation itself, only faithfulness. If part of what's kept you from naming a purpose is a sense that it needs to sound impressive to count, this verse quietly disagrees: a few things, done faithfully, is the entire basis for the praise. Today, resist the pull toward something that would sound good said out loud, and name one small, unglamorous thing you're actually faithful in right now.",
      prayer: "God, I keep waiting for something impressive-sounding before I count it as purpose. Today I'm naming the small, unglamorous thing I'm actually faithful in instead.",
      challenge: "Name one small, ordinary thing you do faithfully that would never make it onto a résumé.",
      responsePrompt: "What's one small, unglamorous thing you're actually faithful in?",
    },
    {
      day: 10,
      title: "Different, on purpose",
      verseRef: "Romans 12:6",
      verseText: "...having gifts differing according to the grace that was given to us:",
      devotion:
        "The difference itself is described as intentional here — gifts differing according to grace, not differing as an unfortunate side effect of an otherwise uniform plan. If you've spent time wishing your gift looked more like someone else's — louder, more visible, more easily explained at a dinner party — this verse names that comparison as working against the actual design, not toward it. The body this verse goes on to describe needs the difference, not a room full of the same gift repeated. Today's task is small: stop measuring your gift against someone else's for one day, and just describe your own, plainly, as it actually is.",
      prayer: "You gave me a different gift on purpose, God, not by accident. Help me stop measuring it against someone else's today and just use the one you actually gave me.",
      challenge: "Write down one gift you have that looks different from someone you've compared yourself to — without ranking which is better.",
      responsePrompt: "What gift of yours have you been comparing instead of using?",
    },
    {
      day: 11,
      title: "Filled for the work",
      verseRef: "Exodus 31:3",
      verseText: "I have filled him with the Spirit of God, in wisdom, and in understanding, and in knowledge, and in all kinds of workmanship,",
      devotion:
        "This is said about Bezalel, a craftsman assigned to metalwork, stonecutting, and woodcarving for the tabernacle — skilled trade work, done with his hands, not a role that would typically get called \"spiritual\" by comparison to preaching or prophecy. Scripture disagrees with that comparison directly: the Spirit of God filling him is stated in the very same terms used elsewhere for prophets and leaders. If your actual gift is technical, manual, practical — the kind of skill that produces something useful rather than something quotable — this verse refuses to rank it beneath the more visible callings. Today, name a skill you have that's closer to Bezalel's than to a stage, and let it stand without needing to be translated into something more \"spiritual-sounding.\"",
      prayer: "God, you filled Bezalel with your Spirit for cutting stone and shaping wood — ordinary skilled work, called holy without needing to sound impressive. Let me see my own hands-on skill the same way today.",
      challenge: "Name one practical or technical skill you have, and one way it could be used this week without dressing it up.",
      responsePrompt: "What practical skill do you have that doesn't need to sound spiritual to count?",
    },
    {
      day: 12,
      title: "Stir it up",
      verseRef: "2 Timothy 1:6",
      verseText: "For this cause, I remind you that you should stir up the gift of God which is in you through the laying on of my hands.",
      devotion:
        "Paul isn't announcing a new gift to Timothy here — he's reminding him to stir up one already given, already inside him, apparently left sitting unused long enough that it needed a direct nudge. That's a different problem than not having a gift at all, and it's worth checking honestly today: is there something you already know is yours, already named at some point, that's simply gone quiet from disuse rather than absence? Stirring up isn't the same as starting from zero. It's picking back up something already placed in you.",
      prayer: "God, there's a gift in me that's gone quiet from disuse, not absence. Today I'm stirring it back up instead of waiting for a new one to appear.",
      challenge: "Name one gift you already know is yours but have let go quiet, and take one small action today to stir it up.",
      responsePrompt: "What gift has gone quiet in you, and what's one small way to stir it up today?",
    },
    {
      day: 13,
      title: "Whatever your hand finds",
      verseRef: "Ecclesiastes 9:10",
      verseText: "Whatever your hand finds to do, do it with your might;",
      devotion:
        "The Preacher writing Ecclesiastes has already spent most of the book naming how much of life feels repetitive, unresolved, and short of the grand meaning people search for in it — and this is the conclusion he lands on anyway: not a search for something bigger, but full effort given to whatever is actually in front of your hand right now. No qualifier about whether the task is significant enough to deserve that effort. Today's assignment is exactly that plain: name the task currently in front of you — dishes, an email, a chore nobody will thank you for — and give it your actual effort, not a diminished version reserved for \"someday's real work.\"",
      prayer: "Whatever is actually in front of my hand today, God, help me do it with real effort — not a diminished version I'm saving for something that feels bigger.",
      challenge: "Do the next ordinary task in front of you with full effort, and notice if you were holding back before doing it.",
      responsePrompt: "What ordinary task did you give full effort to today, and what did you notice?",
    },
    {
      day: 14,
      title: "Draft two",
      verseRef: "1 Corinthians 4:7",
      verseText: "For who makes you different? And what do you have that you didn't receive?",
      devotion:
        "Both questions in this verse are aimed at deflating a specific kind of pride — the quiet belief that whatever you've built or been given is somehow self-produced rather than received. A week naming gifts, skills, and callings can easily curdle into exactly that belief if it isn't checked. Today, before revising your purpose statement from day seven, sit with these two questions honestly: what in what you just wrote is actually received, not earned or self-made? Then revise the sentence — not from scratch, but sharpened by a week of naming what you've actually been given.",
      prayer: "Everything I named this week was received, God, not earned. Let that stay true as I revise what I wrote a week ago.",
      challenge: "Reread your day 7 purpose statement if you can recall it, then revise it in one sentence, sharpened by this week's inventory.",
      responsePrompt: "Revise your purpose statement — draft two, sharpened by what you've been given.",
      isWeekMarker: true,
    },
    {
      day: 15,
      title: "Not to be served",
      verseRef: "Mark 10:45",
      verseText: "For the Son of Man also came not to be served but to serve, and to give his life as a ransom for many.",
      devotion:
        "This verse arrives right after James and John have asked Jesus for the best seats in his coming kingdom — status, essentially, requested directly and without much subtlety. Jesus' answer reorients the entire ambition rather than granting or denying the request: the pattern he's modeling runs in the opposite direction from being served. This is the hinge this plan turns on now. The first two weeks named who you are and what you've been given. Starting today, the question turns outward: purpose, in this verse's terms, isn't a platform to be elevated onto. It's a direction to serve from.",
      prayer: "God, some of what I want from purpose is closer to James and John's request than I'd like to admit. Turn my ambition from being served toward serving today.",
      challenge: "Name one place you've been quietly hoping purpose would earn you status, and do one small act of unseen service instead today.",
      responsePrompt: "Where were you hoping purpose would elevate you, and what's one act of service you did instead?",
    },
    {
      day: 16,
      title: "Watched, without knowing",
      verseRef: "1 Peter 2:12",
      verseText: "...having good behavior among the nations, so in that of which they speak against you as evildoers, they may see your good works and glorify God in the day of visitation.",
      devotion:
        "This verse assumes an audience the reader can't fully see or control — people forming opinions, some of them unfair, watching from a distance the reader isn't aware of. The response it calls for isn't a campaign to manage that audience's perception. It's simply good behavior, consistent enough that it eventually speaks for itself, glory landing on God rather than the person being watched. Purpose lived this way doesn't require knowing who's watching or when. Today, do one thing well specifically because it's right, not because you expect anyone in particular to notice.",
      prayer: "God, I don't know who's actually watching or when. Let today's good work be for you, not for an audience I'm trying to manage.",
      challenge: "Do one task well today specifically for God, in a way no one you know will likely see or credit.",
      responsePrompt: "What did you do well today that no one was likely to notice or credit?",
    },
    {
      day: 17,
      title: "More than sacrifice",
      verseRef: "Proverbs 21:3",
      verseText: "To do righteousness and justice is more acceptable to the LORD than sacrifice.",
      devotion:
        "Sacrifice, in the world this proverb was written into, was the most visibly religious act available — costly, public, unmistakably devoted. And this verse ranks something quieter above it: doing right by other people, specifically justice, the practical fairness of how they're actually treated. It's a useful check on any purpose statement that leans heavily on devotional language while staying vague about people. Today, get concrete: name one specific person currently being treated unfairly in some corner of your life, and do one small, practical thing toward justice for them.",
      prayer: "God, don't let my sense of purpose stay abstract and devotional while real people around me are treated unfairly. Show me one person, and one practical thing I can do.",
      challenge: "Name one person you know who's currently being treated unfairly, and take one concrete step toward justice for them today.",
      responsePrompt: "Who did you act toward justly today, and what did you actually do?",
    },
    {
      day: 18,
      title: "The mark, not the method",
      verseRef: "John 13:34-35",
      verseText: "A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another. By this everyone will know that you are my disciples.",
      devotion:
        "Jesus doesn't offer a list of impressive achievements as the identifying mark of his followers here — he names love, specifically toward each other, as the single thing that will be recognizable from the outside. It's worth measuring any purpose statement against this directly: does what you wrote describe a method for being noticed, or does it point toward loving specific people well? The verse doesn't ask for love in general, an abstract goodwill toward humanity. It asks for one another — the particular, nearby, sometimes-difficult people already in your life.",
      prayer: "By this they'll know I'm yours, God — not by what I accomplish, but by how I love the people actually in front of me. Let that be true today.",
      challenge: "Name one specific person near you — not humanity in general — and do one concrete act of love toward them today.",
      responsePrompt: "Who's the specific person you loved well today, and what did that look like?",
    },
    {
      day: 19,
      title: "Poured out, not performed",
      verseRef: "Isaiah 58:10",
      verseText: "...and if you pour out your soul to the hungry, and satisfy the afflicted soul, then your light will rise in darkness, and your obscurity will be as the noonday;",
      devotion:
        "This verse sits inside a chapter correcting people who fasted publicly while ignoring the hungry around them — religious performance running alongside real neglect. The correction offered isn't a bigger performance; it's pouring out, a costly, unglamorous, specific act toward someone specifically hungry or afflicted. The light promised here isn't a spotlight earned by being seen doing good. It's what happens naturally when the pouring out is real. Today, find one person with an actual, specific need — not a cause, a person — and pour something out for them.",
      prayer: "God, let today be about pouring out for one actual hungry or afflicted person, not performing generosity where it will be seen. Show me who that is.",
      challenge: "Find one specific person with a real need today, and do one concrete thing to meet it — not a donation to a cause, a direct act.",
      responsePrompt: "Who did you pour something out for today, specifically?",
    },
    {
      day: 20,
      title: "Someone else's weight",
      verseRef: "Galatians 6:2",
      verseText: "Bear one another's burdens, and so fulfill the law of Christ.",
      devotion:
        "\"Fulfill the law of Christ\" is a significant phrase to attach to something this ordinary-sounding — carrying weight that belongs to someone else, not your own. Purpose language often gestures toward big, singular accomplishments; this verse locates the fulfillment of Christ's whole law inside something smaller and more repeatable: noticing a burden that isn't yours and picking part of it up anyway. Today, name one burden currently sitting on someone near you, and take one specific piece of it off their shoulders.",
      prayer: "God, show me one burden near me today that isn't mine to carry, and give me the willingness to pick it up anyway.",
      challenge: "Identify one specific burden someone near you is carrying, and take one concrete piece of it off them today.",
      responsePrompt: "Whose burden did you help carry today, and what did you actually do?",
    },
    {
      day: 21,
      title: "Draft three",
      verseRef: "Hebrews 6:10",
      verseText: "For God is not unrighteous, so as to forget your work and the labor of love which you showed toward his name, in that you served the saints, and still do serve them.",
      devotion:
        "The phrase \"labor of love\" carries real weight in this verse — work that costs something, aimed at people, not applause. Notice what this verse promises and what it doesn't: not that the work will be seen by others, not that it will be rewarded visibly, only that God is not unrighteous enough to forget it. A week of this plan's middle section has been aimed outward — service, justice, love, burden-bearing, most of it unseen by design. Before revising your statement again, ask honestly: does it still describe something aimed at people, or has it drifted back toward describing you?",
      prayer: "God, you don't forget the labor of love, even the parts no one else saw this week. Let that be steady under me as I revise this sentence again.",
      challenge: "Reread your purpose statement and check: is it aimed at people, or has it drifted back to being about you? Revise accordingly.",
      responsePrompt: "Revise your purpose statement — draft three, checked against a week aimed at other people.",
      isWeekMarker: true,
    },
    {
      day: 22,
      title: "Whatever, actually",
      verseRef: "Colossians 3:17",
      verseText: "Whatever you do, in word or in deed, do all in the name of the Lord Jesus, giving thanks to God the Father through him.",
      devotion:
        "\"Whatever you do\" is doing more work in this verse than it first appears — it doesn't carve out a separate category called \"purposeful\" work and leave the rest ordinary. Every word, every deed, the whole undivided range of an ordinary day, gets folded into the same instruction: in the name of the Lord Jesus. That closes this section of the plan on a wide note rather than a narrow one. Purpose, by this verse's measure, isn't a special task waiting to be discovered and separated out from everything else. It's the name attached to whatever you're already doing today.",
      prayer: "Whatever I do today, God — not just the parts that feel significant — let it be done in Jesus' name, with actual thanks, not a divided life split between purposeful and ordinary.",
      challenge: "Pick three ordinary tasks today and consciously do each one 'in the name of the Lord Jesus' before starting it.",
      responsePrompt: "What ordinary task did doing 'in Jesus' name' actually change today?",
    },
    {
      day: 23,
      title: "Doers, not just hearers",
      verseRef: "James 1:22",
      verseText: "But be doers of the word, and not only hearers, deluding your own selves.",
      devotion:
        "James doesn't soften the word for hearing-without-doing — deluding, self-deception, not a harmless gap between intention and action but an active self-lie. That's worth sitting with as this plan turns toward its final stretch: after three weeks of naming, listening, and revising, the remaining risk isn't insight — it's stopping there. Today opens the last arc of this plan, the part aimed at actual next steps rather than more reflection. Before naming anything new, be honest about one thing you've already heard clearly in this plan that you haven't yet done anything about.",
      prayer: "God, I don't want three weeks of listening to end as self-deception. Show me the one thing I've already heard clearly and haven't acted on yet.",
      challenge: "Name one thing this plan has already made clear to you, and do the smallest possible next action on it today.",
      responsePrompt: "What have you already heard clearly that you haven't acted on — and what did you do about it today?",
    },
    {
      day: 24,
      title: "Wait, but strong",
      verseRef: "Psalm 27:14",
      verseText: "Wait for the LORD. Be strong, and let your heart take courage. Yes, wait for the LORD.",
      devotion:
        "Waiting and strength sit side by side in this verse rather than opposed to each other — the command isn't wait passively until strength arrives, nor charge ahead impatiently past the waiting. Both are held together, stated twice, framing the waiting itself as the place courage gets practiced rather than a delay before the real courage starts. If part of your next step still isn't clear, this verse says that's not a failure of the plan or a sign you've missed something. Waiting, done with a strong and courageous heart rather than an anxious one, is itself part of the next step.",
      prayer: "God, some of what's next for me still isn't clear. Let me wait for you with a strong, courageous heart instead of an anxious one today.",
      challenge: "Name one thing you're currently waiting on, and write one sentence about what waiting for it with courage — not anxiety — would look like.",
      responsePrompt: "What are you waiting on, and what would waiting for it with courage look like?",
    },
    {
      day: 25,
      title: "Here I am",
      verseRef: "Isaiah 6:8",
      verseText: "Then I said, \"Here I am. Send me!\"",
      devotion:
        "Isaiah's response comes immediately after a vision so overwhelming he'd just confessed he was a ruined man in the presence of a holy God — and the very next thing recorded is this fast, simple offer, made before he knows a single detail of the assignment. He doesn't ask what the task is, how long it will take, or whether it will succeed. \"Here I am\" comes first; the content of \"send me\" comes after. Today, practice that order in something small: say yes to being available before you know the full shape of what you're saying yes to.",
      prayer: "Here I am, God. Send me — I don't need every detail settled first. I'm available before I know the full shape of what you're asking.",
      challenge: "Say yes to one small, specific act of availability today before knowing exactly how it will unfold.",
      responsePrompt: "What did you say 'here I am, send me' to today, before knowing the full shape of it?",
    },
    {
      day: 26,
      title: "The next step named",
      verseRef: "Psalm 32:8",
      verseText: "I will instruct you and teach you in the way which you shall go. I will counsel you with my eye on you.",
      devotion:
        "\"The way which you shall go\" is singular and immediate in this verse, not a full map laid out from here to the end. Instruction and counsel are promised, attentive and ongoing — \"my eye on you\" — but not the entire itinerary handed over at once. That's a useful correction if part of what's kept you from acting is waiting for the whole path to become visible first. This verse promises guidance for the next step, given with attention, not the full route in advance. Today, ask specifically for that: not the whole plan, just the next actual step.",
      prayer: "I don't need the whole map today, God — just the next step, the way you promise here. Instruct me in that, with your eye on me.",
      challenge: "Ask God specifically for the next single step, not the whole plan, and write down whatever comes.",
      responsePrompt: "What's the one next step you sense, without needing the whole path yet?",
    },
    {
      day: 27,
      title: "Planned and directed",
      verseRef: "Proverbs 16:9",
      verseText: "A man's heart plans his course, but the LORD directs his steps.",
      devotion:
        "Both halves of this verse are true at once, not in tension — planning is real, expected, not discouraged, and direction still belongs to God underneath the plan. That's a useful balance for the step you're about to name: plan it honestly, specifically, without pretending you're just passively waiting for instructions to arrive. And hold it loosely enough that the LORD directing your actual steps stays more true than the plan itself. Today, write the plan. Then say, out loud, that the direction still isn't fully yours to control.",
      prayer: "I'm planning my course today, God, honestly and specifically — and I know you still direct the actual steps. Both are true. Let me hold the plan loosely.",
      challenge: "Write a specific plan for your very next step, then say out loud that you're releasing control of exactly how it unfolds.",
      responsePrompt: "What's your specific plan for the next step, held loosely?",
    },
    {
      day: 28,
      title: "Draft four",
      verseRef: "1 Corinthians 15:58",
      verseText: "...be steadfast, immovable, always abounding in the Lord's work, because you know that your labor is not in vain in the Lord.",
      devotion:
        "This verse doesn't promise the labor will be easy, quick, or visibly successful — it promises the labor is not in vain, a narrower and more durable claim. That's the right note to close this plan's revision process on. Four weeks of inventory, gift-naming, outward-facing service, and next-step-taking sit behind this final draft. Reread what you wrote on day 21. Revise it one more time — not toward something more impressive, but toward something steadfast enough to still be true on a hard day, when the labor doesn't feel like it's producing anything visible yet.",
      prayer: "My labor isn't in vain in you, God, even on the days it doesn't look like anything. Let this final version of my purpose statement be steady enough to still be true then.",
      challenge: "Revise your purpose statement one final time — steadfast enough to hold up on a day when nothing visible has come of it yet.",
      responsePrompt: "Write your purpose statement, draft four — the version steady enough for a hard day.",
      isWeekMarker: true,
    },
    {
      day: 29,
      title: "No looking back",
      verseRef: "Luke 9:62",
      verseText: "No one, having put his hand to the plow and looking back, is fit for God's Kingdom.",
      devotion:
        "The image here isn't dramatic — a plow, a field, an ordinary agricultural task — and the warning isn't against having doubts or memories of an old life. It's against looking back while the hand is still on the plow, the divided attention that keeps a furrow from running straight. With one day left in this plan, it's worth naming honestly: what's the version of \"looking back\" most likely to pull at you after today — an old identity, an easier plan, someone else's more impressive-sounding purpose? Name it, and put your hand back on your own plow.",
      prayer: "God, keep my hand on the plow you've actually given me today, not looking back at an easier or more impressive version I could chase instead.",
      challenge: "Name the specific thing most likely to pull your attention backward after this plan ends, and write one sentence committing against it.",
      responsePrompt: "What's most likely to pull you to look back, and what's your one sentence against it?",
    },
    {
      day: 30,
      title: "Press on",
      verseRef: "Philippians 3:13-14",
      verseText: "Brothers, I don't regard myself as yet having taken hold, but one thing I do: forgetting the things which are behind and stretching forward to the things which are before, I press on toward the goal for the prize of the high calling of God in Christ Jesus.",
      devotion:
        "Paul writes this near the end of a long ministry, having already accomplished more than most people ever will, and his self-assessment is still \"not yet having taken hold\" — not failure, just honesty about an ongoing race rather than a finish line already crossed. That's the right note to end thirty days on. The purpose statement you've revised four times isn't a finished, permanent artifact to frame and never touch again. It's where you are now, honestly, stretching forward rather than arrived. Read your four drafts side by side one more time, and press on from wherever draft four actually leaves you.",
      prayer: "I haven't taken hold of this yet, God, any more than Paul had. I'm forgetting what's behind and stretching forward from here. Thank you for thirty days that made the sentence truer. Keep me pressing on after today.",
      challenge: "Read all four drafts of your purpose statement side by side, and write one sentence about what changed between draft one and draft four.",
      responsePrompt: "Looking at all four drafts together — what actually changed, and where does draft four leave you now?",
    },
  ],
};
