// Real content, verified against the user-supplied WEB Bible PDF.
// The most sensitive plan in the library — see docs/FAITH_PLANS_BRIEF.md
// section 8 cautions. Never frames loss as God's plan for the person's good.
// Never implies the ending reveals a character flaw. Never rushes
// forgiveness. Language stays open enough to hold a death, a divorce, or a
// breakup without assuming which. Ships with sensitiveContent: true, which
// shows a crisis-resource card on every day screen (src/components/app/
// CrisisResource.tsx) per section 9's safety guardrail.
// Arc: Days 1-7 grief only, no forgiveness/lessons/silver linings. Days 8-14
// anger and honesty. Days 15-18 release, forgiveness framed as slow and
// optional. Days 19-21 hope held lightly. Response mechanic: three sealed
// unsent letters — day 4 to the person, day 11 to God, day 18 to self a
// year out — all captured and shown together on the artifact screen.
import type { FaithPlanDef } from "../types";

export const healingFromHeartbreak: FaithPlanDef = {
  id: "healing-heartbreak",
  title: "Healing from Heartbreak",
  tagline: "21 gentle days of mending.",
  duration: 21,
  color: "from-pink-500/30 to-rose-500/30",
  emoji: "💛",
  checkInQuestion: "How raw does this loss feel right now, today?",
  artifactName: "Your Three Letters",
  artifactDescription: "Three unsent letters — to the one you lost, to God, and to yourself a year from now — written across these 21 days.",
  whatYoullBuild: "Nothing fixed and nothing rushed. Three honest letters, written when you were ready for each one, and twenty-one days of proof that you didn't have to carry this alone.",
  completionTitle: "You didn't rush it. That was the point.",
  completionCopy: "Twenty-one days doesn't finish grief — nothing does that on a schedule. What it gave you was permission to feel the size of this, and three letters that are yours to keep, reread, or let go of, whenever that time comes.",
  milestoneDays: [7, 14, 21],
  sensitiveContent: true,
  days: [
    {
      day: 1,
      title: "Sitting with it",
      verseRef: "Job 2:13",
      verseText: "So they sat down with him on the ground seven days and seven nights, and no one spoke a word to him, for they saw that his grief was very great.",
      devotion:
        "Job's friends get a bad reputation later in the book, once they start talking. But this verse, before any of them says a word, is worth sitting with on its own — seven days, on the ground, in silence, simply because the grief was too great for anything else to be appropriate yet. Nobody rushed him. Nobody offered an explanation for his loss. They just sat. This plan is going to ask the same of you for its first stretch: no explanations, no silver linings, no lessons to extract yet. Just permission to let this be as big as it actually is. Whatever you lost — however it happened, however long ago — the size of what you're carrying doesn't need to be justified or minimized today. It just needs to be sat with.",
      prayer: "God, I'm not ready to make sense of this yet, and I don't think I'm supposed to be. Sit with me the way Job's friends sat with him — no words required, just presence.",
      challenge: "Don't try to explain or make sense of your loss today. Just name it, and let it be as big as it is.",
      responsePrompt: "What did you lose? Say it plainly, without softening it.",
    },
    {
      day: 2,
      title: "Wasting away",
      verseRef: "Psalm 31:9-10",
      verseText: "Have mercy on me, LORD, for I am in distress. My eye, my soul, and my body waste away with grief.",
      devotion:
        "David names three things wasting away here — eye, soul, and body — as if grief this size doesn't stay contained to the emotional part of a person. It shows up physically: in tired eyes, in a body that doesn't feel like it belongs to you right now, in an exhaustion no amount of sleep touches. If you've been telling yourself you should be handling this better by now, or that the physical toll doesn't make sense this many days or weeks or months in, this verse suggests otherwise. Grief this size is allowed to waste away more than just your mood. It's allowed to be physical, exhausting, and unreasonable by whatever timeline you think you're supposed to be on.",
      prayer: "Have mercy on me, LORD. I'm worn out in ways that don't make sense on paper — my body as much as my heart. I'm not asking you to fix the timeline. Just have mercy on where I actually am.",
      challenge: "Notice one way this loss has shown up physically today — in your sleep, your appetite, your energy — and don't judge it.",
      responsePrompt: "How has this loss been showing up in your body, not just your feelings?",
    },
    {
      day: 3,
      title: "I am hurt",
      verseRef: "Jeremiah 8:21",
      verseText: "For the hurt of the daughter of my people, I am hurt. I mourn. Dismay has taken hold of me.",
      devotion:
        "Three short statements, each one plainer than the last: I am hurt. I mourn. Dismay has taken hold of me. No elaboration, no attempt to explain the hurt away or make it sound more manageable than it is. Jeremiah, writing about a whole nation's devastation, doesn't reach for composed language here — he reaches for the shortest, truest sentences available. That's worth trying today, especially if you've been describing your loss to other people, or even to yourself, in softer terms than it deserves — \"I'm doing okay,\" \"it's getting better,\" when the truer sentence might be closer to Jeremiah's. What are your three short, true sentences today?",
      prayer: "I am hurt, God. I mourn. Dismay has taken hold of me. That's the truest version, and I'm not going to round it down today.",
      challenge: "Write your own three short, true sentences about how you actually are — no softening.",
      responsePrompt: "What are your three shortest, truest sentences about how you actually are today?",
    },
    {
      day: 4,
      title: "Letter one",
      verseRef: "Psalm 69:1-2",
      verseText: "Save me, God, for the waters have come up to my neck! I sink in deep mire, where there is no foothold. I have come into deep waters, where the floods overflow me.",
      devotion:
        "Today's task is different from the first three days: a letter, sealed, unsent, to the person this loss is about. Not sent — nobody but you will read it unless you choose to show someone. This psalm is useful preparation for it, because it models exactly the kind of unfiltered address the letter needs: no foothold, floods overflowing, water at the neck — no attempt to sound composed or fair-minded about the situation. Write to them the way David writes to God here. Say what actually sank you. If it's a death, you can say what you miss and what you're angry you didn't get to say. If it's a divorce or a breakup, you can say what still doesn't make sense, or what you wish had gone differently, or what you're still not okay with. There's no required ending to reach today. Just the letter, as honest as this psalm.",
      prayer: "God, I'm about to write something I'll never send, and I need it to be honest instead of composed. Help me say the true thing instead of the acceptable thing.",
      challenge: "Write your letter to the person — everything you'd say if there were no consequences to saying it.",
      responsePrompt: "Write your letter to them now. Nothing held back.",
    },
    {
      day: 5,
      title: "A time to mourn",
      verseRef: "Ecclesiastes 3:4",
      verseText: "a time to weep, and a time to laugh; a time to mourn, and a time to dance;",
      devotion:
        "This verse is often quoted as comfort that better times are coming — and they may be. But read plainly, it's also a defense of the mourning itself: a time to mourn gets equal billing with a time to dance, not treated as a lesser, regrettable interruption to be rushed through toward the dancing. You're five days into this plan, likely still deep in the mourning half of that pairing, and it's worth saying clearly: you don't owe anyone, including yourself, an early arrival at the dancing part. This is your time to mourn. Ecclesiastes doesn't rush past it to get to the better line. Neither should you.",
      prayer: "God, I'm in the mourning part right now, and I'm not going to apologize for how long it's taking or rush myself toward feeling better. This is its time too.",
      challenge: "If you've been apologizing for how long this is taking — to yourself or anyone else — stop, just for today.",
      responsePrompt: "Where have you been rushing yourself, and what would it look like to stop?",
    },
    {
      day: 6,
      title: "Short",
      verseRef: "Genesis 23:2",
      verseText: "Abraham came to mourn for Sarah, and to weep for her.",
      devotion: "Abraham, one of the most faithful men in Scripture, still had to mourn his wife. Faith didn't skip this step for him. It won't for you either. Let today be short and quiet.",
      prayer: "I'm mourning today, the way Abraham mourned Sarah. That's allowed. That's all I have to say.",
      challenge: "Do one small thing today in honor of what or who you lost — light a candle, look at a photo, say their name.",
      responsePrompt: "What's one way you honored this loss today, even quietly?",
    },
    {
      day: 7,
      title: "Into darkness",
      verseRef: "Psalm 88:18",
      verseText: "You have put lover and friend far from me, and my friends into darkness.",
      devotion:
        "A week into this plan, it's worth naming something this verse names plainly: grief this size can feel isolating, even when people around you mean well. Friends who don't know what to say. A silence where support used to be. Psalm 88 is famous for being the psalm that never resolves — it ends in darkness, not triumph, the only psalm that does. That's included in Scripture on purpose, not as an oversight. Your week might not resolve into triumph either, and that's not a failure of this plan or your faith. If part of this week's weight has been loneliness on top of the loss itself, that's worth naming honestly today, not powering through unnamed.",
      prayer: "God, this has felt lonely on top of everything else — friends who don't know what to say, or aren't around the way I need. I'm naming that honestly today instead of pretending I'm managing fine.",
      challenge: "If loneliness has been part of this week, name one person you could actually let in, even a little.",
      responsePrompt: "A week in — has this felt lonely on top of the loss itself? Say honestly.",
      isWeekMarker: true,
    },
    {
      day: 8,
      title: "How long",
      verseRef: "Psalm 13:1",
      verseText: "How long, LORD? Will you forget me forever? How long will you hide your face from me?",
      devotion:
        "This week shifts from naming grief toward something harder: anger and honesty, including anger at God if that's what's actually there. This verse gives you permission and language for exactly that. \"Will you forget me forever\" is not a gentle, composed question — it's an accusation, spoken directly to God, and it's in the Bible without a disclaimer softening it afterward. If some of what you've been feeling is anger — at the unfairness, at the timing, at God for allowing it, at the person for leaving whether they chose to or not — that anger doesn't need to be filtered out of your prayers to be acceptable. David didn't filter his. This verse is proof the accusation itself can be prayer.",
      prayer: "How long, God? Will you forget me forever? I'm asking that for real today, not rhetorically. I need you to hear the anger in it, not just the question.",
      challenge: "If there's anger underneath the grief, say who or what it's aimed at, honestly, even if that includes God.",
      responsePrompt: "Where is the anger underneath this, and who or what is it aimed at?",
    },
    {
      day: 9,
      title: "Forsaken",
      verseRef: "Psalm 22:1",
      verseText: "My God, my God, why have you forsaken me?",
      devotion:
        "Jesus himself prayed this line, from the cross, in his own moment of total abandonment. That matters for today specifically: the feeling of being forsaken by God isn't evidence of weak faith or distance from him. It's a feeling significant enough that it appears in Jesus' own last words. If you've felt forsaken through this loss — like God was absent exactly when you needed him most present — you're not praying something foreign to Scripture by saying so. You're praying something Jesus himself prayed, in his own worst hour. That doesn't resolve the feeling today. It does mean you're allowed to have it, and to say it exactly this plainly.",
      prayer: "My God, my God, why have you forsaken me? If Jesus could pray this, I can too. I'm not going to pretend I haven't felt this.",
      challenge: "Say this verse out loud, as your own prayer, without adding anything to soften it.",
      responsePrompt: "Have you felt forsaken through this? What would you say to God about that, unsoftened?",
    },
    {
      day: 10,
      title: "I will complain",
      verseRef: "Job 7:11",
      verseText: "Therefore I will not keep silent. I will speak in the anguish of my spirit. I will complain in the bitterness of my soul.",
      devotion:
        "Job announces his complaint here rather than apologizing for it — \"therefore I will not keep silent\" is a decision, stated plainly, to speak the anguish instead of managing it quietly. \"Complain\" is the actual word used, not a euphemism for something more acceptable. If part of what you've been doing since this loss is managing your grief quietly, presenting a composed version to the people around you while something much rawer sits underneath, today's invitation is Job's: stop keeping silent. This doesn't have to be public. It can be here, in this response, in your own set time. But let it be actual complaint, not a managed summary of one.",
      prayer: "I will not keep silent today, God. I will speak the actual anguish instead of the managed version I've been showing everyone else. Here it is, bitterness included.",
      challenge: "Say or write your actual complaint today — not the polite version you've been giving other people.",
      responsePrompt: "What's your actual complaint, unmanaged and unpolished?",
    },
    {
      day: 11,
      title: "Letter two",
      verseRef: "Psalm 88:14",
      verseText: "LORD, why do you reject my soul? Why do you hide your face from me?",
      devotion:
        "Today's letter goes to God — sealed, unsent, as honest as this verse. This psalm doesn't soften its accusation with an immediate reassurance afterward the way many psalms do; it stays in the question, hiding-face and all, without rushing to resolve it. That's the model for your letter today. If you're angry at God about this loss — about allowing it, about timing, about where he seemed to be or not be in the middle of it — say that directly. If your honest feeling is more confusion than anger, or grief that God let this specific thing happen to you specifically, that's equally valid material for this letter. This isn't a letter that has to end in reconciliation today. It just has to be honest, the way this whole psalm is honest.",
      prayer: "God, I'm about to write to you honestly, and I need you to be able to hold it without me managing your reaction the way I've been managing everyone else's. Here it is.",
      challenge: "Write your letter to God — the real questions, the real anger or confusion, unmanaged.",
      responsePrompt: "Write your letter to God now. Say what you actually feel toward him about this.",
    },
    {
      day: 12,
      title: "Walking in darkness",
      verseRef: "Lamentations 3:1-2",
      verseText: "I am the man who has seen affliction by the rod of his wrath. He has led me and caused me to walk in darkness, and not in light.",
      devotion:
        "This entire book was written after a city's destruction, and this line doesn't attribute the darkness to random chance or someone else's fault alone — it says plainly, he has led me. That's a hard sentence to sit with, and it's included here carefully: this isn't a claim that your specific loss was God's deliberate plan for your good, and Scripture itself doesn't require you to believe that about your situation to pray honestly. What this verse does offer is different: permission to name that the darkness feels God-sized, whether or not you can theologically explain why, and to say so without the sentence resolving into something tidier by its end. You're twelve days in. If it still feels like walking in darkness, that's not a failure to find the light fast enough. Lamentations spends most of a whole book there too.",
      prayer: "God, this still feels like walking in darkness twelve days in, and I'm not going to force a resolution onto it today. Lead me through it, however long it takes, without me pretending it's already lighter than it is.",
      challenge: "If you've been forcing yourself to sound more resolved than you are, let today's response be unresolved instead.",
      responsePrompt: "Twelve days in — does this still feel like walking in darkness? Say honestly, no forced resolution.",
    },
    {
      day: 13,
      title: "Don't be silent at my tears",
      verseRef: "Psalm 39:12",
      verseText: "Hear my prayer, LORD, and give ear to my cry. Don't be silent at my tears.",
      devotion:
        "The request here isn't for the tears to stop. It's for God not to be silent while they're happening — a request for presence in the crying, not removal of it. That's worth noticing on day thirteen, likely still well within active grief regardless of how this plan's calendar is counting down. You're not asking God to fix this by today. You're asking him not to go quiet while you're still in it. That's a smaller, more achievable prayer than \"make this stop hurting,\" and it might be the truer one for where you actually are right now.",
      prayer: "Don't be silent at my tears today, God. I'm not asking you to stop them. Just don't go quiet while I'm still in the middle of this.",
      challenge: "Let yourself cry today if it comes, without trying to talk yourself out of it or rush past it.",
      responsePrompt: "Did you let yourself feel this fully today, tears included, without rushing past them?",
    },
    {
      day: 14,
      title: "In the day of my distress",
      verseRef: "Psalm 102:1-2",
      verseText: "Hear my prayer, LORD! Let my cry come to you. Don't hide your face from me in the day of my distress.",
      devotion:
        "Two weeks in, this is a good moment to look back honestly rather than forward hopefully — what these two weeks of naming, complaining, and crying out have actually held. Not whether you're \"better,\" which isn't really the right question yet. Just what's true. This verse asks God not to hide his face during distress, not after it's resolved — a request for company inside the hard stretch, which is exactly the stretch you're still in. The next section of this plan starts moving toward release and, eventually, hope held lightly. Before that shift, it's worth letting today just be an honest look back at two weeks of real grief work, without rushing yourself toward the next part before you're ready.",
      prayer: "LORD, hear my prayer over these two weeks — the anger, the tears, the honest complaint. Don't hide your face from me now, as I start to feel my way toward whatever comes next.",
      challenge: "Write one honest sentence about what these two weeks have actually held — not what you think they should have held.",
      responsePrompt: "Two weeks in — what have these fourteen days actually held, honestly?",
      isWeekMarker: true,
    },
    {
      day: 15,
      title: "Seventy times seven",
      verseRef: "Matthew 18:21-22",
      verseText: "Then Peter came and said to him, \"Lord, how often shall my brother sin against me, and I forgive him? Until seven times?\" Jesus said to him, \"I don't tell you until seven times, but, until seventy times seven.\"",
      devotion:
        "Notice what Jesus doesn't say here: he doesn't say forgive once and be done, and he doesn't set a tidy number Peter can check off and move past. Seventy times seven is a way of saying forgiveness isn't a single decisive act you complete on schedule — it's something you may have to keep choosing, repeatedly, especially for something as significant as what you've lost. If part of you has been waiting to feel forgiveness arrive once and permanently before you're allowed to consider yourself healing, this verse suggests otherwise. It might come in pieces, revisited many times, not finished in a day. Today isn't asking you to forgive completely. It's just opening the door to the idea that forgiveness, whenever it comes, won't need to be perfect or final to be real.",
      prayer: "God, I'm not there yet, and this verse tells me I don't have to be, all at once. If forgiveness comes, let it come in the seventy-times-seven way — repeated, not forced, not required to be finished today.",
      challenge: "Notice today whether you feel pressure to forgive completely and quickly. Name that pressure without obeying it yet.",
      responsePrompt: "Do you feel pressure to forgive faster than you actually are? Name it honestly.",
    },
    {
      day: 16,
      title: "If you have anything",
      verseRef: "Mark 11:25",
      verseText: "Whenever you stand praying, forgive, if you have anything against anyone; so that your Father, who is in heaven, may also forgive you your trespasses.",
      devotion:
        "This verse connects forgiving and being forgiven, which can land uncomfortably if you're not ready to forgive yet — as if your own standing with God depends on finishing something you're not finished with. It's worth reading the phrase \"if you have anything against anyone\" carefully though: it's naming a real condition, not commanding an instant feeling. Prayer is the place this verse locates the process — whenever you stand praying — not a one-time transaction completed before you're allowed back into relationship with God. If you brought anger or unforgiveness into your prayer time today, that's not a disqualifying failure. According to this verse, prayer is precisely where that gets worked on, slowly, not the place it has to already be resolved to enter.",
      prayer: "Lord, I'm bringing what I actually have against them into this prayer, unresolved. Work on it here, slowly, the way this verse suggests — not because I've already forgiven, but because this is where that work happens.",
      challenge: "Bring whatever unforgiveness is still present into your prayer time today, without forcing it to resolve.",
      responsePrompt: "What's still unforgiven, and what would it look like to bring that honestly into prayer instead of hiding it?",
    },
    {
      day: 17,
      title: "Vengeance isn't yours to carry",
      verseRef: "Romans 12:19",
      verseText: "Don't seek revenge yourselves, beloved, but give place to God's wrath. For it is written, \"Vengeance belongs to me; I will repay, says the Lord.\"",
      devotion:
        "This verse doesn't ask you to feel like the wrong was fine, or to release the sense that something wrong actually happened. It relocates a specific burden — the burden of personally settling the score, of making sure justice lands — off of you and onto God. That's different from forgiveness in the way this plan has been discussing it; it's more specific, and maybe more immediately available. You may not be ready to say the relationship or the loss is forgiven. You might be more ready today to say: I don't have to be the one who makes this right. That's not yours to carry, and this verse gives you permission to actually put it down, even if full forgiveness is still further off.",
      prayer: "God, I don't have to be the one who makes this right. I'm giving you the part that was never mine to carry — the settling of the score — even if I'm not ready to call the rest forgiven yet.",
      challenge: "Name one specific way you've been trying to personally settle the score, and consciously hand just that part over today.",
      responsePrompt: "What have you been trying to personally settle that was never actually yours to carry?",
    },
    {
      day: 18,
      title: "Letter three",
      verseRef: "Isaiah 61:3",
      verseText: "to provide for those who mourn in Zion, to give to them a garland for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness,",
      devotion:
        "Today's third and final letter goes to yourself, a year from now — someone who has had a year further from this specific pain than you have today, whoever that version of you turns out to be. This verse offers a picture worth writing toward, though not as a guarantee of exactly this timeline: garland instead of ashes, joy instead of mourning, praise instead of heaviness. You don't have to promise your future self that you'll feel entirely different, and you shouldn't pretend a year automatically fixes what a few weeks or months haven't. But you can write to them honestly — what you hope has softened, what you're still not sure will ever fully heal, what you want them to remember about right now if they've started to forget how hard this actually was.",
      prayer: "God, I don't know exactly what next year holds. I'm writing to whoever I am by then with honesty about where I am today — not a promise of exactly how much will have changed, just the truth of right now, for them to read back.",
      challenge: "Write your letter to yourself, one year from now. Be honest about both what you hope will be different and what you're not sure will be.",
      responsePrompt: "Write your letter to yourself, a year from now. What do you want them to know about today?",
    },
    {
      day: 19,
      title: "Weep with those who weep",
      verseRef: "Romans 12:15",
      verseText: "Rejoice with those who rejoice. Weep with those who weep.",
      devotion:
        "This instruction runs both directions, and it's worth noticing the second half specifically as this plan nears its end: weep with those who weep. Not fix, not rush toward the rejoicing half prematurely — weep alongside. That's both an instruction for how others should be with you, if you have people who can actually do that well, and a reminder for what you might now be more equipped to offer someone else eventually, having been through this. Nineteen days in, you don't have to be fully in the rejoicing half yet to be doing this right. Weeping, and being wept with, is still a legitimate, complete half of this verse, not just a waystation to somewhere better.",
      prayer: "God, thank you for whoever has actually wept with me through this, if anyone has. And thank you that weeping is still a real, whole thing to be doing, not just a stop on the way to somewhere better.",
      challenge: "If someone has genuinely wept with you through this, thank them today. If no one has, name what that's been like.",
      responsePrompt: "Has anyone actually wept with you through this? What has that been like, either way?",
    },
    {
      day: 20,
      title: "Not ignorant",
      verseRef: "1 Thessalonians 4:13",
      verseText: "But we don't want you to be ignorant, brothers, concerning those who have fallen asleep, so that you don't grieve like the rest, who have no hope.",
      devotion:
        "This verse is often misread as an instruction not to grieve — but read carefully, it says the opposite: it assumes grief, and distinguishes only between grieving with hope and grieving without it, never between grieving and not grieving at all. Twenty days into this plan, this is worth being exact about: nothing here has been asking you to stop grieving, and this verse doesn't either. It's naming a different kind of grief — one that holds hope alongside the loss, not one that pretends the loss doesn't require grieving. Whatever hope means for your specific situation, it was never meant to replace the grief. Just to sit inside it differently than despair would.",
      prayer: "God, I don't want to grieve like I have no hope, but I also don't want to pretend I'm not grieving. Let both be true today — real grief, and hope sitting inside it rather than replacing it.",
      challenge: "Name one thing that feels like hope today, without letting it erase or minimize the grief that's still there too.",
      responsePrompt: "What does hope feel like today, sitting alongside the grief rather than replacing it?",
    },
    {
      day: 21,
      title: "Every tear",
      verseRef: "Revelation 21:4",
      verseText: "He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more. The first things have passed away.",
      devotion:
        "This promise is real, and it's also deliberately future — not a claim that the mourning and crying and pain end today, on day twenty-one, because you finished a plan. That would be a smaller, false version of what this verse is actually offering. What it gives you instead is something to hold at a distance rather than grab immediately: a picture of an ending where grief itself doesn't get the last word, even if today isn't that day yet. You have three letters now — to the one you lost, to God, to yourself a year from now — and twenty-one days of proof you didn't carry this without support. That's not nothing, even though it isn't Revelation 21 yet either. Hold both today: the hope of every tear eventually wiped away, and the honest truth that some are still falling now, and that's still allowed.",
      prayer: "God, I'm not fully healed today, and this verse isn't asking me to pretend I am. I'm holding the hope of every tear wiped away someday, alongside the honest truth that some are still falling right now. Thank you for these twenty-one days. Whatever comes next, I didn't do them alone.",
      challenge: "Read back through your three letters today. Don't edit them — just read what you wrote, and let it stand.",
      responsePrompt: "Looking back at all three letters — what do you notice now that you didn't when you wrote them?",
    },
  ],
};
