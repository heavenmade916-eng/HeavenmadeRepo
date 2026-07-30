// Expanded mood responses (variants for premium reloads) and full faith plan content.

export type MoodResponse = {
  verse: string;
  reference: string;
  prayer: string;
  encouragement: string;
  reflection: string;
};

// Each mood carries 11 entries: the first free view plus 10 premium
// reloads, so "Generate another" always surfaces a genuinely new verse
// instead of running out and repeating. All verse text is WEB (World
// English Bible, public domain) — see public/bible/*.json.
export const moodVariants: Record<string, MoodResponse[]> = {
  anxiety: [
    {
      verse: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.",
      reference: "Philippians 4:6",
      prayer: "Father, I hand You every racing thought. Replace this anxious storm with Your unshakable peace. I trust You here.",
      encouragement: "Your worry is not your identity. You are held — even now, especially now.",
      reflection: "Name one fear. Hand it over. Notice your shoulders drop.",
    },
    {
      verse: "Casting all your worries on him, because he cares for you.",
      reference: "1 Peter 5:7",
      prayer: "Lord, I lay each fear at Your feet — the small ones, the loud ones, the ones I can't name. Carry them. Carry me.",
      encouragement: "God isn't asking you to be okay. He's asking you to be His.",
      reflection: "What anxious story have you been replaying? Rewrite one line with God in it.",
    },
    {
      verse: "In the multitude of my thoughts within me, your comforts delight my soul.",
      reference: "Psalm 94:19",
      prayer: "Holy Spirit, console the corners of me that tremble. Pour gentleness into the rooms fear has been renting.",
      encouragement: "Even the storm obeys His whisper. So can the one inside you.",
      reflection: "Breathe in: 'You are here.' Breathe out: 'I am safe.' Four times. Slowly.",
    },
    {
      verse: "Peace I leave with you. My peace I give to you. Don't let your heart be troubled, neither let it be fearful.",
      reference: "John 14:27",
      prayer: "Jesus, Your peace is not absence of trouble — it is presence of You. Be present with me now. Settle me.",
      encouragement: "Peace isn't earned. It's received. Open your hands.",
      reflection: "What would change if you believed God was already handling tomorrow?",
    },
    {
      verse: "The LORD is near to those who have a broken heart, and saves those who have a crushed spirit.",
      reference: "Psalm 34:18",
      prayer: "Lord, draw nearer than my anxious thoughts. Where I am crushed, be the breath that lifts me.",
      encouragement: "Nearness is the cure. He is already close.",
      reflection: "Where do you feel God most absent right now? Invite Him there by name.",
    },
    {
      verse: "Therefore don't be anxious for tomorrow, for tomorrow will be anxious for itself. Each day's own evil is sufficient.",
      reference: "Matthew 6:34",
      prayer: "Lord, today has enough in it already. I release tomorrow back into Your hands.",
      encouragement: "You were only ever asked to carry today.",
      reflection: "What piece of tomorrow are you carrying that isn't due yet?",
    },
    {
      verse: "Don't you be afraid, for I am with you. Don't be dismayed, for I am your God. I will strengthen you. Yes, I will help you.",
      reference: "Isaiah 41:10",
      prayer: "God, You are with me before I even ask. Strengthen the parts of me that are shaking.",
      encouragement: "His help isn't a maybe. It's a promise already in motion.",
      reflection: "What would it look like to act today as if that help had already arrived?",
    },
    {
      verse: "Cast your burden on the LORD and he will sustain you. He will never allow the righteous to be moved.",
      reference: "Psalm 55:22",
      prayer: "Lord, this weight isn't mine to carry alone. I'm setting it down at Your feet.",
      encouragement: "What you release, He sustains.",
      reflection: "Name the one burden you're still gripping instead of casting.",
    },
    {
      verse: "God is our refuge and strength, a very present help in trouble.",
      reference: "Psalm 46:1",
      prayer: "Father, be my shelter right now, not someday. I need You present, not distant.",
      encouragement: "Refuge isn't far off. It's as near as this moment.",
      reflection: "Where do you need Him to be 'very present' today, specifically?",
    },
    {
      verse: "Anxiety in a man's heart weighs it down, but a kind word makes it glad.",
      reference: "Proverbs 12:25",
      prayer: "Lord, lighten what's heavy in me. Send a kind word today, and let me notice it.",
      encouragement: "One gentle word can outweigh a whole day of dread.",
      reflection: "What kind word could you say to someone else carrying the same weight?",
    },
    {
      verse: "He will not be afraid of evil news. His heart is steadfast, trusting in the LORD.",
      reference: "Psalm 112:7",
      prayer: "God, steady my heart before the news even arrives. Let my trust be settled in advance.",
      encouragement: "A steadfast heart isn't one that hears no bad news — it's one that isn't shaken by it.",
      reflection: "What news are you dreading? Picture facing it with a steadfast heart.",
    },
  ],
  stress: [
    {
      verse: "Come to me, all you who labor and are heavily burdened, and I will give you rest.",
      reference: "Matthew 11:28",
      prayer: "Jesus, my shoulders ache from carrying what was never mine. I lay it down. Carry me through this day.",
      encouragement: "Rest is not weakness. It's how grace works in you.",
      reflection: "What are you carrying that He never asked you to carry?",
    },
    {
      verse: "He gives power to the weak. He increases the strength of him who has no might.",
      reference: "Isaiah 40:29",
      prayer: "Father, I have nothing left and that is honest. Be my strength when mine has run out.",
      encouragement: "Empty hands are the easiest for Him to fill.",
      reflection: "Where has self-sufficiency become exhausting? Trade it for trust.",
    },
    {
      verse: "Be still, and know that I am God.",
      reference: "Psalm 46:10",
      prayer: "Lord, quiet the noise — outside and within. Teach me the holy art of stillness today.",
      encouragement: "Stillness is not laziness. It's the soil where God speaks.",
      reflection: "Sit silent for one minute. Just one. Let that be enough today.",
    },
    {
      verse: "Oh that I had wings like a dove! Then I would fly away, and be at rest.",
      reference: "Psalm 55:6",
      prayer: "God, I understand this ache to just disappear for a while. Meet me honestly here, not with a lecture.",
      encouragement: "Wanting to escape doesn't disqualify you. Even David felt it.",
      reflection: "What would 'rest' actually look like for you this week, concretely?",
    },
    {
      verse: "My presence will go with you, and I will give you rest.",
      reference: "Exodus 33:14",
      prayer: "Lord, don't just send help — come Yourself. Your presence is the rest I actually need.",
      encouragement: "The rest you're after was never a place. It's a Person.",
      reflection: "Where are you looking for rest that isn't actually Him?",
    },
    {
      verse: "He makes me lie down in green pastures. He leads me beside still waters. He restores my soul.",
      reference: "Psalm 23:2-3",
      prayer: "Shepherd me, Lord. I don't have it in me to lie down on my own today. Lead me there.",
      encouragement: "Restoration isn't something you produce. It's something He leads you into.",
      reflection: "What's one still water you could actually walk toward today?",
    },
    {
      verse: "Which of you, by being anxious, can add one moment to his lifespan?",
      reference: "Matthew 6:27",
      prayer: "God, show me plainly what my worry is actually accomplishing. Free me from the pretense that it helps.",
      encouragement: "Worry has never once added a single hour. Let that be permission to stop.",
      reflection: "What is your stress actually achieving right now, honestly?",
    },
    {
      verse: "In peace I will both lay myself down and sleep, for you, LORD, alone, make me live in safety.",
      reference: "Psalm 4:8",
      prayer: "Lord, let me actually sleep tonight. My safety was never in my own vigilance — it's in You.",
      encouragement: "You can stop keeping watch. He never stopped.",
      reflection: "What are you still 'keeping watch' over that He's already holding?",
    },
    {
      verse: "We are pressed on every side, yet not crushed; perplexed, yet not to despair; pursued, yet not forsaken; struck down, yet not destroyed.",
      reference: "2 Corinthians 4:8-9",
      prayer: "God, I am pressed on every side today. Be the reason it doesn't crush me.",
      encouragement: "Pressed isn't the same as crushed. You're still standing.",
      reflection: "Where do you feel pressed right now — and where's the evidence you're not actually crushed?",
    },
    {
      verse: "From the end of the earth, I will call to you when my heart is overwhelmed. Lead me to the rock that is higher than I.",
      reference: "Psalm 61:2",
      prayer: "Lord, my heart is overwhelmed today, plainly. Lead me somewhere higher than where I am.",
      encouragement: "Overwhelmed is a place to call out from, not a place to hide.",
      reflection: "What would it look like to call out instead of white-knuckling through today?",
    },
    {
      verse: "You will keep whoever's mind is steadfast in perfect peace, because he trusts in you.",
      reference: "Isaiah 26:3",
      prayer: "Father, steady my mind. Let trust be the thing that settles it, not my own effort.",
      encouragement: "Perfect peace isn't the absence of pressure. It's a mind fixed on Him inside it.",
      reflection: "What is your mind fixed on right now, honestly — and what would it mean to fix it on Him instead?",
    },
  ],
  fear: [
    {
      verse: "For God didn't give us a spirit of fear, but of power, love, and self-control.",
      reference: "2 Timothy 1:7",
      prayer: "Lord, drive out every shadow with Your perfect love. Where I tremble, make me brave.",
      encouragement: "Fear is loud, but faith is louder. Take one small step.",
      reflection: "What is fear telling you that is not true?",
    },
    {
      verse: "When I am afraid, I will put my trust in you.",
      reference: "Psalm 56:3",
      prayer: "Father, I will not pretend I'm not afraid. I will simply trust You inside the fear.",
      encouragement: "Bravery is not the absence of fear. It is faith with company.",
      reflection: "Name the fear out loud. Speak God's name louder.",
    },
    {
      verse: "The LORD is my light and my salvation. Whom shall I fear?",
      reference: "Psalm 27:1",
      prayer: "Lord, become the light I walk by. Make every dark room familiar to You.",
      encouragement: "You are not walking alone into anything.",
      reflection: "What would you do today if fear had no vote?",
    },
    {
      verse: "Be strong and courageous. Don't be afraid. Don't be dismayed, for the LORD your God is with you wherever you go.",
      reference: "Joshua 1:9",
      prayer: "God, strengthen me for what's ahead today. Let Your presence be louder than my dismay.",
      encouragement: "Courage was never about feeling ready. It's about who's with you.",
      reflection: "Where specifically do you need to hear 'wherever you go' today?",
    },
    {
      verse: "The LORD is on my side. I will not be afraid. What can man do to me?",
      reference: "Psalm 118:6",
      prayer: "Lord, remind me whose side You're on. Let that settle what people can actually do to me.",
      encouragement: "The worst anyone can do shrinks next to who's standing with you.",
      reflection: "What's the honest, accurately-sized worst case of what you're afraid of?",
    },
    {
      verse: "There is no fear in love; but perfect love casts out fear.",
      reference: "1 John 4:18",
      prayer: "God, let Your love reach the exact spot where fear has been living. Cast it out gently but completely.",
      encouragement: "Love doesn't just cover fear. It removes it.",
      reflection: "What fear might actually be about not feeling loved enough?",
    },
    {
      verse: "Be strong and courageous. Don't be afraid or scared of them; for the LORD your God himself is who goes with you.",
      reference: "Deuteronomy 31:6",
      prayer: "Lord, go before me into what scares me today. I don't have to face it alone.",
      encouragement: "He doesn't send you in. He goes with you.",
      reflection: "What are you facing today that you've been treating as a solo trip?",
    },
    {
      verse: "I sought the LORD, and he answered me, and delivered me from all my fears.",
      reference: "Psalm 34:4",
      prayer: "God, I'm seeking You right now, plainly, with this fear in hand. Answer me.",
      encouragement: "Seeking always comes before the delivering. Start there.",
      reflection: "Have you actually brought this fear to God directly, or just carried it alone?",
    },
    {
      verse: "Don't be afraid, for I have redeemed you. I have called you by your name. You are mine.",
      reference: "Isaiah 43:1",
      prayer: "Lord, You know my name. I belong to You before I belong to this fear. Remind me of that today.",
      encouragement: "Fear treats you like a number. He calls you by name.",
      reflection: "What's different about hearing this fear addressed to you, by name, specifically?",
    },
    {
      verse: "You shall not be afraid of the terror by night, nor of the arrow that flies by day.",
      reference: "Psalm 91:5",
      prayer: "Father, cover the specific hours I'm most afraid of — the night, the waiting, the unknown.",
      encouragement: "Whatever time of day your fear visits, He's already there.",
      reflection: "Is your fear mostly a night fear or a daytime fear? Name it specifically.",
    },
    {
      verse: "God is our refuge and strength, a very present help in trouble.",
      reference: "Psalm 46:1",
      prayer: "Lord, be my refuge right now, not eventually. I need shelter in this exact moment.",
      encouragement: "Help doesn't get scheduled. It's already present.",
      reflection: "What would it look like to run to Him first, before anything else, today?",
    },
  ],
  loneliness: [
    {
      verse: "I am with you always, even to the end of the age.",
      reference: "Matthew 28:20",
      prayer: "God, the silence feels heavy tonight. Remind me I am never alone — You are nearer than my breath.",
      encouragement: "You are seen. You are known. You are loved beyond measure.",
      reflection: "Name the room you feel most alone in. Invite Jesus in by name.",
    },
    {
      verse: "The LORD himself is who goes before you. He will be with you. He will not fail you nor forsake you.",
      reference: "Deuteronomy 31:8",
      prayer: "Father, You go before. You walk beside. You stay behind. I am surrounded in every direction.",
      encouragement: "Loneliness lies. You are circled by love you cannot yet see.",
      reflection: "What truth do you most need to hear that no human has said today?",
    },
    {
      verse: "God sets the lonely in families.",
      reference: "Psalm 68:6",
      prayer: "Lord, You see this specific loneliness. Bring people into the empty places, in Your timing.",
      encouragement: "He doesn't just comfort the lonely. He relocates them.",
      reflection: "Is there one person you could reach toward today instead of waiting to be reached?",
    },
    {
      verse: "I will in no way leave you, neither will I in any way forsake you.",
      reference: "Hebrews 13:5",
      prayer: "God, the doubled promise here is for a reason — I need to hear it twice today. Stay.",
      encouragement: "He didn't just say it once. He said it in a way that leaves no room for doubt.",
      reflection: "Which half of that promise do you need to hear louder today?",
    },
    {
      verse: "Turn to me, and have mercy on me, for I am desolate and afflicted.",
      reference: "Psalm 25:16",
      prayer: "Lord, I'm not going to dress this up. I'm desolate right now. Turn toward me.",
      encouragement: "You're allowed to name it exactly this plainly. He isn't put off by it.",
      reflection: "What would it cost you to say this exact sentence out loud to God today?",
    },
    {
      verse: "I will not leave you orphans. I will come to you.",
      reference: "John 14:18",
      prayer: "Jesus, come to me specifically today. I don't want a general truth — I want Your presence.",
      encouragement: "He didn't promise a feeling. He promised to come.",
      reflection: "What would it look like to expect Him today, not just believe in Him?",
    },
    {
      verse: "When my father and my mother forsake me, then the LORD will take me up.",
      reference: "Psalm 27:10",
      prayer: "God, even where people I counted on have let go, You haven't. Take me up.",
      encouragement: "Human love can run out. His doesn't.",
      reflection: "Who has let go that you're still waiting on? Let God take up that place instead.",
    },
    {
      verse: "The LORD, your God, is among you, a mighty one who will save. He will rejoice over you with singing.",
      reference: "Zephaniah 3:17",
      prayer: "Lord, it's hard to imagine You singing over me right now, but I want to believe it. Let me feel it, even briefly.",
      encouragement: "You are not just tolerated. You are sung over.",
      reflection: "What would change if you actually believed God delights in you today?",
    },
    {
      verse: "If I take the wings of the dawn, and settle in the uttermost parts of the sea, even there your hand will lead me.",
      reference: "Psalm 139:9-10",
      prayer: "God, there's no distance I can put between us that actually separates me from You. Remind me of that.",
      encouragement: "Even your furthest place isn't out of reach.",
      reflection: "Where do you feel furthest from everyone right now — and is it really far from Him?",
    },
    {
      verse: "Don't you be afraid, for I am with you.",
      reference: "Isaiah 41:10",
      prayer: "Lord, be with me specifically in this empty stretch of time. Let me sense it, not just believe it.",
      encouragement: "'With you' isn't a phrase. It's a location — and you're in it.",
      reflection: "What would 'not alone' actually feel like today, concretely?",
    },
    {
      verse: "God is our refuge and strength, a very present help in trouble.",
      reference: "Psalm 46:1",
      prayer: "Father, be the refuge I come to instead of the isolation I default to. Meet me here.",
      encouragement: "Refuge means you don't have to face this by yourself.",
      reflection: "What's your usual response to loneliness — and what would running to Him instead look like?",
    },
  ],
  motivation: [
    {
      verse: "I can do all things through Christ, who strengthens me.",
      reference: "Philippians 4:13",
      prayer: "Lord, ignite Your fire in me. Fill these tired bones with holy purpose.",
      encouragement: "Today is a page God is writing with you. Show up.",
      reflection: "What is the smallest next obedience you can do today?",
    },
    {
      verse: "Let's not be weary in doing good, for we will reap in due season if we don't give up.",
      reference: "Galatians 6:9",
      prayer: "Father, when results delay, steady my hope. Keep me planting faithfully.",
      encouragement: "The seed you plant today is harvest you won't see for seasons.",
      reflection: "Where have you been close to quitting? Stay one more day.",
    },
    {
      verse: "Commit your deeds to the LORD, and your plans shall succeed.",
      reference: "Proverbs 16:3",
      prayer: "Lord, I'm handing You today's plans before I start, not after they stall. Establish them.",
      encouragement: "Committed plans are steadier than willpower alone.",
      reflection: "What's one plan today you haven't actually committed to Him yet?",
    },
    {
      verse: "Whatever your hand finds to do, do it with your might.",
      reference: "Ecclesiastes 9:10",
      prayer: "God, give me full effort for whatever's actually in front of me today, however small it looks.",
      encouragement: "Full effort on an ordinary task still counts as faithfulness.",
      reflection: "What ordinary task have you been giving a diminished effort to?",
    },
    {
      verse: "Those who wait for the LORD will renew their strength. They will mount up with wings like eagles.",
      reference: "Isaiah 40:31",
      prayer: "Lord, renew what's run dry in me. I want strength that comes from waiting on You, not forcing my way through.",
      encouragement: "Renewed strength starts with waiting, not hustling.",
      reflection: "Where have you been forcing something that actually needs waiting?",
    },
    {
      verse: "The joy of the LORD is your strength.",
      reference: "Nehemiah 8:10",
      prayer: "Father, let Your joy be the actual fuel today, not gritted determination.",
      encouragement: "Joy isn't a reward for finishing. It's the strength to start.",
      reflection: "What would today look like fueled by joy instead of pressure?",
    },
    {
      verse: "Let's run with perseverance the race that is set before us.",
      reference: "Hebrews 12:1",
      prayer: "Lord, help me lay aside what's weighing me down today and just keep moving forward.",
      encouragement: "You don't need to sprint. You need to keep going.",
      reflection: "What weight could you lay aside today to make the next step lighter?",
    },
    {
      verse: "Be steadfast, immovable, always abounding in the Lord's work, because you know that your labor is not in vain in the Lord.",
      reference: "1 Corinthians 15:58",
      prayer: "God, let today's work matter, even the part no one will see or thank me for.",
      encouragement: "Nothing done for Him is ever actually wasted.",
      reflection: "What today feels like wasted effort that might not be, in His accounting?",
    },
    {
      verse: "He who began a good work in you will complete it.",
      reference: "Philippians 1:6",
      prayer: "Father, I don't have to finish this alone. You started it, and You'll complete it.",
      encouragement: "You are not the one holding this together. He is.",
      reflection: "What unfinished thing are you carrying like it depends entirely on you?",
    },
    {
      verse: "I know the thoughts that I think toward you, thoughts of peace, and not of evil, to give you hope and a future.",
      reference: "Jeremiah 29:11",
      prayer: "Lord, let today be shaped by the hope You actually intend for me, not the discouragement I'm tempted toward.",
      encouragement: "His plans for you were never the discouraging version.",
      reflection: "What discouraging story about your future have you been believing instead of His?",
    },
    {
      verse: "Not lagging in diligence; fervent in spirit; serving the Lord.",
      reference: "Romans 12:11",
      prayer: "God, keep my spirit fervent today, not just my schedule busy.",
      encouragement: "Diligence with a cold heart burns out. Diligence with a fervent one lasts.",
      reflection: "Is today's effort coming from duty or from an actual fervent spirit? Be honest.",
    },
  ],
  guidance: [
    {
      verse: "Trust in the LORD with all your heart, and don't lean on your own understanding.",
      reference: "Proverbs 3:5-6",
      prayer: "Father, light the path I cannot see. Quiet every other voice but Yours.",
      encouragement: "You don't need the whole map. Just the next step.",
      reflection: "What decision are you trying to make in your own strength?",
    },
    {
      verse: "Your word is a lamp to my feet, and a light for my path.",
      reference: "Psalm 119:105",
      prayer: "Lord, illuminate the next step — even if just the next inch. I will walk it.",
      encouragement: "He doesn't always show the whole road. He shows the next yes.",
      reflection: "Open Scripture today. Let it be the answer before the answer arrives.",
    },
    {
      verse: "If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach.",
      reference: "James 1:5",
      prayer: "God, I actually lack wisdom for this right now. I'm asking plainly, expecting You to give it.",
      encouragement: "He doesn't ration wisdom. He gives it generously.",
      reflection: "Have you actually asked God for wisdom on this, or just worried about it?",
    },
    {
      verse: "I will instruct you and teach you in the way which you shall go. I will counsel you with my eye on you.",
      reference: "Psalm 32:8",
      prayer: "Lord, teach me the way today. I want Your counsel, not just my own best guess.",
      encouragement: "His eye is on you while He's teaching you — you're not being tested alone.",
      reflection: "Where are you guessing right now instead of asking to be taught?",
    },
    {
      verse: "A man's heart plans his course, but the LORD directs his steps.",
      reference: "Proverbs 16:9",
      prayer: "Father, I'm making my plans honestly today — and I'm trusting You to direct the actual steps.",
      encouragement: "Planning and trusting aren't opposites. Do both.",
      reflection: "Where have you been planning without leaving room for Him to redirect it?",
    },
    {
      verse: "When you turn to the right hand, and when you turn to the left, your ears will hear a voice behind you, saying, 'This is the way. Walk in it.'",
      reference: "Isaiah 30:21",
      prayer: "Lord, let me actually hear that voice today, even in the small turns.",
      encouragement: "Guidance often comes after you've already started moving, not before.",
      reflection: "What small turn are you facing today where you could listen for that voice?",
    },
    {
      verse: "Show me your ways, LORD. Teach me your paths. Guide me in your truth, and teach me, for you are the God of my salvation.",
      reference: "Psalm 25:4-5",
      prayer: "God, show me Your ways specifically today, not just in general. Guide this actual decision.",
      encouragement: "Asking to be shown is itself an act of trust.",
      reflection: "What specific 'way' are you asking Him to show you right now?",
    },
    {
      verse: "Where there is no wise guidance, the nation falls, but in the multitude of counselors there is victory.",
      reference: "Proverbs 11:14",
      prayer: "Lord, show me who You've placed around me for wisdom. Keep me from deciding this alone out of pride.",
      encouragement: "Wisdom often arrives through other people, not just private clarity.",
      reflection: "Who could you actually ask for counsel on this instead of deciding solo?",
    },
    {
      verse: "When he, the Spirit of truth, has come, he will guide you into all truth.",
      reference: "John 16:13",
      prayer: "Holy Spirit, guide me into what's actually true here, not just what I want to be true.",
      encouragement: "You're not guessing blind. The Spirit of truth is already at work.",
      reflection: "Where might you be believing a comfortable story instead of the true one?",
    },
    {
      verse: "Teach me to do your will, for you are my God. Your Spirit is good. Lead me in the land of uprightness.",
      reference: "Psalm 143:10",
      prayer: "God, teach me Your will today, not just my preference. Lead me in what's upright, even if it's harder.",
      encouragement: "The good path and the easy path aren't always the same — ask for the good one.",
      reflection: "Where might the upright choice and the easy choice be pulling in different directions today?",
    },
    {
      verse: "The LORD will guide you continually, satisfy your soul in dry places, and make your bones strong.",
      reference: "Isaiah 58:11",
      prayer: "Lord, guide me continually, not just once and then silence. Satisfy this dry season.",
      encouragement: "Guidance isn't a one-time event. It's continual, even in the dry stretch.",
      reflection: "What dry place are you in right now that you haven't invited Him into?",
    },
  ],
  heartbreak: [
    {
      verse: "He heals the broken in heart, and binds up their wounds.",
      reference: "Psalm 147:3",
      prayer: "Lord, gather every shattered piece. Hold what hurts. Stay close while I cry.",
      encouragement: "Your tears are not wasted. They are seen — every single one.",
      reflection: "What grief have you been minimizing? God isn't asking you to.",
    },
    {
      verse: "Blessed are those who mourn, for they shall be comforted.",
      reference: "Matthew 5:4",
      prayer: "Jesus, You who wept — weep with me. Make space for sorrow without rushing it.",
      encouragement: "Healing is slow holy work. Don't apologize for the pace.",
      reflection: "Write one sentence to the part of you that's still grieving.",
    },
    {
      verse: "The LORD is near to those who have a broken heart, and saves those who have a crushed spirit.",
      reference: "Psalm 34:18",
      prayer: "God, be nearest exactly where I'm most broken right now. Don't wait for me to be fine first.",
      encouragement: "Nearness doesn't wait for you to heal. It shows up in the breaking.",
      reflection: "Where is the crushed part of you right now, specifically? Name it to Him.",
    },
    {
      verse: "Weeping may stay for the night, but joy comes in the morning.",
      reference: "Psalm 30:5",
      prayer: "Lord, I'm still in the weeping tonight, and that's honest. I'm trusting morning without rushing there.",
      encouragement: "The night doesn't get skipped. But it doesn't get the last word either.",
      reflection: "What would it mean to let tonight be the night, without demanding morning yet?",
    },
    {
      verse: "He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more.",
      reference: "Revelation 21:4",
      prayer: "God, I hold this promise at a distance today, not as a fix for right now, but as real hope for what's coming.",
      encouragement: "This isn't a demand to stop hurting today. It's a promise that hurting isn't forever.",
      reflection: "What present pain are you allowed to still feel, even while trusting this future?",
    },
    {
      verse: "You count my wanderings. You put my tears into your container.",
      reference: "Psalm 56:8",
      prayer: "Lord, thank You for keeping count of what I've cried, even the tears no one else saw.",
      encouragement: "Not one tear has gone unnoticed by Him.",
      reflection: "What have you been crying about that you assumed no one, including God, noticed?",
    },
    {
      verse: "Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort.",
      reference: "2 Corinthians 1:3-4",
      prayer: "Father of mercies, comfort me here, and let it eventually become comfort I can pass to someone else.",
      encouragement: "The comfort you receive now is meant to outlast this moment.",
      reflection: "Who might one day need the comfort you're receiving right now?",
    },
    {
      verse: "My flesh and my heart fails, but God is the strength of my heart and my portion forever.",
      reference: "Psalm 73:26",
      prayer: "Lord, my own strength has actually failed here. Be the strength my heart doesn't have left.",
      encouragement: "Failing isn't the end of the sentence — He's the rest of it.",
      reflection: "Where exactly has your strength run out, and what would it look like to let His take over there?",
    },
    {
      verse: "It is because of the LORD's loving kindnesses that we are not consumed, because his compassion doesn't fail. They are new every morning.",
      reference: "Lamentations 3:22-23",
      prayer: "God, thank You that this pain hasn't consumed me, even when it felt like it might. Meet me again this morning.",
      encouragement: "You weren't consumed. That's not nothing — that's mercy, daily renewed.",
      reflection: "What's one sign, however small, that you weren't actually consumed by this?",
    },
    {
      verse: "Those who sow in tears will reap in joy.",
      reference: "Psalm 126:5",
      prayer: "Lord, I don't know what this grief will grow into yet. I trust You with the harvest.",
      encouragement: "What you're sowing in tears right now isn't wasted seed.",
      reflection: "Is there any way this sorrow might already be sowing something you can't see yet?",
    },
    {
      verse: "When you pass through the waters, I will be with you, and through the rivers, they will not overflow you.",
      reference: "Isaiah 43:2",
      prayer: "God, I'm in the water right now. Thank You for not promising to keep me from it, but to be in it with me.",
      encouragement: "The promise was never a dry path. It was His presence in the flood.",
      reflection: "What water are you currently passing through, and where do you sense Him in it?",
    },
  ],
  gratitude: [
    {
      verse: "In everything give thanks, for this is God's will for you.",
      reference: "1 Thessalonians 5:18",
      prayer: "Father, thank You. For the breath, the light, the love I forget to count. My heart is full.",
      encouragement: "Gratitude turns what we have into enough — and more.",
      reflection: "Name three quiet gifts you almost overlooked today.",
    },
    {
      verse: "Every good gift and every perfect gift is from above, coming down from the Father of lights.",
      reference: "James 1:17",
      prayer: "Lord, open my eyes wider. Train me to see Your fingerprints on ordinary things.",
      encouragement: "Wonder is worship in disguise.",
      reflection: "What's one small thing that, if it disappeared, you'd ache for?",
    },
    {
      verse: "Enter into his gates with thanksgiving, and into his courts with praise. Give thanks to him, and bless his name.",
      reference: "Psalm 100:4",
      prayer: "God, I'm choosing to walk into today with thanksgiving first, before anything else.",
      encouragement: "Thanksgiving isn't the response to a good day. It's the door into one.",
      reflection: "What would it look like to lead with gratitude before the day gives you a reason to?",
    },
    {
      verse: "Give thanks to the LORD, for he is good, for his loving kindness endures forever.",
      reference: "Psalm 107:1",
      prayer: "Lord, Your goodness isn't dependent on my circumstances. Thank You that it endures regardless.",
      encouragement: "His loving kindness outlasts every bad week you'll ever have.",
      reflection: "What's one way His goodness has endured even through a hard season?",
    },
    {
      verse: "Let the peace of God rule in your hearts, to which also you were called in one body, and be thankful.",
      reference: "Colossians 3:15",
      prayer: "Father, let peace actually rule today, and let thankfulness be the evidence of it.",
      encouragement: "A thankful heart is usually a peaceful one wearing its true colors.",
      reflection: "Where is peace not currently ruling, and what would thanks look like there instead?",
    },
    {
      verse: "Give thanks to the LORD, for he is good; for his loving kindness endures forever.",
      reference: "Psalm 136:1",
      prayer: "Lord, I want to say this out loud today, not just think it: You are good.",
      encouragement: "Some truths need to be spoken, not just believed quietly.",
      reflection: "Say 'He is good' out loud right now. Notice what it does.",
    },
    {
      verse: "It is a good thing to give thanks to the LORD, to sing praises to your name, Most High.",
      reference: "Psalm 92:1",
      prayer: "God, let thanksgiving be good for me today, not just good for You to hear.",
      encouragement: "Gratitude isn't just an offering to Him. It's medicine for you.",
      reflection: "What has thanking God actually done to your mood in the past, when you've tried it?",
    },
    {
      verse: "Oh give thanks to the LORD, for he is good, for his loving kindness endures forever.",
      reference: "1 Chronicles 16:34",
      prayer: "Lord, this is worth repeating today: You are good, and it endures.",
      encouragement: "Some lines are worth praying more than once. This is one of them.",
      reflection: "What line of thanks do you need to repeat to yourself today until it settles?",
    },
    {
      verse: "I will give thanks to the LORD with my whole heart. I will tell of all your marvelous works.",
      reference: "Psalm 9:1",
      prayer: "God, let this thanks be whole-hearted today, not half-distracted. Bring one marvelous work to mind.",
      encouragement: "Half-hearted thanks still counts, but whole-hearted thanks changes you more.",
      reflection: "What's one marvelous work of His you could actually tell someone about today?",
    },
    {
      verse: "Giving thanks always concerning all things in the name of our Lord Jesus Christ, to God, even the Father.",
      reference: "Ephesians 5:20",
      prayer: "Father, help me find something to thank You for even in the 'all things' I wouldn't have chosen.",
      encouragement: "Always and all things is a high bar — start with just one thing today.",
      reflection: "What's one hard thing you could still find a thread of thanks inside of?",
    },
    {
      verse: "This is the day that the LORD has made. We will rejoice and be glad in it!",
      reference: "Psalm 118:24",
      prayer: "Lord, thank You for today specifically — not yesterday, not someday, but this actual day.",
      encouragement: "This day was made, not just survived. Treat it that way.",
      reflection: "What's one thing about today specifically, not generally, worth being glad about?",
    },
  ],
};

