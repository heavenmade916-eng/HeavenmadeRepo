// Deterministic daily verse selection.
// - One verse per calendar day (user local time)
// - Same for all users on the same UTC date (index derived from UTC date number)
// - Avoids repeating the previous day's verse when the pool is small
import crossImg from "@/assets/verse-of-day-cross.jpg";

export type DailyVerse = {
  text: string;
  reference: string;
  book: string;
  chapter: number;
  verse: string; // e.g. "1" or "1-2"
  image?: string;
};

// Curated pool of approved verses (NIV-style paraphrase for consistency).
export const DAILY_VERSES: DailyVerse[] = [
  { book: "Psalm", chapter: 23, verse: "1-2", reference: "Psalm 23:1-2", text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures." },
  { book: "Jeremiah", chapter: 29, verse: "11", reference: "Jeremiah 29:11", text: "For I know the plans I have for you, plans to prosper you and not to harm you, plans to give you hope and a future." },
  { book: "Philippians", chapter: 4, verse: "6-7", reference: "Philippians 4:6-7", text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God will guard your heart." },
  { book: "Philippians", chapter: 4, verse: "13", reference: "Philippians 4:13", text: "I can do all things through Christ who strengthens me." },
  { book: "Isaiah", chapter: 41, verse: "10", reference: "Isaiah 41:10", text: "Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you." },
  { book: "Proverbs", chapter: 3, verse: "5-6", reference: "Proverbs 3:5-6", text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight." },
  { book: "Romans", chapter: 8, verse: "28", reference: "Romans 8:28", text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
  { book: "John", chapter: 3, verse: "16", reference: "John 3:16", text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "Psalm", chapter: 46, verse: "10", reference: "Psalm 46:10", text: "Be still, and know that I am God." },
  { book: "Matthew", chapter: 11, verse: "28", reference: "Matthew 11:28", text: "Come to me, all you who are weary and burdened, and I will give you rest." },
  { book: "Joshua", chapter: 1, verse: "9", reference: "Joshua 1:9", text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go." },
  { book: "2 Corinthians", chapter: 5, verse: "17", reference: "2 Corinthians 5:17", text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!" },
  { book: "Psalm", chapter: 27, verse: "1", reference: "Psalm 27:1", text: "The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?" },
  { book: "Isaiah", chapter: 40, verse: "31", reference: "Isaiah 40:31", text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary." },
  { book: "Romans", chapter: 12, verse: "2", reference: "Romans 12:2", text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind." },
  { book: "Matthew", chapter: 6, verse: "33", reference: "Matthew 6:33", text: "But seek first his kingdom and his righteousness, and all these things will be given to you as well." },
  { book: "Psalm", chapter: 34, verse: "18", reference: "Psalm 34:18", text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit." },
  { book: "1 Peter", chapter: 5, verse: "7", reference: "1 Peter 5:7", text: "Cast all your anxiety on him because he cares for you." },
  { book: "Psalm", chapter: 118, verse: "24", reference: "Psalm 118:24", text: "This is the day that the Lord has made; let us rejoice and be glad in it." },
  { book: "Ephesians", chapter: 2, verse: "8-9", reference: "Ephesians 2:8-9", text: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God." },
  { book: "James", chapter: 1, verse: "2-3", reference: "James 1:2-3", text: "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds, because you know that the testing of your faith produces perseverance." },
  { book: "Galatians", chapter: 5, verse: "22-23", reference: "Galatians 5:22-23", text: "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control." },
  { book: "Hebrews", chapter: 11, verse: "1", reference: "Hebrews 11:1", text: "Now faith is confidence in what we hope for and assurance about what we do not see." },
  { book: "1 Corinthians", chapter: 13, verse: "4-5", reference: "1 Corinthians 13:4-5", text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered." },
  { book: "Matthew", chapter: 5, verse: "16", reference: "Matthew 5:16", text: "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven." },
  { book: "Psalm", chapter: 91, verse: "1-2", reference: "Psalm 91:1-2", text: "Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty. I will say of the Lord, 'He is my refuge and my fortress, my God, in whom I trust.'" },
  { book: "Lamentations", chapter: 3, verse: "22-23", reference: "Lamentations 3:22-23", text: "Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness." },
  { book: "John", chapter: 14, verse: "27", reference: "John 14:27", text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid." },
  { book: "Romans", chapter: 5, verse: "8", reference: "Romans 5:8", text: "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us." },
  { book: "2 Timothy", chapter: 1, verse: "7", reference: "2 Timothy 1:7", text: "For God has not given us a spirit of fear, but of power and of love and of a sound mind." },
  { book: "Psalm", chapter: 121, verse: "1-2", reference: "Psalm 121:1-2", text: "I lift up my eyes to the mountains—where does my help come from? My help comes from the Lord, the Maker of heaven and earth." },
  { book: "Isaiah", chapter: 26, verse: "3", reference: "Isaiah 26:3", text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you." },
  { book: "Matthew", chapter: 6, verse: "34", reference: "Matthew 6:34", text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own." },
  { book: "Psalm", chapter: 37, verse: "4", reference: "Psalm 37:4", text: "Take delight in the Lord, and he will give you the desires of your heart." },
  { book: "Romans", chapter: 15, verse: "13", reference: "Romans 15:13", text: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit." },
  { book: "1 John", chapter: 4, verse: "19", reference: "1 John 4:19", text: "We love because he first loved us." },
  { book: "Psalm", chapter: 139, verse: "14", reference: "Psalm 139:14", text: "I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well." },
  { book: "Colossians", chapter: 3, verse: "23", reference: "Colossians 3:23", text: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters." },
  { book: "Hebrews", chapter: 13, verse: "5", reference: "Hebrews 13:5", text: "Keep your lives free from the love of money and be content with what you have, because God has said, 'Never will I leave you; never will I forsake you.'" },
  { book: "Psalm", chapter: 19, verse: "14", reference: "Psalm 19:14", text: "May these words of my mouth and this meditation of my heart be pleasing in your sight, Lord, my Rock and my Redeemer." },
  { book: "Ephesians", chapter: 4, verse: "32", reference: "Ephesians 4:32", text: "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you." },
  { book: "Micah", chapter: 6, verse: "8", reference: "Micah 6:8", text: "He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God." },
  { book: "Psalm", chapter: 55, verse: "22", reference: "Psalm 55:22", text: "Cast your cares on the Lord and he will sustain you; he will never let the righteous be shaken." },
  { book: "John", chapter: 16, verse: "33", reference: "John 16:33", text: "In this world you will have trouble. But take heart! I have overcome the world." },
  { book: "Matthew", chapter: 28, verse: "20", reference: "Matthew 28:20", text: "And surely I am with you always, to the very end of the age." },
  { book: "Psalm", chapter: 16, verse: "8", reference: "Psalm 16:8", text: "I keep my eyes always on the Lord. With him at my right hand, I will not be shaken." },
  { book: "Nahum", chapter: 1, verse: "7", reference: "Nahum 1:7", text: "The Lord is good, a refuge in times of trouble. He cares for those who trust in him." },
  { book: "Zephaniah", chapter: 3, verse: "17", reference: "Zephaniah 3:17", text: "The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing." },
  { book: "Deuteronomy", chapter: 31, verse: "6", reference: "Deuteronomy 31:6", text: "Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you." },
  { book: "Psalm", chapter: 62, verse: "1-2", reference: "Psalm 62:1-2", text: "Truly my soul finds rest in God; my salvation comes from him. Truly he is my rock and my salvation; he is my fortress, I will never be shaken." },
  { book: "1 Corinthians", chapter: 10, verse: "13", reference: "1 Corinthians 10:13", text: "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear." },
  { book: "James", chapter: 4, verse: "8", reference: "James 4:8", text: "Come near to God and he will come near to you." },
  { book: "Psalm", chapter: 42, verse: "11", reference: "Psalm 42:11", text: "Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God." },
  { book: "Proverbs", chapter: 18, verse: "10", reference: "Proverbs 18:10", text: "The name of the Lord is a fortified tower; the righteous run to it and are safe." },
  { book: "Isaiah", chapter: 43, verse: "2", reference: "Isaiah 43:2", text: "When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you." },
  { book: "Psalm", chapter: 103, verse: "2-3", reference: "Psalm 103:2-3", text: "Praise the Lord, my soul, and forget not all his benefits—who forgives all your sins and heals all your diseases." },
  { book: "Romans", chapter: 8, verse: "38-39", reference: "Romans 8:38-39", text: "For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, will be able to separate us from the love of God." },
  { book: "Ecclesiastes", chapter: 3, verse: "1", reference: "Ecclesiastes 3:1", text: "There is a time for everything, and a season for every activity under the heavens." },
  { book: "Psalm", chapter: 90, verse: "12", reference: "Psalm 90:12", text: "Teach us to number our days, that we may gain a heart of wisdom." },
  { book: "1 Thessalonians", chapter: 5, verse: "16-18", reference: "1 Thessalonians 5:16-18", text: "Rejoice always, pray continually, give thanks in all circumstances; for this is God's will for you in Christ Jesus." },
];

// Assign the uploaded cross image as the default background for every verse.
// A different image may be assigned per verse later by overriding `image`.
for (const v of DAILY_VERSES) {
  if (!v.image) v.image = crossImg;
}

// UTC date number ensures every user on the same calendar date gets the same
// verse. We use local midnight as the *change* moment (see refresh timer),
// but the pool index is stable across timezones for a given UTC date.
function utcDayNumber(d: Date): number {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}

export function getDailyVerse(date: Date = new Date()): DailyVerse {
  const n = utcDayNumber(date);
  const idx = ((n % DAILY_VERSES.length) + DAILY_VERSES.length) % DAILY_VERSES.length;
  return DAILY_VERSES[idx];
}

/** Milliseconds until the user's next local midnight. */
export function msUntilLocalMidnight(now: Date = new Date()): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}
