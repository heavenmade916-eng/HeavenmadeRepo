// Static aesthetic mock data for HeavenMade UI shell.
export const dailyVerse = {
  text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.",
  reference: "Psalm 23:1-2",
};

export const dailyPrayer = `Heavenly Father, in the quiet of this morning I come before You.
Steady my heart, soften my fears, and let Your peace settle over me like light through open windows.
Lead me gently through this day. Amen.`;

export const feelings = [
  { id: "anxiety", label: "Anxiety", emoji: "🌊", color: "from-blue-400/30 to-purple-500/20" },
  { id: "stress", label: "Stress", emoji: "🍃", color: "from-emerald-400/30 to-teal-500/20" },
  { id: "fear", label: "Fear", emoji: "🕊️", color: "from-sky-400/30 to-indigo-500/20" },
  { id: "loneliness", label: "Loneliness", emoji: "🌙", color: "from-violet-400/30 to-fuchsia-500/20" },
  { id: "motivation", label: "Motivation", emoji: "🔥", color: "from-amber-400/30 to-orange-500/20" },
  { id: "guidance", label: "Guidance", emoji: "✨", color: "from-yellow-400/30 to-amber-500/20" },
  { id: "heartbreak", label: "Heartbreak", emoji: "💛", color: "from-rose-400/30 to-pink-500/20" },
  { id: "gratitude", label: "Gratitude", emoji: "🌅", color: "from-orange-400/30 to-rose-500/20" },
] as const;

export const feelingResponses: Record<string, { verse: string; reference: string; prayer: string; encouragement: string }> = {
  anxiety: {
    verse: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    reference: "Philippians 4:6",
    prayer: "Father, I hand You every racing thought. Replace this anxious storm with Your unshakable peace. I trust You here.",
    encouragement: "Your worry is not your identity. You are held — even now, especially now.",
  },
  stress: {
    verse: "Come to me, all you who are weary and burdened, and I will give you rest.",
    reference: "Matthew 11:28",
    prayer: "Jesus, my shoulders ache from carrying what was never mine. I lay it down. Carry me through this day.",
    encouragement: "Rest is not weakness. It's how grace works in you.",
  },
  fear: {
    verse: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.",
    reference: "2 Timothy 1:7",
    prayer: "Lord, drive out every shadow with Your perfect love. Where I tremble, make me brave.",
    encouragement: "Fear is loud, but faith is louder. Take one small step.",
  },
  loneliness: {
    verse: "I am with you always, to the very end of the age.",
    reference: "Matthew 28:20",
    prayer: "God, the silence feels heavy tonight. Remind me I am never alone — You are nearer than my breath.",
    encouragement: "You are seen. You are known. You are loved beyond measure.",
  },
  motivation: {
    verse: "I can do all things through Christ who strengthens me.",
    reference: "Philippians 4:13",
    prayer: "Lord, ignite Your fire in me. Fill these tired bones with holy purpose.",
    encouragement: "Today is a page God is writing with you. Show up.",
  },
  guidance: {
    verse: "Trust in the Lord with all your heart and lean not on your own understanding.",
    reference: "Proverbs 3:5-6",
    prayer: "Father, light the path I cannot see. Quiet every other voice but Yours.",
    encouragement: "You don't need the whole map. Just the next step.",
  },
  heartbreak: {
    verse: "He heals the brokenhearted and binds up their wounds.",
    reference: "Psalm 147:3",
    prayer: "Lord, gather every shattered piece. Hold what hurts. Stay close while I cry.",
    encouragement: "Your tears are not wasted. They are seen — every single one.",
  },
  gratitude: {
    verse: "Give thanks in all circumstances; for this is God's will for you.",
    reference: "1 Thessalonians 5:18",
    prayer: "Father, thank You. For the breath, the light, the love I forget to count. My heart is full.",
    encouragement: "Gratitude turns what we have into enough — and more.",
  },
};

export const devotionals = [
  { id: "1", title: "Stillness in the Storm", subtitle: "Mark 4:35-41", minutes: 3 },
  { id: "2", title: "The God Who Sees You", subtitle: "Genesis 16", minutes: 4 },
  { id: "3", title: "Becoming Light", subtitle: "Matthew 5:14-16", minutes: 3 },
  { id: "4", title: "Quiet Rivers", subtitle: "Psalm 23", minutes: 5 },
];

export const faithPlans = [
  { id: "anxiety", title: "30 Days from Anxious to Anchored", days: 30, color: "from-blue-500/30 to-indigo-500/30" },
  { id: "purpose", title: "30 Days of Purpose", days: 30, color: "from-amber-500/30 to-orange-500/30" },
  { id: "closer", title: "30 Days Closer to God", days: 30, color: "from-rose-500/30 to-fuchsia-500/30" },
];

export const coachIntro = [
  { role: "coach" as const, text: "Peace be with you. I'm here to walk through Scripture and prayer with you. What's weighing on your heart today?" },
];

export const bibleBooks = [
  { name: "Genesis", chapters: 50 }, { name: "Exodus", chapters: 40 }, { name: "Psalms", chapters: 150 },
  { name: "Proverbs", chapters: 31 }, { name: "Isaiah", chapters: 66 }, { name: "Matthew", chapters: 28 },
  { name: "Mark", chapters: 16 }, { name: "Luke", chapters: 24 }, { name: "John", chapters: 21 },
  { name: "Romans", chapters: 16 }, { name: "Philippians", chapters: 4 }, { name: "Revelation", chapters: 22 },
];
