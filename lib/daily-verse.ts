// Deterministic daily verse selection.
// - One verse per calendar day (user local time)
// - Same for all users on the same UTC date (index derived from UTC date number)
// - Avoids repeating the previous day's verse when the pool is small
import type { ImageSourcePropType } from "react-native";

const crossImg = require("@/assets/images/verse-of-day-cross.jpg");

export type DailyVerse = {
  text: string;
  reference: string;
  book: string;
  chapter: number;
  verse: string; // e.g. "1" or "1-2"
  image?: ImageSourcePropType;
};

// Curated pool of approved verses (WEB — World English Bible, public domain).
export const DAILY_VERSES: DailyVerse[] = [
  { book: "Psalm", chapter: 23, verse: "1-2", reference: "Psalm 23:1-2", text: "The LORD is my shepherd: I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters." },
  { book: "Jeremiah", chapter: 29, verse: "11", reference: "Jeremiah 29:11", text: "For I know the thoughts that I think toward you,” says the LORD, “thoughts of peace, and not of evil, to give you hope and a future." },
  { book: "Philippians", chapter: 4, verse: "6-7", reference: "Philippians 4:6-7", text: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus." },
  { book: "Philippians", chapter: 4, verse: "13", reference: "Philippians 4:13", text: "I can do all things through Christ, who strengthens me." },
  { book: "Isaiah", chapter: 41, verse: "10", reference: "Isaiah 41:10", text: "Don't you be afraid, for I am with you. Don't be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness." },
  { book: "Proverbs", chapter: 3, verse: "5-6", reference: "Proverbs 3:5-6", text: "Trust in the LORD with all your heart, and don't lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight." },
  { book: "Romans", chapter: 8, verse: "28", reference: "Romans 8:28", text: "We know that all things work together for good for those who love God, for those who are called according to his purpose." },
  { book: "John", chapter: 3, verse: "16", reference: "John 3:16", text: "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life." },
  { book: "Psalm", chapter: 46, verse: "10", reference: "Psalm 46:10", text: "“Be still, and know that I am God. I will be exalted among the nations. I will be exalted in the earth.”" },
  { book: "Matthew", chapter: 11, verse: "28", reference: "Matthew 11:28", text: "“Come to me, all you who labor and are heavily burdened, and I will give you rest." },
  { book: "Joshua", chapter: 1, verse: "9", reference: "Joshua 1:9", text: "Haven't I commanded you? Be strong and courageous. Don't be afraid. Don't be dismayed, for the LORD your God is with you wherever you go.”" },
  { book: "2 Corinthians", chapter: 5, verse: "17", reference: "2 Corinthians 5:17", text: "Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new." },
  { book: "Psalm", chapter: 27, verse: "1", reference: "Psalm 27:1", text: "The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?" },
  { book: "Isaiah", chapter: 40, verse: "31", reference: "Isaiah 40:31", text: "but those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint." },
  { book: "Romans", chapter: 12, verse: "2", reference: "Romans 12:2", text: "Don't be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God." },
  { book: "Matthew", chapter: 6, verse: "33", reference: "Matthew 6:33", text: "But seek first God's Kingdom, and his righteousness; and all these things will be given to you as well." },
  { book: "Psalm", chapter: 34, verse: "18", reference: "Psalm 34:18", text: "The LORD is near to those who have a broken heart, and saves those who have a crushed spirit." },
  { book: "1 Peter", chapter: 5, verse: "7", reference: "1 Peter 5:7", text: "casting all your worries on him, because he cares for you." },
  { book: "Psalm", chapter: 118, verse: "24", reference: "Psalm 118:24", text: "This is the day that the LORD has made. We will rejoice and be glad in it!" },
  { book: "Ephesians", chapter: 2, verse: "8-9", reference: "Ephesians 2:8-9", text: "for by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast." },
  { book: "James", chapter: 1, verse: "2-3", reference: "James 1:2-3", text: "Count it all joy, my brothers, when you fall into various temptations, knowing that the testing of your faith produces endurance." },
  { book: "Galatians", chapter: 5, verse: "22-23", reference: "Galatians 5:22-23", text: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law." },
  { book: "Hebrews", chapter: 11, verse: "1", reference: "Hebrews 11:1", text: "Now faith is assurance of things hoped for, proof of things not seen." },
  { book: "1 Corinthians", chapter: 13, verse: "4-5", reference: "1 Corinthians 13:4-5", text: "Love is patient and is kind. Love doesn't envy. Love doesn't brag, is not proud, doesn't behave itself inappropriately, doesn't seek its own way, is not provoked, takes no account of evil;" },
  { book: "Matthew", chapter: 5, verse: "16", reference: "Matthew 5:16", text: "Even so, let your light shine before men; that they may see your good works, and glorify your Father who is in heaven." },
  { book: "Psalm", chapter: 91, verse: "1-2", reference: "Psalm 91:1-2", text: "He who dwells in the secret place of the Most High will rest in the shadow of the Almighty. I will say of the LORD, “He is my refuge and my fortress; my God, in whom I trust.”" },
  { book: "Lamentations", chapter: 3, verse: "22-23", reference: "Lamentations 3:22-23", text: "It is because of the LORD's loving kindnesses that we are not consumed, because his compassion doesn't fail. They are new every morning. Great is your faithfulness." },
  { book: "John", chapter: 14, verse: "27", reference: "John 14:27", text: "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don't let your heart be troubled, neither let it be fearful." },
  { book: "Romans", chapter: 5, verse: "8", reference: "Romans 5:8", text: "But God commends his own love toward us, in that while we were yet sinners, Christ died for us." },
  { book: "2 Timothy", chapter: 1, verse: "7", reference: "2 Timothy 1:7", text: "For God didn't give us a spirit of fear, but of power, love, and self-control." },
  { book: "Psalm", chapter: 121, verse: "1-2", reference: "Psalm 121:1-2", text: "I will lift up my eyes to the hills. Where does my help come from? My help comes from the LORD, who made heaven and earth." },
  { book: "Isaiah", chapter: 26, verse: "3", reference: "Isaiah 26:3", text: "You will keep whoever's mind is steadfast in perfect peace, because he trusts in you." },
  { book: "Matthew", chapter: 6, verse: "34", reference: "Matthew 6:34", text: "Therefore don't be anxious for tomorrow, for tomorrow will be anxious for itself. Each day's own evil is sufficient." },
  { book: "Psalm", chapter: 37, verse: "4", reference: "Psalm 37:4", text: "Also delight yourself in the LORD, and he will give you the desires of your heart." },
  { book: "Romans", chapter: 15, verse: "13", reference: "Romans 15:13", text: "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope, in the power of the Holy Spirit." },
  { book: "1 John", chapter: 4, verse: "19", reference: "1 John 4:19", text: "We love him, because he first loved us." },
  { book: "Psalm", chapter: 139, verse: "14", reference: "Psalm 139:14", text: "I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well." },
  { book: "Colossians", chapter: 3, verse: "23", reference: "Colossians 3:23", text: "And whatever you do, work heartily, as for the Lord, and not for men," },
  { book: "Hebrews", chapter: 13, verse: "5", reference: "Hebrews 13:5", text: "Be free from the love of money, content with such things as you have, for he has said, “I will in no way leave you, neither will I in any way forsake you.”" },
  { book: "Psalm", chapter: 19, verse: "14", reference: "Psalm 19:14", text: "Let the words of my mouth and the meditation of my heart be acceptable in your sight, the LORD, my rock, and my redeemer." },
  { book: "Ephesians", chapter: 4, verse: "32", reference: "Ephesians 4:32", text: "And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you." },
  { book: "Micah", chapter: 6, verse: "8", reference: "Micah 6:8", text: "He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?" },
  { book: "Psalm", chapter: 55, verse: "22", reference: "Psalm 55:22", text: "Cast your burden on the LORD and he will sustain you. He will never allow the righteous to be moved." },
  { book: "John", chapter: 16, verse: "33", reference: "John 16:33", text: "I have told you these things, that in me you may have peace. In the world you have trouble; but cheer up! I have overcome the world.”" },
  { book: "Matthew", chapter: 28, verse: "20", reference: "Matthew 28:20", text: "teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age.” Amen." },
  { book: "Psalm", chapter: 16, verse: "8", reference: "Psalm 16:8", text: "I have set the LORD always before me. Because he is at my right hand, I shall not be moved." },
  { book: "Nahum", chapter: 1, verse: "7", reference: "Nahum 1:7", text: "The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him." },
  { book: "Zephaniah", chapter: 3, verse: "17", reference: "Zephaniah 3:17", text: "The LORD, your God, is among you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing." },
  { book: "Deuteronomy", chapter: 31, verse: "6", reference: "Deuteronomy 31:6", text: "Be strong and courageous. Don't be afraid or scared of them; for the LORD your God himself is who goes with you. He will not fail you nor forsake you.”" },
  { book: "Psalm", chapter: 62, verse: "1-2", reference: "Psalm 62:1-2", text: "My soul rests in God alone. My salvation is from him. He alone is my rock, my salvation, and my fortress. I will never be greatly shaken." },
  { book: "1 Corinthians", chapter: 10, verse: "13", reference: "1 Corinthians 10:13", text: "No temptation has taken you except what is common to man. God is faithful, who will not allow you to be tempted above what you are able, but will with the temptation also make the way of escape, that you may be able to endure it." },
  { book: "James", chapter: 4, verse: "8", reference: "James 4:8", text: "Draw near to God, and he will draw near to you. Cleanse your hands, you sinners. Purify your hearts, you double-minded." },
  { book: "Psalm", chapter: 42, verse: "11", reference: "Psalm 42:11", text: "Why are you in despair, my soul? Why are you disturbed within me? Hope in God! For I shall still praise him, the saving help of my countenance, and my God." },
  { book: "Proverbs", chapter: 18, verse: "10", reference: "Proverbs 18:10", text: "The LORD's name is a strong tower: the righteous run to him, and are safe." },
  { book: "Isaiah", chapter: 43, verse: "2", reference: "Isaiah 43:2", text: "When you pass through the waters, I will be with you, and through the rivers, they will not overflow you. When you walk through the fire, you will not be burned, and flame will not scorch you." },
  { book: "Psalm", chapter: 103, verse: "2-3", reference: "Psalm 103:2-3", text: "Praise the LORD, my soul, and don't forget all his benefits, who forgives all your sins, who heals all your diseases," },
  { book: "Romans", chapter: 8, verse: "38-39", reference: "Romans 8:38-39", text: "For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God's love which is in Christ Jesus our Lord." },
  { book: "Ecclesiastes", chapter: 3, verse: "1", reference: "Ecclesiastes 3:1", text: "For everything there is a season, and a time for every purpose under heaven:" },
  { book: "Psalm", chapter: 90, verse: "12", reference: "Psalm 90:12", text: "So teach us to count our days, that we may gain a heart of wisdom." },
  { book: "1 Thessalonians", chapter: 5, verse: "16-18", reference: "1 Thessalonians 5:16-18", text: "Always rejoice. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus toward you." },
];

// Assign the bundled cross image as the default background for every verse.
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