// ====== Faith plans ======
export type FaithPlan = {
  id: string;
  title: string;
  description: string;
  days: number;
  color: string;
  emoji: string;
  premium: boolean;
  daily: { day: number; theme: string; verse: string; reference: string; devotion: string; prayer: string; challenge: string }[];
};

const buildDays = (n: number, themes: string[]): FaithPlan["daily"] =>
  Array.from({ length: n }, (_, i) => {
    const t = themes[i % themes.length];
    return {
      day: i + 1,
      theme: t,
      verse:
        i % 3 === 0
          ? "Be still, and know that I am God."
          : i % 3 === 1
          ? "The Lord your God is with you, the Mighty Warrior who saves."
          : "Cast all your anxiety on him because he cares for you.",
      reference: i % 3 === 0 ? "Psalm 46:10" : i % 3 === 1 ? "Zephaniah 3:17" : "1 Peter 5:7",
      devotion: `Day ${i + 1} — ${t}. Today we slow down enough to let truth land. God is not asking for performance, only presence. Sit with this verse. Let it speak before you speak.`,
      prayer: `Father, on day ${i + 1} of this journey, meet me in ${t.toLowerCase()}. Form me where I cannot form myself. Amen.`,
      challenge: i % 4 === 0 ? "Pray for someone by name today." : i % 4 === 1 ? "Memorize today's verse." : i % 4 === 2 ? "Share a kind word with a stranger." : "Spend 5 quiet minutes with no phone.",
    };
  });

