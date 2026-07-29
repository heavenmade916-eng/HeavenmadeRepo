import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Link, router } from "expo-router";
import { Search, Bookmark, StickyNote, BookOpen, X, Trash2, ChevronRight, ArrowRight, type LucideIcon } from "lucide-react-native";
import {
  loadBibleIndex,
  loadAllBooks,
  useBookmarks,
  useNotes,
  useReadingPos,
  useChaptersRead,
  slugify,
  type BibleBookIndex,
  type BibleBook,
} from "@/lib/bible";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { colors } from "@/lib/theme";

type Tab = "read" | "saved" | "notes";

export default function BiblePage() {
  const [tab, setTab] = useState<Tab>("read");
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<BibleBookIndex[]>([]);
  const { pos } = useReadingPos();
  const { percent, count } = useChaptersRead();

  useEffect(() => {
    loadBibleIndex().then(setIndex).catch(() => {});
  }, []);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <Text className="font-serif text-3xl text-foreground">The Word</Text>
        <Text className="mt-1 font-sans text-sm text-muted-foreground">Search, highlight, and let it dwell richly.</Text>
      </FadeUp>

      {pos && tab === "read" && !q && (
        <FadeUp delay={40}>
          <Link href={{ pathname: "/bible/[book]/[chapter]", params: { book: pos.slug, chapter: String(pos.chapter) } }} asChild>
            <Pressable className="mt-5 flex-row items-center justify-between overflow-hidden rounded-2xl border border-primary/30 p-4 active:scale-[0.99]">
              <DivineGradient style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1 }} />
              <View className="min-w-0 flex-1">
                <Text className="font-sans text-[10px] uppercase tracking-wider text-primary">Continue reading</Text>
                <Text numberOfLines={1} className="mt-0.5 font-serif text-lg text-foreground">
                  {pos.book} {pos.chapter}
                </Text>
                <Text className="font-sans text-xs text-muted-foreground">
                  {percent}% complete · {count} chapter{count === 1 ? "" : "s"} read
                </Text>
              </View>
              <ArrowRight size={20} color={colors.primary} />
            </Pressable>
          </Link>
        </FadeUp>
      )}

      <FadeUp delay={60}>
        <View className="relative mt-6 justify-center">
          <Search size={16} color={colors.mutedForeground} style={{ position: "absolute", left: 16, zIndex: 1 }} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search book, verse, theme... (e.g. John 3:16, love)"
            placeholderTextColor="rgba(190,182,169,0.6)"
            className="rounded-2xl border border-border bg-background/40 py-3.5 pl-11 pr-11 font-sans text-base text-foreground"
          />
          {q.length > 0 && (
            <Pressable
              onPress={() => setQ("")}
              className="absolute right-1 h-11 w-11 items-center justify-center active:scale-90"
              hitSlop={8}
            >
              <X size={16} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>
      </FadeUp>

      <FadeUp delay={100}>
        <View className="mt-4 flex-row gap-2">
          <Tab3 icon={BookOpen} label="Read" active={tab === "read"} onPress={() => setTab("read")} />
          <Tab3 icon={Bookmark} label="Saved" active={tab === "saved"} onPress={() => setTab("saved")} />
          <Tab3 icon={StickyNote} label="Notes" active={tab === "notes"} onPress={() => setTab("notes")} />
        </View>
      </FadeUp>

      <FadeUp delay={140}>
        <View className="mt-6">
          {q ? <SearchResults q={q} index={index} /> : tab === "read" ? <BookList index={index} /> : tab === "saved" ? <SavedTab /> : <NotesTab />}
        </View>
      </FadeUp>
    </ScrollView>
  );
}

