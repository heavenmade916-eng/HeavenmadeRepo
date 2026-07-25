// Bible data + persistent state (bookmarks, highlights, notes, last position, font size)
import { useCallback, useEffect, useState } from "react";

export type BibleBookIndex = { name: string; slug: string; chapters: number };
export type BibleVerse = { n: number; t: string };
export type BibleChapter = { n: number; verses: BibleVerse[] };
export type BibleBook = { name: string; chapters: BibleChapter[] };

const isBrowser = typeof window !== "undefined";

// ---------- Data loading (lazy + cached) ----------
let indexCache: BibleBookIndex[] | null = null;
const bookCache = new Map<string, BibleBook>();
let allBooksPromise: Promise<BibleBook[]> | null = null;

export async function loadBibleIndex(): Promise<BibleBookIndex[]> {
  if (indexCache) return indexCache;
  const res = await fetch("/bible/index.json");
  indexCache = await res.json();
  return indexCache!;
}

export async function loadBook(slug: string): Promise<BibleBook> {
  const cached = bookCache.get(slug);
  if (cached) return cached;
  const res = await fetch(`/bible/${slug}.json`);
  const data: BibleBook = await res.json();
  bookCache.set(slug, data);
  return data;
}

export async function loadAllBooks(): Promise<BibleBook[]> {
  if (allBooksPromise) return allBooksPromise;
  allBooksPromise = (async () => {
    const idx = await loadBibleIndex();
    return Promise.all(idx.map((b) => loadBook(b.slug)));
  })();
  return allBooksPromise;
}

export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// ---------- Persistent state ----------
function read<T>(key: string, fallback: T): T {
  if (!isBrowser) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (!isBrowser) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("hm:bible", { detail: { key } }));
  } catch {}
}
function useStored<T>(key: string, fallback: T): [T, (v: T | ((p: T) => T)) => void] {
  const [v, setV] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    const h = (e: Event) => {
      const d = (e as CustomEvent).detail as { key?: string } | undefined;
      if (d?.key === key) setV(read(key, fallback));
    };
    window.addEventListener("hm:bible", h);
    return () => window.removeEventListener("hm:bible", h);
  }, [key, fallback]);
  const set = useCallback((nv: T | ((p: T) => T)) => {
    setV((p) => {
      const next = typeof nv === "function" ? (nv as (p: T) => T)(p) : nv;
      write(key, next);
      return next;
    });
  }, [key]);
  return [v, set];
}

export type VerseRef = { book: string; chapter: number; verse: number };
export const refKey = (r: VerseRef) => `${r.book}|${r.chapter}|${r.verse}`;

// Bookmarks
export type Bookmark = VerseRef & { text: string; savedAt: string };
export function useBookmarks() {
  const [list, setList] = useStored<Bookmark[]>("hm:bible:bookmarks", []);
  const toggle = (b: Omit<Bookmark, "savedAt">) =>
    setList((cur) => {
      const k = refKey(b);
      const exists = cur.some((x) => refKey(x) === k);
      if (exists) return cur.filter((x) => refKey(x) !== k);
      return [{ ...b, savedAt: new Date().toISOString() }, ...cur];
    });
  const remove = (r: VerseRef) =>
    setList((cur) => cur.filter((x) => refKey(x) !== refKey(r)));
  const has = (r: VerseRef) => list.some((x) => refKey(x) === refKey(r));
  return { bookmarks: list, toggle, remove, has };
}

// Highlights
export type HighlightColor = "yellow" | "blue" | "green" | "orange" | "purple";
export const HIGHLIGHT_COLORS: HighlightColor[] = ["yellow", "blue", "green", "orange", "purple"];
export const HIGHLIGHT_CLASS: Record<HighlightColor, string> = {
  yellow: "bg-yellow-400/25 border-l-2 border-yellow-300",
  blue: "bg-sky-400/25 border-l-2 border-sky-300",
  green: "bg-emerald-400/25 border-l-2 border-emerald-300",
  orange: "bg-orange-400/25 border-l-2 border-orange-300",
  purple: "bg-fuchsia-400/25 border-l-2 border-fuchsia-300",
};
export function useHighlights() {
  const [map, setMap] = useStored<Record<string, HighlightColor>>("hm:bible:highlights", {});
  const set = (r: VerseRef, color: HighlightColor | null) =>
    setMap((cur) => {
      const k = refKey(r);
      const next = { ...cur };
      if (!color) delete next[k]; else next[k] = color;
      return next;
    });
  const get = (r: VerseRef): HighlightColor | null => map[refKey(r)] ?? null;
  return { highlights: map, set, get };
}

// Notes (verse OR chapter — verse=0 means chapter-level)
export type Note = { id: string; book: string; chapter: number; verse: number; text: string; updatedAt: string };
export function useNotes() {
  const [notes, setNotes] = useStored<Note[]>("hm:bible:notes", []);
  const upsert = (book: string, chapter: number, verse: number, text: string) =>
    setNotes((cur) => {
      const idx = cur.findIndex((n) => n.book === book && n.chapter === chapter && n.verse === verse);
      const updatedAt = new Date().toISOString();
      if (idx >= 0) {
        const next = [...cur];
        next[idx] = { ...next[idx], text, updatedAt };
        return next;
      }
      return [{ id: crypto.randomUUID(), book, chapter, verse, text, updatedAt }, ...cur];
    });
  const remove = (id: string) => setNotes((cur) => cur.filter((n) => n.id !== id));
  const forRef = (r: VerseRef) => notes.find((n) => n.book === r.book && n.chapter === r.chapter && n.verse === r.verse);
  return { notes, upsert, remove, forRef };
}

// Last reading position + progress
export type ReadingPos = { book: string; slug: string; chapter: number; verse: number; updatedAt: string };
export function useReadingPos() {
  const [pos, setPos] = useStored<ReadingPos | null>("hm:bible:last", null);
  const save = (p: Omit<ReadingPos, "updatedAt">) =>
    setPos({ ...p, updatedAt: new Date().toISOString() });
  return { pos, save };
}

// Chapters read tracker for progress %
export function useChaptersRead() {
  const [map, setMap] = useStored<Record<string, true>>("hm:bible:read", {});
  const mark = (book: string, chapter: number) =>
    setMap((cur) => ({ ...cur, [`${book}|${chapter}`]: true }));
  const count = Object.keys(map).length;
  const percent = Math.min(100, Math.round((count / 1189) * 100)); // 1189 chapters in Bible
  return { mark, count, percent, map };
}

// Font size
export function useFontSize() {
  const [size, setSize] = useStored<number>("hm:bible:font", 18);
  return { size, setSize, inc: () => setSize((s) => Math.min(28, s + 2)), dec: () => setSize((s) => Math.max(14, s - 2)) };
}
