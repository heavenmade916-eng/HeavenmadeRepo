// Real content, verified against the user-supplied WEB Bible PDF.
// The most instructional plan in the set — it teaches a method. Arc: Days
// 1-5 adoration (who you're talking to). Days 6-10 confession (honesty
// without self-flagellation). Days 11-15 thanksgiving (specific, not
// general). Days 16-21 supplication, closing with all four held together.
// Response mechanic: a suggested duration growing from short to longer
// across the plan, worded into the response prompts, plus one line on how
// it went.
import type { FaithPlanDef } from "../types";

export const growingInPrayer: FaithPlanDef = {
  id: "growing-prayer",
  title: "Growing in Prayer",
  tagline: "21 days into deeper conversation.",
  duration: 21,
  color: "from-amber-400/30 to-yellow-500/30",
  emoji: "🙏",
  checkInQuestion: "How natural does prayer feel to you right now?",
  artifactName: "Your Prayer Practice",
  artifactDescription: "21 days of adoration, confession, thanksgiving, and supplication — a working method, not just a memory.",
  whatYoullBuild: "A four-part method for prayer — adoration, confession, thanksgiving, supplication — practiced separately until it becomes one whole conversation you can return to for the rest of your life.",
  completionTitle: "You built a method.",
  completionCopy: "Twenty-one days ago prayer might have meant one thing — asking for something. Now it's four things, and you've practiced each one enough to know what it actually feels like.",
  milestoneDays: [7, 14, 21],
  days: [
    {
      day: 1,
      title: "Great and praised",
      verseRef: "1 Chronicles 16:25",
      verseText: "For great is the LORD, and greatly to be praised. He also is to be feared above all gods.",
      devotion:
        "This plan starts with adoration, not requests, on purpose — before you ask God for anything across these three weeks, the first five days are just about who you're actually talking to. That order matters. Prayer that starts with a list of needs treats God primarily as a resource; prayer that starts with adoration remembers, first, who he actually is. \"Great is the LORD\" isn't information you're informing God of — he doesn't need reminding. It's information you need, said out loud, to reorient your own posture before anything else happens. Today, resist the urge to ask for anything. Just say true things about who God is, and let that be the entire practice.",
      prayer: "You are great, LORD, and greatly to be praised. I'm not asking for anything today — just saying that, and letting it be true before I need anything from you.",
      challenge: "Spend two minutes today only naming things that are true about who God is — no requests.",
      responsePrompt: "What true thing about God did you say today, and what did two minutes of only that feel like?",
    },
    {
      day: 2,
      title: "Holy, holy, holy",
      verseRef: "Isaiah 6:3",
      verseText: "Holy, holy, holy, is the LORD of Armies! The whole earth is full of his glory!",
      devotion:
        "Isaiah records this as something he overheard — seraphim calling to one another, not addressing him directly, adoration happening independently of any human need for it. That's a useful corrective for how easily prayer becomes entirely about us: God's holiness doesn't require an audience to be real, and this verse gives you the rare experience of eavesdropping on worship that was happening whether or not Isaiah walked into the room. \"Holy\" repeated three times isn't decorative repetition — it's the strongest way Hebrew had to say something was maximally, completely set apart. Today, try saying this verse slowly, three times, the way the seraphim did, and notice what changes in you by the third repetition.",
      prayer: "Holy, holy, holy are you, LORD. The whole earth is full of your glory, whether or not I show up to notice it today. I'm noticing.",
      challenge: "Say 'holy, holy, holy' slowly three times today, the way the seraphim did, and notice what shifts.",
      responsePrompt: "What shifted in you saying 'holy' three times, if anything?",
    },
    {
      day: 3,
      title: "Kneel before our Maker",
      verseRef: "Psalm 95:6-7",
      verseText: "Oh come, let's worship and bow down. Let's kneel before the LORD, our Maker, for he is our God.",
      devotion:
        "The physical posture named here — kneeling — isn't incidental to this verse's point. Bodies communicate something words alone don't; kneeling before someone says, wordlessly, that they're above you in a way standing doesn't quite say. Modern prayer often happens seated, eyes closed, comfortable — which isn't wrong, but it's worth trying the older, more physical version at least once in this plan. \"Our Maker\" is the specific reason given for the kneeling: not a distant deity to be managed correctly, but the one who made you, specifically, deserving a posture that says so with your body, not just your words.",
      prayer: "I kneel before you today, LORD, my Maker — not because you demand it, but because my body saying it matches what my words are trying to say.",
      challenge: "Physically kneel for at least one minute during today's prayer time, even if that's unfamiliar.",
      responsePrompt: "What was different about praying while kneeling, if you tried it?",
    },
    {
      day: 4,
      title: "In holy array",
      verseRef: "Psalm 96:9",
      verseText: "Worship the LORD in holy array. Tremble before him, all the earth.",
      devotion:
        "\"Tremble\" is a strong, almost uncomfortable word for a culture that often wants worship to feel warm and safe above all else. This verse doesn't cancel warmth, but it insists on something alongside it: appropriate awe, the kind that trembles, not because God is unsafe but because he's genuinely, overwhelmingly bigger than casual familiarity usually accounts for. Four days into an adoration-focused stretch, it's worth checking whether your picture of God has gotten smaller and more manageable than this verse describes — comfortable enough to approach casually, but maybe too comfortable to actually tremble before. What would it look like today to let God be as big as this verse insists he is?",
      prayer: "LORD, I think I've made you smaller and more manageable than you actually are. Today I want to worship you in holy array — big enough to tremble before, not just comfortable enough to chat with.",
      challenge: "Read or say this verse, then sit for thirty seconds letting God be bigger than your usual mental picture of him.",
      responsePrompt: "Has your picture of God gotten too small and manageable lately? What would 'big enough to tremble before' look like?",
    },
    {
      day: 5,
      title: "Magnify together",
      verseRef: "Psalm 34:3-4",
      verseText: "Oh magnify the LORD with me. Let's exalt his name together. I sought the LORD, and he answered me,",
      devotion:
        "This verse assumes company — \"with me,\" \"together\" — even though most of your prayer time on this plan has been solitary. It's worth naming as this first section closes: adoration was never meant to be a purely private transaction. Magnifying God is something meant to be done together, alongside other people doing the same thing, which your solitary practice these five days has only been half of. The second half of the verse turns personal again though: \"I sought the LORD, and he answered me\" — a testimony, not just an instruction. Five days of adoration-focused prayer is itself worth testifying to today, however small the visible results have felt.",
      prayer: "LORD, I've been doing this mostly alone these five days, and I want it to eventually be 'together' too, the way this verse pictures. For today, though — I sought you, and I'm trusting you're answering, even in ways I can't fully see yet.",
      challenge: "Tell one person today that you've been practicing adoration this week, even briefly.",
      responsePrompt: "What would 'magnifying God together' with someone actually look like for you?",
    },
    {
      day: 6,
      title: "I didn't hide it",
      verseRef: "Psalm 32:5",
      verseText: "I acknowledged my sin to you. I didn't hide my iniquity. I said, I will confess my transgressions to the LORD,",
      devotion:
        "This section shifts from adoration to confession, and it's worth being precise about what confession actually is here: acknowledging, not hiding, saying plainly rather than managing the impression. It's not self-flagellation — David doesn't spend this verse cataloguing how terrible he is in exhausting detail. He simply doesn't hide what's true. That distinction matters for today's practice: confession isn't about generating enough shame to prove you're sorry. It's about the much simpler, harder discipline of not hiding what you already know is true about yourself. What have you been managing rather than acknowledging lately?",
      prayer: "God, I acknowledge what I've been hiding instead of naming. I'm not here to punish myself today — just to stop managing the impression and say what's actually true.",
      challenge: "Name one specific thing you've been hiding or minimizing, honestly, without spiraling into self-punishment.",
      responsePrompt: "What have you been hiding or managing instead of simply acknowledging?",
    },
    {
      day: 7,
      title: "Faithful to forgive",
      verseRef: "1 John 1:9",
      verseText: "If we confess our sins, he is faithful and righteous to forgive us the sins and to cleanse us from all unrighteousness.",
      devotion:
        "\"Faithful and righteous\" are surprising words to pair with forgiveness — you might expect \"merciful\" or \"kind,\" but this verse grounds forgiveness in God's consistency and justice, not just his warmth. That matters for a week focused on confession: it means forgiveness isn't contingent on God being in a good mood, or on your confession being eloquent enough to move him. It's built into who he consistently is. A week into this plan, if confession has started to feel like a hollow ritual you're performing without much felt change, this verse offers something steadier than a feeling: a faithful, righteous guarantee, not dependent on how confession happens to land emotionally today.",
      prayer: "You are faithful and righteous, God — not moody, not requiring the perfect words from me. I confess what's true today, trusting your consistency more than my feelings about whether this 'worked.'",
      challenge: "Confess one specific thing today without trying to make it sound more eloquent or complete than it is.",
      responsePrompt: "Did confession feel hollow or real today? Either is honest — which was it?",
      isWeekMarker: true,
    },
    {
      day: 8,
      title: "Mercy first",
      verseRef: "Psalm 51:1-2",
      verseText: "Have mercy on me, God, according to your loving kindness. According to the multitude of your tender mercies, blot out my transgressions. Wash me thoroughly from my iniquity. Cleanse me from my sin.",
      devotion:
        "This psalm was written after David's worst failure — the affair with Bathsheba, the cover-up, the death that followed. And the opening request isn't for a chance to explain himself or minimize what happened. It's simply mercy, appealed to on the basis of who God already is — \"according to your loving kindness\" — not on the basis of David's case for leniency. That's the model worth adopting today: whatever you're confessing doesn't need a persuasive defense attached to it. It just needs honesty and an appeal to a mercy that was already true before you asked for it.",
      prayer: "Have mercy on me, God, according to your loving kindness — not according to how well I can explain or justify what I've done. Wash me thoroughly. That's the whole request today.",
      challenge: "Confess today without adding any justification or explanation — just the mercy request, plain.",
      responsePrompt: "What did it feel like to confess without justifying or explaining?",
    },
    {
      day: 9,
      title: "For your name's sake",
      verseRef: "Psalm 25:11",
      verseText: "For your name's sake, LORD, pardon my iniquity, for it is great.",
      devotion:
        "The reasoning in this verse is unusual: pardon me not because my failure is small and forgivable, but for your name's sake — appealing to God's own reputation and character as the basis, even while admitting \"it is great,\" that the iniquity itself is significant, not a minor thing easily excused. That's worth sitting with if part of what's kept you from confessing something specific is a sense that it's too big to be forgivable. This verse doesn't minimize the size of what's being confessed. It just locates the basis for pardon somewhere other than the size of the failure — in God's name, his character, not in how forgivable your particular case happens to be.",
      prayer: "LORD, for your name's sake, pardon what I've been avoiding — the part that feels too big to bring. I'm not minimizing it. I'm trusting your name is bigger than it is.",
      challenge: "If there's something you've avoided confessing because it feels 'too big,' name it today, even briefly.",
      responsePrompt: "Is there something that's felt too big to confess? What would it look like to bring it anyway?",
    },
    {
      day: 10,
      title: "Forgiveness with you",
      verseRef: "Psalm 130:3-4",
      verseText: "If you, LORD, kept a record of sins, Lord, who could stand? But there is forgiveness with you, therefore you are feared.",
      devotion:
        "The logic here runs opposite to how it might seem it should: forgiveness is what produces reverence, not strict record-keeping. \"If you kept a record of sins, who could stand\" — nobody, is the implied answer, including you, including everyone. That should be oddly freeing rather than discouraging: the confession you've practiced this week was never about becoming exceptional enough to earn a clean record. It was about receiving forgiveness that was already available precisely because God doesn't operate on strict record-keeping in the first place. This closes the confession section of this plan — before moving to thanksgiving tomorrow, let today just rest in that: forgiveness with him, already true, not something you're still working to qualify for.",
      prayer: "There is forgiveness with you, LORD — that's why you're feared, not because you keep score. I'm resting in that as I close this week of confession, not still trying to earn a clean record.",
      challenge: "Look back at this week's confessions. Notice they don't need to add up to a 'clean record' — forgiveness was already there.",
      responsePrompt: "A week of confession behind you — what's different about how you approach it now versus day 6?",
      isWeekMarker: true,
    },
    {
      day: 11,
      title: "Make it known",
      verseRef: "Psalm 105:1",
      verseText: "Oh give thanks to the LORD. Call on his name. Make what he has done known among the peoples.",
      devotion:
        "This section moves from confession to thanksgiving, and this verse pairs thanks with something active — making it known, not just feeling grateful privately. Thanksgiving that stays entirely internal misses part of what this verse describes; there's a telling involved, an outward motion. Today's practice is specific rather than general on purpose, per this plan's whole approach to thanksgiving: not \"thank you for everything,\" but a particular thing God has done that's worth actually telling someone else about. Vague gratitude is easy and often forgotten by evening. Specific gratitude, told to someone, tends to stick.",
      prayer: "Thank you, God, for something specific today — not everything in general, one particular thing. And help me actually tell someone, not just feel it privately.",
      challenge: "Name one specific thing God has done, then tell one other person about it today.",
      responsePrompt: "What specific thing did you thank God for today, and did you tell anyone about it?",
    },
    {
      day: 12,
      title: "A good thing",
      verseRef: "Psalm 92:1",
      verseText: "It is a good thing to give thanks to the LORD, to sing praises to your name, Most High,",
      devotion:
        "\"It is a good thing\" is a strikingly plain way to describe thanksgiving — not transcendent, not mystical, just good, the way rest is good or honest work is good. That plainness is useful on a day when gratitude doesn't come with any particular emotional intensity attached. You don't need a profound spiritual experience for thanksgiving to count. You just need to do the good, ordinary thing of actually giving thanks, the way this verse describes it — a good practice, not necessarily a dramatic one, worth doing regardless of how it feels in the moment.",
      prayer: "It's just a good thing to give thanks today, God — not dramatic, not necessarily intense. I'm doing the good, ordinary thing of thanking you, whatever it feels like.",
      challenge: "Give thanks today even if it doesn't feel emotionally significant — just do the good, ordinary thing.",
      responsePrompt: "Did today's thanksgiving feel significant or just ordinary? Either is fine — which was it?",
    },
    {
      day: 13,
      title: "Into his gates",
      verseRef: "Psalm 100:4",
      verseText: "Enter into his gates with thanksgiving, and into his courts with praise. Give thanks to him, and bless his name.",
      devotion:
        "Gates and courts describe the approach to a temple — thanksgiving here isn't a spontaneous feeling that occasionally shows up, it's the deliberate entrance requirement, the thing you bring with you specifically in order to come near. That reframes thanksgiving as less optional than it might feel: not decoration on top of a relationship with God, but part of how you actually enter it well. Thirteen days into this plan, this is worth carrying forward specifically: thanksgiving isn't just one of four prayer components to check off. It's part of the doorway itself, every time you come to pray.",
      prayer: "I'm entering your gates with thanksgiving today, God — not as an optional extra, but as part of how I actually come near. Give thanks to him, and bless his name — that's my doorway in.",
      challenge: "Before you begin any prayer today, deliberately open with thanksgiving as the entrance, not an afterthought.",
      responsePrompt: "What changed about your prayer time when thanksgiving was the doorway in, not an afterthought?",
    },
    {
      day: 14,
      title: "Endures forever",
      verseRef: "Psalm 118:29",
      verseText: "Oh give thanks to the LORD, for he is good, for his loving kindness endures forever.",
      devotion:
        "\"Endures forever\" is the phrase worth sitting with two weeks into this plan: the loving kindness this verse thanks God for isn't dependent on how this particular week has gone. It endures regardless — through the weeks prayer felt alive and the weeks it felt like discipline without much feeling attached. If the last two weeks have been a mix of both, that's normal, not a sign you're doing this wrong. The loving kindness this verse thanks God for was never contingent on your consistency being perfect. It endures on its own, forever, whether this particular fourteen days felt vivid or dry.",
      prayer: "Your loving kindness endures forever, LORD — not dependent on how consistently vivid these two weeks have felt. Thank you for that steadiness, especially on the days mine wasn't steady.",
      challenge: "Give thanks specifically for God's consistency this week, regardless of how consistent your own practice felt.",
      responsePrompt: "Two weeks in — has this felt more vivid or more like discipline? Either way, what's endured?",
      isWeekMarker: true,
    },
    {
      day: 15,
      title: "Before the army",
      verseRef: "2 Chronicles 20:21",
      verseText: "When he had taken counsel with the people, he appointed those who were to sing to the LORD and give praise in holy array as they go out before the army, and say, \"Give thanks to the LORD, for his loving kindness endures forever.\"",
      devotion:
        "King Jehoshaphat's army was about to face overwhelming enemy forces, and his strategic decision — before any fighting happened — was to put singers of thanksgiving at the front of the army, ahead of the soldiers. That's an unusual military tactic by any standard, and it's recorded because of what happened next in the story: the battle was won without Judah having to fight it at all. Thanksgiving here isn't a response to victory already achieved. It's positioned before the outcome is even known, an act of trust rather than a reaction to results. As this plan closes its thanksgiving section, it's worth asking: what battle are you currently facing where thanksgiving, positioned before the outcome, might actually be the right opening move rather than the closing one?",
      prayer: "God, I want to put thanksgiving at the front of whatever I'm facing right now, the way Jehoshaphat did — not waiting for the outcome to be clear first, but trusting you with it before I know how it resolves.",
      challenge: "Name one unresolved 'battle' in your life, and give thanks about it today before knowing the outcome.",
      responsePrompt: "What unresolved situation could thanksgiving go in front of, before you know how it turns out?",
    },
    {
      day: 16,
      title: "Ask, seek, knock",
      verseRef: "Matthew 7:7",
      verseText: "Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.",
      devotion:
        "This final section turns to supplication — actual requests, the part of prayer most people default to first, saved here for last after adoration, confession, and thanksgiving have shaped how you approach it. Three verbs, each active: ask, seek, knock. None of them passive waiting. Jesus is describing prayer that actually initiates rather than prayer that hopes something arrives unprompted. After fifteen days building the other three parts of this method, today's practice is straightforward: bring an actual request, specifically, the way this verse pictures — not vaguely hoping, but asking, seeking, knocking.",
      prayer: "God, I'm asking today — specifically, not vaguely. I'm seeking, I'm knocking. This is the request part, and I'm bringing it plainly.",
      challenge: "Bring one specific, concrete request to God today — not a vague hope, an actual ask.",
      responsePrompt: "What did you specifically ask, seek, or knock for today?",
    },
    {
      day: 17,
      title: "For all people",
      verseRef: "1 Timothy 2:1",
      verseText: "I exhort therefore, that, first of all, petitions, prayers, intercessions, and givings of thanks, be made for all men,",
      devotion:
        "Notice the scope named here: petitions made for all men, not just for your own needs. Supplication, in this verse, isn't limited to your own list — it explicitly includes intercession, prayer made on behalf of other people. After a day of asking for what you need, today shifts the direction: whose needs could you actually bring before God today, alongside or instead of your own? This doesn't diminish your own requests as less valid. It just widens the practice to include the fuller scope this verse describes — petitions for all, not only for yourself.",
      prayer: "God, today I'm bringing someone else's need before you, not just my own. Widen my prayers the way this verse widens them — for all people, not just for me.",
      challenge: "Pray specifically for one other person's need today, by name, in detail.",
      responsePrompt: "Who did you pray for today besides yourself, and what did you ask on their behalf?",
    },
    {
      day: 18,
      title: "Call to me",
      verseRef: "Jeremiah 33:3",
      verseText: "\"Call to me, and I will answer you, and will show you great and difficult things, which you don't know.\"",
      devotion:
        "This promise was given to Jeremiah while he was imprisoned, in the middle of a siege, circumstances about as difficult as it got. God's response to that situation wasn't a guarantee of immediate rescue — it was an invitation to call, paired with a promise of things shown that Jeremiah didn't already know. That combination is worth carrying into today's supplication: calling to God doesn't always produce the specific outcome you're asking for on the timeline you want. It sometimes produces something you didn't know to ask for instead — great and difficult things, not necessarily comfortable ones. What would it look like today to call, genuinely, while staying open to an answer that isn't simply the one you'd script?",
      prayer: "Call to me, and I will answer you — that's your promise, God, not a guarantee of the specific answer I'd script myself. I'm calling anyway, open to what you actually show me.",
      challenge: "Bring your request today, then explicitly leave room in your prayer for an answer you didn't expect.",
      responsePrompt: "What did you call out for today, and are you open to an answer that isn't what you expected?",
    },
    {
      day: 19,
      title: "Out of his temple",
      verseRef: "Psalm 18:6",
      verseText: "In my distress I called on the LORD, and cried to my God. He heard my voice out of his temple. My cry before him came into his ears.",
      devotion:
        "The specificity here matters: not a vague sense that prayers go somewhere, but a description of an actual hearing — voice heard out of his temple, cry come into his ears. This is embodied, physical language for something that can otherwise feel abstract. If part of what's made supplication hard for you is a nagging uncertainty about whether prayer actually reaches anywhere, this verse offers a concrete picture to hold onto: not just prayers dispatched into the void, but a voice actually heard, a cry that actually arrives. Today, when you bring your request, try picturing it landing somewhere specific and real, the way this verse describes, rather than dispersing into uncertainty.",
      prayer: "You heard my voice out of your temple, LORD — not a vague hope that this reaches somewhere, but an actual hearing. My cry has come into your ears. I'm trusting that specifically today.",
      challenge: "As you pray your request today, picture it landing somewhere specific and real, not dispersing into uncertainty.",
      responsePrompt: "Did picturing your prayer as specifically heard change how you prayed it today?",
    },
    {
      day: 20,
      title: "The LORD accepts",
      verseRef: "Psalm 6:9",
      verseText: "The LORD has heard my supplication. The LORD accepts my prayer.",
      devotion:
        "This verse comes at the end of a psalm that spent its earlier verses in real anguish — weeping, groaning, a soul deeply troubled. And yet it closes here, not necessarily because the circumstances had resolved, but because the writer had confidence the supplication itself had been heard and accepted. That distinction is worth carrying into the last stretch of this plan: acceptance of your prayer isn't the same as guaranteed resolution of your circumstance on your timeline. It's a statement about being heard, which is available to you today regardless of how your specific requests eventually resolve. Twenty days in, that might be the steadiest thing this whole plan has offered: not that every prayer gets the answer you want, but that every prayer actually gets heard.",
      prayer: "You have heard my supplication, LORD. You accept my prayer. Not because everything I've asked for has resolved — because you actually hear, which was always the steadier promise underneath the specific requests.",
      challenge: "Look back at your requests from this whole 'supplication' section. Notice which were heard, regardless of which were answered the way you wanted.",
      responsePrompt: "What's the difference you now feel between a prayer being 'heard' and a prayer being 'answered the way I wanted'?",
    },
    {
      day: 21,
      title: "All prayer",
      verseRef: "Ephesians 6:18",
      verseText: "with all prayer and requests, praying at all times in the Spirit, and being watchful to this end in all perseverance and requests for all the saints",
      devotion:
        "This verse holds together, in one breath, nearly everything this plan practiced separately across twenty-one days: all prayer, all requests, praying at all times, perseverance, requests for others. It doesn't separate adoration from confession from thanksgiving from supplication — by this point in Scripture, they've become one integrated practice, exactly the way this plan hoped they'd become for you. You didn't spend three weeks learning four disconnected techniques. You spent three weeks building the separate muscles of one whole conversation, which from today forward doesn't need to stay divided into sections. It's just prayer now — all of it, together, the way this closing verse holds it.",
      prayer: "With all prayer and requests, I'm praying today — adoration, confession, thanksgiving, supplication, no longer separated into sections but held together, the way this verse holds them. Thank you for twenty-one days that taught me how. Keep me watchful and persevering in this, long after today.",
      challenge: "Pray once today without separating it into sections — let adoration, confession, thanksgiving, and supplication flow together naturally.",
      responsePrompt: "Looking back at all 21 days — what does your prayer practice actually feel like now, compared to day one?",
    },
  ],
};