export const faithPlansFull: FaithPlan[] = [
  {
    id: "anxious-to-anchored",
    title: "30 Days from Anxious to Anchored",
    description: "Trade racing thoughts for rooted peace.",
    days: 30,
    color: "from-blue-500/30 to-indigo-500/30",
    emoji: "⚓",
    premium: true,
    daily: buildDays(30, ["Surrender", "Stillness", "Trust", "Breath", "Presence", "Refuge"]),
  },
  {
    id: "purpose",
    title: "30 Days of Purpose",
    description: "Hear the quiet call beneath the noise.",
    days: 30,
    color: "from-amber-500/30 to-orange-500/30",
    emoji: "🔥",
    premium: true,
    daily: buildDays(30, ["Calling", "Identity", "Gifts", "Obedience", "Faithfulness"]),
  },
  {
    id: "closer-to-god",
    title: "30 Days Closer to God",
    description: "Build a rhythm of nearness.",
    days: 30,
    color: "from-rose-500/30 to-fuchsia-500/30",
    emoji: "🤍",
    premium: true,
    daily: buildDays(30, ["Prayer", "Presence", "Listening", "Praise", "Surrender"]),
  },
  {
    id: "healing-heartbreak",
    title: "Healing from Heartbreak",
    description: "21 gentle days of mending.",
    days: 21,
    color: "from-pink-500/30 to-rose-500/30",
    emoji: "💛",
    premium: true,
    daily: buildDays(21, ["Grief", "Permission", "Forgiveness", "Hope", "Restoration"]),
  },
  {
    id: "overcoming-fear",
    title: "Overcoming Fear Through Faith",
    description: "14 days of courageous trust.",
    days: 14,
    color: "from-sky-500/30 to-indigo-500/30",
    emoji: "🕊️",
    premium: true,
    daily: buildDays(14, ["Courage", "Light", "Strength", "Voice"]),
  },
  {
    id: "breaking-habits",
    title: "Breaking Bad Habits with Christ",
    description: "21 days, one small surrender at a time.",
    days: 21,
    color: "from-emerald-500/30 to-teal-500/30",
    emoji: "🌱",
    premium: true,
    daily: buildDays(21, ["Confession", "Renewal", "Discipline", "Grace"]),
  },
  {
    id: "uncertainty",
    title: "Trusting God in Uncertainty",
    description: "14 days for the season between.",
    days: 14,
    color: "from-violet-500/30 to-purple-500/30",
    emoji: "🌌",
    premium: true,
    daily: buildDays(14, ["Waiting", "Trust", "Patience", "Faith"]),
  },
  {
    id: "growing-prayer",
    title: "Growing in Prayer",
    description: "21 days into deeper conversation.",
    days: 21,
    color: "from-amber-400/30 to-yellow-500/30",
    emoji: "🙏",
    premium: true,
    daily: buildDays(21, ["Adoration", "Confession", "Thanksgiving", "Supplication"]),
  },
  {
    id: "godly-leader",
    title: "Becoming a Godly Leader",
    description: "30 days shaping a steady heart.",
    days: 30,
    color: "from-cyan-500/30 to-blue-500/30",
    emoji: "👑",
    premium: true,
    daily: buildDays(30, ["Humility", "Wisdom", "Service", "Courage", "Integrity"]),
  },
];

