// Real content, verified against the user-supplied WEB Bible PDF.
// Arc: Days 1-4 name the fears (a ladder from smallest to largest). Days
// 5-9 what's actually true. Days 10-14 climb — one small act of courage
// daily. Courage here stays ordinary throughout: a hard conversation, a
// phone call, an admission — never framed as dramatic heroics.
import type { FaithPlanDef } from "../types";

export const overcomingFear: FaithPlanDef = {
  id: "overcoming-fear",
  title: "Overcoming Fear Through Faith",
  tagline: "14 days of courageous trust.",
  duration: 14,
  color: "from-sky-500/30 to-indigo-500/30",
  emoji: "🕊️",
  checkInQuestion: "How much is fear actually running your decisions right now?",
  artifactName: "Your Courage Log",
  artifactDescription: "14 logged acts of courage — small, real, and yours.",
  whatYoullBuild: "A list of fears named specifically instead of felt vaguely, and fourteen small, real acts of courage — proof you can act while afraid, not just once it's gone.",
  completionTitle: "You climbed the ladder.",
  completionCopy: "Fear didn't disappear in fourteen days — that was never the promise. What you have instead is fourteen days of proof that you can act while still afraid, which turns out to be the actual definition of courage.",
  milestoneDays: [4, 7, 10],
  days: [
    {
      day: 1,
      title: "Grasshoppers",
      verseRef: "Numbers 13:33",
      verseText: "There we saw the Nephilim, the sons of Anak, who come from the Nephilim. We were in our own sight as grasshoppers, and so we were in their sight.",
      devotion:
        "Twelve spies scouted the promised land, and ten came back with this report — not lying about the size of the people they saw, but describing themselves through that comparison: grasshoppers, small enough to be crushed without notice. The fear here isn't really about the giants. It's about the story the spies told themselves about their own size in comparison. That's usually how fear actually works — less about the accurate size of the threat, more about a shrunk-down story of your own capacity to face it. Today's task is just building your ladder: list your fears, smallest to largest, honestly, the way the spies could have honestly reported the size of the land without also reporting themselves as grasshoppers.",
      prayer: "God, I've been telling myself the grasshopper version of my own size next to what I'm afraid of. Today I'm just naming the fears honestly, without also shrinking myself in the process.",
      challenge: "Write your fear ladder — smallest fear at the bottom, largest at the top. Just list them, no ranking judgment.",
      responsePrompt: "What's on your fear ladder, from smallest to largest?",
    },
    {
      day: 2,
      title: "Fearfulness and trembling",
      verseRef: "Psalm 55:5",
      verseText: "Fearfulness and trembling have come on me. Horror has overwhelmed me.",
      devotion:
        "David doesn't minimize this feeling to make it more presentable in Scripture — fearfulness, trembling, horror, overwhelmed, four different words for the same intensity stacked on top of each other. If your own fear has felt this large, this physical, this all-consuming at times, this verse gives you full permission to name it at that size rather than a more socially acceptable, smaller version. Naming your fear honestly — including how big it actually feels, not just how big it would sound reasonable to admit — is the actual first step this plan is asking for, not a preliminary throat-clearing before the real work starts.",
      prayer: "Fearfulness and trembling have come on me too, God, and I'm not going to describe it smaller than it is. Horror has overwhelmed me at times. I'm bringing you the actual size of it today.",
      challenge: "Pick the fear on your ladder you've been describing smaller than it actually feels, and describe it honestly today.",
      responsePrompt: "Which fear have you been minimizing, and what's its actual, honest size?",
    },
    {
      day: 3,
      title: "Hiding in the wine press",
      verseRef: "Judges 6:11-12",
      verseText: "The LORD's angel came and sat under the oak which was in Ophrah... His son Gideon was beating out wheat in the wine press, to hide it from the Midianites. The LORD's angel appeared to him, and said to him, \"The LORD is with you, you mighty man of valor!\"",
      devotion:
        "Gideon is hiding when this greeting arrives — literally threshing grain in a wine press, an unusual and inefficient place to do it, specifically chosen because it kept him out of sight from the enemy raiding his land. He's afraid, hidden, doing something small and cautious. And this is the exact moment the angel calls him \"mighty man of valor\" — not after he'd done something brave, but while he was still hiding. That sequencing matters for your own fear ladder: valor, in this story, gets spoken over Gideon before it's visible in his behavior. It's possible the same is true for you right now, mid-hiding, before any of the climbing this plan will ask of you later.",
      prayer: "God, I'm still hiding in my version of the wine press today. If you can call Gideon valorous while he was still hiding, I'm willing to believe that's not disqualifying for me either.",
      challenge: "Notice one place you're currently 'hiding in the wine press' — playing small out of fear — and name it without judgment.",
      responsePrompt: "Where are you currently hiding, the way Gideon was hiding in the wine press?",
    },
    {
      day: 4,
      title: "Refuge and strength",
      verseRef: "Psalm 46:1-2",
      verseText: "God is our refuge and strength, a very present help in trouble. Therefore we won't be afraid, though the earth changes,",
      devotion:
        "Four days into naming fears specifically, it's worth pausing on the actual logic of this verse: the \"therefore\" connects the refuge directly to the fearlessness, not the other way around. It doesn't say fear disappears and then God becomes your refuge as a reward. Refuge comes first; the reduced fear is the therefore, the result. You've spent four days building an honest ladder of what scares you — real, named, ungrasshoppered fears. Today isn't about climbing that ladder yet. It's about locating the refuge this verse describes before the climbing starts, so the climbing that follows in the second half of this plan has actual ground to stand on.",
      prayer: "God, you are my refuge and strength, a very present help — not a reward waiting at the end of getting brave first, but the actual ground underneath the bravery. I'm standing on that before I climb anything.",
      challenge: "Look back at your four-day-old fear ladder. Notice which fears already feel slightly less grasshopper-sized just from naming them.",
      responsePrompt: "Four days of naming fears — has anything on your ladder already shifted, even slightly?",
      isWeekMarker: true,
    },
    {
      day: 5,
      title: "No fear in love",
      verseRef: "1 John 4:18",
      verseText: "There is no fear in love; but perfect love casts out fear, because fear has punishment. He who fears is not made perfect in love.",
      devotion:
        "This verse names something specific about fear's engine: it runs on an expectation of punishment, a bracing for consequence. That's worth checking against your own fear ladder today — how many of your listed fears are actually rooted in an expectation of being punished, judged, or found lacking, whether by God, by other people, or by yourself? Perfect love, this verse claims, doesn't operate that way; it doesn't hold punishment in reserve. If part of what's fueling your fear is a sense that failure will be met with punishment rather than love, that's worth naming precisely today, because it's the specific lie this verse is answering.",
      prayer: "God, I think some of my fear is bracing for punishment I'm not sure is actually coming from you. Show me where love, not punishment, is actually waiting on the other side of what I'm afraid of.",
      challenge: "For one fear on your ladder, ask honestly: is this fear bracing for punishment, or something else?",
      responsePrompt: "Which of your fears is rooted in bracing for punishment, and from whom?",
    },
    {
      day: 6,
      title: "What can man do",
      verseRef: "Psalm 118:6",
      verseText: "The LORD is on my side. I will not be afraid. What can man do to me?",
      devotion:
        "This is a genuine question, not just a rhetorical flourish — what can man actually do to you? For many of the fears on a typical ladder, the honest answer is smaller than it feels: embarrassment, rejection, an uncomfortable conversation, someone's disappointment. Real as those costs are, they're rarely as catastrophic as fear makes them feel in the moment. This verse isn't dismissing legitimate danger; it's reorienting the comparison — the LORD is on my side, therefore the actual worst case of \"what can man do\" gets sized correctly instead of catastrophically. Pick one fear from your ladder today and actually answer this verse's question honestly: what's the real worst case, sized accurately?",
      prayer: "The LORD is on my side. I will not be afraid. What can man actually do to me? Help me answer that honestly today instead of catastrophically.",
      challenge: "Pick one fear and write the honest, accurately-sized worst case — not the catastrophized version.",
      responsePrompt: "What's the real, accurately-sized worst case for one of your fears?",
    },
    {
      day: 7,
      title: "Only believe",
      verseRef: "Mark 5:36",
      verseText: "But Jesus, when he heard the message spoken, immediately said to the ruler of the synagogue, \"Don't be afraid, only believe.\"",
      devotion:
        "Jairus had just received the worst possible news — his daughter was dead, too late for Jesus to help, according to the messenger. Jesus' response isn't a denial of how bad the situation looked. It's an instruction that runs alongside the fear rather than requiring the fear to be resolved first: don't be afraid, only believe — two things held together, not the second waiting for the first to fully clear. A week into this plan, if your fears haven't fully resolved yet (they likely haven't), this verse offers a model for moving forward anyway: belief and ongoing fear coexisting, not one required to finish before the other can start.",
      prayer: "Jesus, my fear hasn't fully cleared, and I'm choosing to believe anyway, the way you asked Jairus to. Not fear resolved first, then faith — both, together, the way this verse holds them.",
      challenge: "Name one fear that hasn't resolved, and one act of belief you can take today alongside it, not after it clears.",
      responsePrompt: "What fear is still present, and what's one act of belief you're taking alongside it anyway?",
      isWeekMarker: true,
    },
    {
      day: 8,
      title: "You are mine",
      verseRef: "Isaiah 43:1",
      verseText: "But now the LORD who created you, Jacob, and he who formed you, Israel, says: \"Don't be afraid, for I have redeemed you. I have called you by your name. You are mine.\"",
      devotion:
        "\"I have called you by your name\" is personal in a way generic reassurance isn't — not \"don't be afraid, people in general are loved,\" but a specific name, specific ownership: you are mine. Fear often has an isolating quality, making you feel like the only one facing exactly this, unnamed and unclaimed in the middle of it. This verse counters that directly: named, specifically, claimed, specifically. Whatever's on your ladder today, it's worth hearing this verse as addressed to you by name, not as a general truth floating past you.",
      prayer: "You called me by my name, God. I am yours — not anonymous in the middle of what I'm afraid of, but specifically known and specifically claimed. Don't let me forget that today.",
      challenge: "Say your own name out loud, followed by 'you are mine, says the LORD.' Let it be personal, not generic.",
      responsePrompt: "What's different about hearing this verse addressed to you by name, specifically?",
    },
    {
      day: 9,
      title: "I have put my trust",
      verseRef: "Psalm 56:11",
      verseText: "I have put my trust in God. I will not be afraid. What can man do to me?",
      devotion:
        "This is the same question as day six, revisited from a psalm written while its author was literally captured by enemies — not a hypothetical fear, an active one. The order in this verse is worth noticing precisely: trust is placed first, as a completed action, and the fearlessness follows as a consequence, not the other way around. You don't have to feel fearless first in order to trust. Trust is the thing you actually do; the reduced fear is what tends to follow, sometimes slowly, sometimes not fully until much later. Nine days in, if you still feel afraid despite the naming and reframing you've done, that's not evidence trust has failed. According to this verse's own order, trust can be fully placed while fear is still present.",
      prayer: "I have put my trust in you, God, even though I'm still afraid. According to this verse, that's not a contradiction — trust comes first, and I'm trusting the fear will keep shrinking from here.",
      challenge: "State your trust out loud today, explicitly, even without waiting for the fear to be gone first.",
      responsePrompt: "What does it feel like to state trust before the fear is actually gone?",
    },
    {
      day: 10,
      title: "Though the mountains tremble",
      verseRef: "Psalm 46:3",
      verseText: "though its waters roar and are troubled, though the mountains tremble with their swelling. Selah.",
      devotion:
        "This verse pictures the most stable-seeming things in creation — mountains — actually trembling, and it's not undermined by that instability; it's paired with the refuge language from day four's verse in the same psalm. Stability, in this picture, was never about the mountains staying perfectly still. It was about the refuge underneath remaining constant even while everything visible shakes. Today closes the \"what's true\" section of this plan, and it's worth carrying this picture into the climbing ahead: the acts of courage in the next four days won't require your circumstances to stop trembling first. They just require the refuge underneath to be trusted while the mountains do what mountains apparently sometimes do.",
      prayer: "God, the mountains are trembling in my life right now — real instability, not imagined. I'm trusting the refuge underneath stays constant anyway, the way this verse pictures it.",
      challenge: "Name what's currently trembling in your life, and what refuge you're standing on underneath it.",
      responsePrompt: "What's trembling right now, and what's staying constant underneath it?",
      isWeekMarker: true,
    },
    {
      day: 11,
      title: "Three hundred men",
      verseRef: "Judges 7:7",
      verseText: "The LORD said to Gideon, \"I will save you by the three hundred men who lapped, and deliver the Midianites into your hand. Let all the other people go, each to his own place.\"",
      devotion:
        "This is the same Gideon from day three, no longer hiding in the wine press — an army of thirty-two thousand had already been reduced, deliberately, down to three hundred, a force absurdly small against the enemy they were facing. Gideon's fear presumably hadn't vanished by this point; the earlier chapters show God giving him repeated signs specifically because his fear kept needing reassurance. What had changed was that he acted anyway, with an objectively terrifying number of men, on the strength of a promise rather than a feeling of readiness. Today's climb starts here: pick the smallest, most manageable item from your fear ladder and take one small act of courage toward it — not because the fear is gone, but because, like Gideon, you're acting on a promise instead of waiting for confidence.",
      prayer: "God, like Gideon with three hundred men, I'm acting today with less confidence than I'd like, trusting your promise more than my readiness. Here's my small act of courage today.",
      challenge: "Take one small, concrete act of courage today toward the smallest fear on your ladder.",
      responsePrompt: "What did you do today, and what happened?",
    },
    {
      day: 12,
      title: "Be strong and do it",
      verseRef: "1 Chronicles 28:20",
      verseText: "Be strong and courageous, and do it. Don't be afraid, nor be dismayed, for the LORD God, even my God, is with you.",
      devotion:
        "David says this to Solomon, handing off an enormous task — building the temple — to a successor who hadn't done anything of this scale before. Notice the phrase \"and do it\" tucked into the middle: not just be strong and courageous as an internal state, but let that translate into actual action, the doing itself. Courage that stays entirely internal, felt but never acted on, isn't quite what this verse is describing. Today's climb continues from yesterday: another small act, on the ladder, moving upward one rung, with the doing as the actual point, not just the feeling of readiness beforehand.",
      prayer: "Be strong and courageous, and do it, God says — not just feel strong, but do it. Here's today's act, however small, actually done, not just intended.",
      challenge: "Take the next small act of courage on your ladder — one rung up from yesterday's.",
      responsePrompt: "What did you do today, and what happened?",
    },
    {
      day: 13,
      title: "Unlearned and ignorant, but bold",
      verseRef: "Acts 4:13",
      verseText: "Now when they saw the boldness of Peter and John, and had perceived that they were unlearned and ignorant men, they marveled. They recognized that they had been with Jesus.",
      devotion:
        "Peter and John's boldness here isn't explained by credentials — the religious leaders specifically note they were unlearned and ignorant, unimpressive by the usual standards for someone speaking with authority. What explained the boldness, according to this verse, was simply that they'd been with Jesus. That's a useful thing to hold two-thirds of the way up your own climb: your qualifications for the acts of courage still ahead of you were never really the point. Time spent with Jesus is what this verse credits, not expertise or natural fearlessness. Today's act of courage doesn't require you to feel more qualified than you did on day eleven.",
      prayer: "Jesus, I'm not more qualified today than I was when this plan started. Like Peter and John, whatever boldness shows up today, let it be because I've been with you, not because I've become an expert at not being afraid.",
      challenge: "Take today's act of courage without waiting to feel more qualified or ready than you currently do.",
      responsePrompt: "What did you do today, and what happened?",
    },
    {
      day: 14,
      title: "Strong in the Lord",
      verseRef: "Ephesians 6:10",
      verseText: "Finally, be strong in the Lord and in the strength of his might.",
      devotion:
        "\"Finally\" signals an ending, and it's worth noticing what this verse locates the strength in: not in you, not in fourteen days of accumulated personal bravery, but in the Lord and in the strength of his might. That's the honest summary of what this plan actually built. You didn't become a permanently fearless person over two weeks — nobody does that in fourteen days, and this plan never promised it. What you built instead is a fear ladder named honestly, several days of what's-actually-true reframing, and four logged acts of courage taken while still afraid, on the strength of a source outside yourself. That's the real, sustainable version of courage this whole plan was pointing toward — not fearlessness, but strength borrowed from somewhere sturdier than your own nerve.",
      prayer: "Finally, I'm strong in you, Lord, and in the strength of your might — not my own accumulated bravery, but yours, borrowed and leaned on. Thank you for fourteen days of proof I can act while still afraid. Keep me climbing after today.",
      challenge: "Look back at your full courage log. Notice you acted with fear present every single time — that was always the actual goal.",
      responsePrompt: "Looking back at all fourteen days — what does courage actually mean to you now, compared to day one?",
    },
  ],
};
