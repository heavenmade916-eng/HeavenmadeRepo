// Expanded mood responses (variants for premium reloads) and full faith plan content.

export type MoodResponse = {
  verse: string;
  reference: string;
  prayer: string;
  encouragement: string;
  reflection: string;
};

export const moodVariants: Record<string, MoodResponse[]> = {
  anxiety: [
    {
      verse: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
      reference: "Philippians 4:6",
      prayer: "Father, I hand You every racing thought. Replace this anxious storm with Your unshakable peace. I trust You here.",
      encouragement: "Your worry is not your identity. You are held — even now, especially now.",
      reflection: "Name one fear. Hand it over. Notice your shoulders drop.",
    },
    {
      verse: "Cast all your anxiety on him because he cares for you.",
      reference: "1 Peter 5:7",
      prayer: "Lord, I lay each fear at Your feet — the small ones, the loud ones, the ones I can't name. Carry them. Carry me.",
      encouragement: "God isn't asking you to be okay. He's asking you to be His.",
      reflection: "What anxious story have you been replaying? Rewrite one line with God in it.",
    },
    {
      verse: "When anxiety was great within me, your consolation brought me joy.",
      reference: "Psalm 94:19",
      prayer: "Holy Spirit, console the corners of me that tremble. Pour gentleness into the rooms fear has been renting.",
      encouragement: "Even the storm obeys His whisper. So can the one inside you.",
      reflection: "Breathe in: 'You are here.' Breathe out: 'I am safe.' Four times. Slowly.",
    },
    {
      verse: "Peace I leave with you; my peace I give you. Do not let your hearts be troubled.",
      reference: "John 14:27",
      prayer: "Jesus, Your peace is not absence of trouble — it is presence of You. Be present with me now. Settle me.",
      encouragement: "Peace isn't earned. It's received. Open your hands.",
      reflection: "What would change if you believed God was already handling tomorrow?",
    },
    {
      verse: "The Lord is near to the brokenhearted and saves the crushed in spirit.",
      reference: "Psalm 34:18",
      prayer: "Lord, draw nearer than my anxious thoughts. Where I am crushed, be the breath that lifts me.",
      encouragement: "Nearness is the cure. He is already close.",
      reflection: "Where do you feel God most absent right now? Invite Him there by name.",
    },
  ],
  stress: [
    {
      verse: "Come to me, all you who are weary and burdened, and I will give you rest.",
      reference: "Matthew 11:28",
      prayer: "Jesus, my shoulders ache from carrying what was never mine. I lay it down. Carry me through this day.",
      encouragement: "Rest is not weakness. It's how grace works in you.",
      reflection: "What are you carrying that He never asked you to carry?",
    },
    {
      verse: "He gives strength to the weary and increases the power of the weak.",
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
  ],
  fear: [
    {
      verse: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.",
      reference: "2 Timothy 1:7",
      prayer: "Lord, drive out every shadow with Your perfect love. Where I tremble, make me brave.",
      encouragement: "Fear is loud, but faith is louder. Take one small step.",
      reflection: "What is fear telling you that is not true?",
    },
    {
      verse: "When I am afraid, I put my trust in you.",
      reference: "Psalm 56:3",
      prayer: "Father, I will not pretend I'm not afraid. I will simply trust You inside the fear.",
      encouragement: "Bravery is not the absence of fear. It is faith with company.",
      reflection: "Name the fear out loud. Speak God's name louder.",
    },
    {
      verse: "The Lord is my light and my salvation — whom shall I fear?",
      reference: "Psalm 27:1",
      prayer: "Lord, become the light I walk by. Make every dark room familiar to You.",
      encouragement: "You are not walking alone into anything.",
      reflection: "What would you do today if fear had no vote?",
    },
  ],
  loneliness: [
    {
      verse: "I am with you always, to the very end of the age.",
      reference: "Matthew 28:20",
      prayer: "God, the silence feels heavy tonight. Remind me I am never alone — You are nearer than my breath.",
      encouragement: "You are seen. You are known. You are loved beyond measure.",
      reflection: "Name the room you feel most alone in. Invite Jesus in by name.",
    },
    {
      verse: "The Lord himself goes before you and will be with you; he will never leave you nor forsake you.",
      reference: "Deuteronomy 31:8",
      prayer: "Father, You go before. You walk beside. You stay behind. I am surrounded in every direction.",
      encouragement: "Loneliness lies. You are circled by love you cannot yet see.",
      reflection: "What truth do you most need to hear that no human has said today?",
    },
  ],
  motivation: [
    {
      verse: "I can do all things through Christ who strengthens me.",
      reference: "Philippians 4:13",
      prayer: "Lord, ignite Your fire in me. Fill these tired bones with holy purpose.",
      encouragement: "Today is a page God is writing with you. Show up.",
      reflection: "What is the smallest next obedience you can do today?",
    },
    {
      verse: "Let us not become weary in doing good, for at the proper time we will reap a harvest.",
      reference: "Galatians 6:9",
      prayer: "Father, when results delay, steady my hope. Keep me planting faithfully.",
      encouragement: "The seed you plant today is harvest you won't see for seasons.",
      reflection: "Where have you been close to quitting? Stay one more day.",
    },
  ],
  guidance: [
    {
      verse: "Trust in the Lord with all your heart and lean not on your own understanding.",
      reference: "Proverbs 3:5-6",
      prayer: "Father, light the path I cannot see. Quiet every other voice but Yours.",
      encouragement: "You don't need the whole map. Just the next step.",
      reflection: "What decision are you trying to make in your own strength?",
    },
    {
      verse: "Your word is a lamp for my feet, a light on my path.",
      reference: "Psalm 119:105",
      prayer: "Lord, illuminate the next step — even if just the next inch. I will walk it.",
      encouragement: "He doesn't always show the whole road. He shows the next yes.",
      reflection: "Open Scripture today. Let it be the answer before the answer arrives.",
    },
  ],
  heartbreak: [
    {
      verse: "He heals the brokenhearted and binds up their wounds.",
      reference: "Psalm 147:3",
      prayer: "Lord, gather every shattered piece. Hold what hurts. Stay close while I cry.",
      encouragement: "Your tears are not wasted. They are seen — every single one.",
      reflection: "What grief have you been minimizing? God isn't asking you to.",
    },
    {
      verse: "Blessed are those who mourn, for they will be comforted.",
      reference: "Matthew 5:4",
      prayer: "Jesus, You who wept — weep with me. Make space for sorrow without rushing it.",
      encouragement: "Healing is slow holy work. Don't apologize for the pace.",
      reflection: "Write one sentence to the part of you that's still grieving.",
    },
  ],
  gratitude: [
    {
      verse: "Give thanks in all circumstances; for this is God's will for you.",
      reference: "1 Thessalonians 5:18",
      prayer: "Father, thank You. For the breath, the light, the love I forget to count. My heart is full.",
      encouragement: "Gratitude turns what we have into enough — and more.",
      reflection: "Name three quiet gifts you almost overlooked today.",
    },
    {
      verse: "Every good and perfect gift is from above.",
      reference: "James 1:17",
      prayer: "Lord, open my eyes wider. Train me to see Your fingerprints on ordinary things.",
      encouragement: "Wonder is worship in disguise.",
      reflection: "What's one small thing that, if it disappeared, you'd ache for?",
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