// ====== Achievements ======
export type Achievement = {
  id: string;
  title: string;
  description: string;
  threshold: number;
  emoji: string;
};
export const streakAchievements: Achievement[] = [
  { id: "s7", title: "Faithful Week", description: "7 day streak", threshold: 7, emoji: "🔥" },
  { id: "s30", title: "Anchored Soul", description: "30 day streak", threshold: 30, emoji: "⚓" },
  { id: "s100", title: "Centurion of Faith", description: "100 day streak", threshold: 100, emoji: "👑" },
  { id: "s365", title: "Year of Light", description: "365 day streak", threshold: 365, emoji: "✨" },
];

// ====== Wallpaper templates ======
export const wallpaperTemplates = [
  {
    id: "night",
    label: "Midnight",
    bg: "linear-gradient(160deg, #1a1830 0%, #0a0816 100%)",
    accent: "#f6c87a",
    serif: true,
  },
  {
    id: "gold",
    label: "Golden Hour",
    bg: "linear-gradient(160deg, #3a2613 0%, #6e4a1f 100%)",
    accent: "#ffe2a8",
    serif: true,
  },
  {
    id: "rose",
    label: "Rose",
    bg: "linear-gradient(160deg, #2a1424 0%, #5a1d3c 100%)",
    accent: "#ffd9c4",
    serif: true,
  },
  {
    id: "ocean",
    label: "Ocean",
    bg: "linear-gradient(160deg, #08243a 0%, #0e3d56 100%)",
    accent: "#b8e3ff",
    serif: true,
  },
  {
    id: "minimal",
    label: "Minimal",
    bg: "linear-gradient(160deg, #f7f3ec 0%, #ece5d7 100%)",
    accent: "#3a2613",
    serif: true,
  },
];