function Tab3({ icon: Icon, label, active, onPress }: { icon: LucideIcon; label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-1 flex-row items-center justify-center gap-1.5 overflow-hidden rounded-xl border py-2.5 ${
        active ? "border-primary" : "border-border bg-background/30"
      }`}
    >
      {active && <DivineGradient style={StyleSheet.absoluteFill} />}
      <Icon size={14} color={active ? colors.primaryForeground : colors.mutedForeground} />
      <Text className={`font-sans text-xs font-medium ${active ? "text-primary-foreground" : "text-muted-foreground"}`}>{label}</Text>
    </Pressable>
  );
}

function BookList({ index }: { index: BibleBookIndex[] }) {
  if (!index.length) return <Text className="font-sans text-sm text-muted-foreground">Loading books…</Text>;
  const ot = index.slice(0, 39);
  const nt = index.slice(39);
  return (
    <View className="gap-6">
      <Section title="Old Testament" books={ot} />
      <Section title="New Testament" books={nt} />
    </View>
  );
}

function Section({ title, books }: { title: string; books: BibleBookIndex[] }) {
  return (
    <View>
      <Text className="mb-2 font-sans text-[10px] uppercase tracking-wider text-primary">{title}</Text>
      <View className="gap-2">
        {books.map((b) => (
          <Link key={b.slug} href={{ pathname: "/bible/[book]", params: { book: b.slug } }} asChild>
            <Pressable className="active:scale-[0.98]">
              <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <View>
                  <Text className="font-serif text-lg text-foreground">{b.name}</Text>
                  <Text className="font-sans text-xs text-muted-foreground">{b.chapters} chapters</Text>
                </View>
                <ChevronRight size={16} color={colors.mutedForeground} />
              </GlassCard>
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  );
}

type SearchHit = { book: string; slug: string; chapter: number; verse: number; text: string };

const REF_RE = /^\s*((?:\d(?:st|nd|rd)?\s)?[A-Za-z]+(?:\s[A-Za-z]+)?)\s*(\d+)?\s*:?\s*(\d+)?\s*$/;

function parseRef(q: string, index: BibleBookIndex[]) {
  const m = REF_RE.exec(q.trim());
  if (!m) return null;
  const name = m[1].trim().toLowerCase();
  const ch = m[2] ? parseInt(m[2], 10) : null;
  const v = m[3] ? parseInt(m[3], 10) : null;
  const book = index.find((b) => b.name.toLowerCase() === name || b.name.toLowerCase().startsWith(name));
  if (!book) return null;
  return { book, chapter: ch, verse: v };
}

function SearchResults({ q, index }: { q: string; index: BibleBookIndex[] }) {
  const [books, setBooks] = useState<BibleBook[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadAllBooks().then((b) => {
      if (!cancelled) {
        setBooks(b);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const ref = useMemo(() => parseRef(q, index), [q, index]);

  const hits = useMemo<SearchHit[]>(() => {
    if (!books) return [];
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const out: SearchHit[] = [];
    if (ref?.book && ref.chapter) {
      const book = books.find((b) => b.name === ref.book!.name);
      const ch = book?.chapters.find((c) => c.n === ref.chapter);
      if (ch) {
        const verses = ref.verse ? ch.verses.filter((v) => v.n === ref.verse) : ch.verses;
        for (const v of verses) {
          out.push({ book: ref.book.name, slug: ref.book.slug, chapter: ch.n, verse: v.n, text: v.t });
        }
        return out;
      }
    }
    let n = 0;
    for (const b of books) {
      for (const c of b.chapters) {
        for (const v of c.verses) {
          if (v.t.toLowerCase().includes(term)) {
            out.push({ book: b.name, slug: slugify(b.name), chapter: c.n, verse: v.n, text: v.t });
            n++;
            if (n >= 300) return out;
          }
        }
      }
    }
    return out;
  }, [q, books, ref]);

  if (loading) return <ActivityIndicator color={colors.mutedForeground} />;
  if (!hits.length) return <Text className="font-sans text-sm text-muted-foreground">No matches found for "{q}".</Text>;

  return (
    <View className="gap-2">
      <Text className="font-sans text-xs text-muted-foreground">
        {hits.length} result{hits.length === 1 ? "" : "s"}
      </Text>
      {hits.map((h) => (
        <Link
          key={`${h.slug}-${h.chapter}-${h.verse}`}
          href={{ pathname: "/bible/[book]/[chapter]", params: { book: h.slug, chapter: String(h.chapter), verse: h.verse } }}
          asChild
        >
          <Pressable className="active:scale-[0.99]">
            <GlassCard style={{ padding: 16 }}>
              <Text className="font-sans text-xs font-semibold text-primary">
                {h.book} {h.chapter}:{h.verse}
              </Text>
              <Text className="mt-1 font-serif text-sm leading-relaxed text-foreground">{h.text}</Text>
            </GlassCard>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

function SavedTab() {
  const { bookmarks, remove } = useBookmarks();
  if (!bookmarks.length)
    return <Text className="font-sans text-sm text-muted-foreground">No saved verses yet. Tap a verse while reading to save it.</Text>;
  return (
    <View className="gap-2">
      {bookmarks.map((b) => (
        <GlassCard key={`${b.book}-${b.chapter}-${b.verse}`} style={{ padding: 16 }}>
          <View className="flex-row items-start justify-between gap-3">
            <Pressable
              className="min-w-0 flex-1"
              onPress={() =>
                router.push({ pathname: "/bible/[book]/[chapter]", params: { book: slugify(b.book), chapter: String(b.chapter), verse: b.verse } })
              }
            >
              <Text className="font-sans text-xs font-semibold text-primary">
                {b.book} {b.chapter}:{b.verse}
              </Text>
              <Text className="mt-1 font-serif text-sm leading-relaxed text-foreground">{b.text}</Text>
            </Pressable>
            <Pressable
              onPress={() => remove({ book: b.book, chapter: b.chapter, verse: b.verse })}
              className="-m-2.5 h-11 w-11 shrink-0 items-center justify-center active:scale-90"
              hitSlop={4}
            >
              <Trash2 size={16} color={colors.mutedForeground} />
            </Pressable>
          </View>
        </GlassCard>
      ))}
    </View>
  );
}

function NotesTab() {
  const { notes, remove, upsert } = useNotes();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  if (!notes.length)
    return <Text className="font-sans text-sm text-muted-foreground">No notes yet. Tap a verse or use chapter notes while reading.</Text>;

  return (
    <View className="gap-2">
      {notes.map((n) => {
        const isEditing = editing === n.id;
        return (
          <GlassCard key={n.id} style={{ padding: 16 }}>
            <View className="flex-row items-start justify-between gap-3">
              <Pressable
                className="min-w-0 flex-1"
                onPress={() =>
                  router.push({
                    pathname: "/bible/[book]/[chapter]",
                    params: { book: slugify(n.book), chapter: String(n.chapter), ...(n.verse ? { verse: n.verse } : {}) },
                  })
                }
              >
                <Text className="font-sans text-xs font-semibold text-primary">
                  {n.book} {n.chapter}
                  {n.verse ? `:${n.verse}` : " · chapter note"}
                </Text>
              </Pressable>
              <Pressable onPress={() => remove(n.id)} className="-m-2.5 h-11 w-11 shrink-0 items-center justify-center active:scale-90" hitSlop={4}>
                <Trash2 size={16} color={colors.mutedForeground} />
              </Pressable>
            </View>
            {isEditing ? (
              <View className="mt-2">
                <TextInput
                  value={draft}
                  onChangeText={setDraft}
                  multiline
                  numberOfLines={3}
                  className="rounded-xl border border-border bg-background/40 p-3 font-sans text-base text-foreground"
                  style={{ textAlignVertical: "top" }}
                />
                <View className="mt-2 flex-row gap-2">
                  <Pressable
                    onPress={() => {
                      upsert(n.book, n.chapter, n.verse, draft);
                      setEditing(null);
                    }}
                    className="overflow-hidden rounded-full"
                  >
                    <DivineGradient style={{ paddingHorizontal: 16, paddingVertical: 6 }}>
                      <Text className="font-sans text-xs font-medium text-primary-foreground">Save</Text>
                    </DivineGradient>
                  </Pressable>
                  <Pressable onPress={() => setEditing(null)} className="rounded-full border border-border px-4 py-1.5">
                    <Text className="font-sans text-xs text-foreground">Cancel</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable
                className="mt-2"
                onPress={() => {
                  setEditing(n.id);
                  setDraft(n.text);
                }}
              >
                <Text className="font-sans text-sm text-muted-foreground">{n.text}</Text>
              </Pressable>
            )}
          </GlassCard>
        );
      })}
    </View>
  );
}
