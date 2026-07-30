import { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, Share, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Link, router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import { File, Paths } from "expo-file-system";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Volume2,
  Square,
  Bookmark,
  BookmarkCheck,
  Copy,
  Share2,
  StickyNote,
  Palette,
  Type,
  Minus,
  Plus,
  X,
  Check,
  type LucideIcon,
} from "lucide-react-native";
import {
  loadBook,
  useBookmarks,
  useHighlights,
  useNotes,
  useReadingPos,
  useChaptersRead,
  useFontSize,
  HIGHLIGHT_COLORS,
  type BibleBook,
  type BibleChapter,
  type HighlightColor,
} from "@/lib/bible";
import { usePremium } from "@/lib/store";
import { toast } from "@/lib/toast";
import { colors, highlightSwatch } from "@/lib/theme";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";

const HIGHLIGHT_BG: Record<HighlightColor, string> = {
  yellow: "rgba(250,204,21,0.25)",
  blue: "rgba(56,189,248,0.25)",
  green: "rgba(52,211,153,0.25)",
  orange: "rgba(251,146,60,0.25)",
  purple: "rgba(232,121,249,0.25)",
};

let audioModeConfigured = false;

export default function ReaderPage() {
  const { book, chapter, verse: verseParam } = useLocalSearchParams<{ book: string; chapter: string; verse?: string }>();
  const hashVerse = verseParam ? Number(verseParam) : undefined;
  const chapterNum = parseInt(chapter, 10);
  const insets = useSafeAreaInsets();

  const [data, setData] = useState<BibleBook | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    loadBook(book)
      .then((d) => !cancelled && setData(d))
      .catch(() => !cancelled && setError("Book not available"));
    return () => {
      cancelled = true;
    };
  }, [book]);

  const ch: BibleChapter | undefined = useMemo(() => data?.chapters.find((c) => c.n === chapterNum), [data, chapterNum]);
  const maxChapter = data?.chapters.length ?? 1;
  const bookName = data?.name ?? "";

  const { save } = useReadingPos();
  const { mark } = useChaptersRead();
  useEffect(() => {
    if (bookName && ch) {
      save({ book: bookName, slug: book, chapter: chapterNum, verse: hashVerse ?? 1 });
      mark(bookName, chapterNum);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookName, chapterNum]);

  const scrollRef = useRef<ScrollView>(null);
  const verseOffsets = useRef<Map<number, number>>(new Map());
  useEffect(() => {
    if (!hashVerse || !ch) return;
    const t = setTimeout(() => {
      const y = verseOffsets.current.get(hashVerse);
      if (y != null) scrollRef.current?.scrollTo({ y: Math.max(0, y - 100), animated: true });
    }, 300);
    return () => clearTimeout(t);
  }, [hashVerse, ch]);

  const { size, inc, dec } = useFontSize();
  const [fontMenu, setFontMenu] = useState(false);

  const [speaking, setSpeaking] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const playerRef = useRef<AudioPlayer | null>(null);
  const fileRef = useRef<File | null>(null);

  const stopAudio = () => {
    try {
      playerRef.current?.remove();
    } catch {}
    playerRef.current = null;
    if (fileRef.current) {
      try {
        fileRef.current.delete();
      } catch {}
      fileRef.current = null;
    }
    setSpeaking(false);
    setLoadingAudio(false);
  };

  const { isPremium } = usePremium();
  const [paywall, setPaywall] = useState<null | "audio" | "highlight">(null);

  const toggleListen = async () => {
    if (!ch || !bookName) return;
    if (!isPremium) {
      setPaywall("audio");
      return;
    }
    if (speaking || loadingAudio) {
      stopAudio();
      return;
    }
    const spoken = ch.verses.map((v) => `Verse ${v.n}.  ${v.t}`).join("  \n\n");
    const reference = `${bookName} chapter ${chapterNum}`;

    setLoadingAudio(true);
    try {
      if (!audioModeConfigured) {
        await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
        audioModeConfigured = true;
      }
      const { supabase } = await import("@/lib/supabase/client");
      const { data: ttsData, error: ttsError } = await supabase.functions.invoke<{ audio: string }>("tts", {
        body: { text: spoken, reference },
      });
      if (ttsError || !ttsData?.audio) throw ttsError ?? new Error("TTS failed");

      const file = new File(Paths.cache, `hm-chapter-tts-${Date.now()}.mp3`);
      file.create({ overwrite: true });
      file.write(ttsData.audio, { encoding: "base64" });
      fileRef.current = file;

      const player = createAudioPlayer(file.uri);
      playerRef.current = player;
      player.addListener("playbackStatusUpdate", (status) => {
        if (status.didJustFinish) stopAudio();
      });
      setLoadingAudio(false);
      setSpeaking(true);
      player.play();
    } catch {
      toast.error("Could not generate audio");
      stopAudio();
    }
  };

  useEffect(() => () => stopAudio(), []);
  useEffect(() => {
    stopAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book, chapterNum]);

  const [active, setActive] = useState<number | null>(null);
  const { has, toggle } = useBookmarks();
  const { get, set } = useHighlights();
  const { forRef, upsert, remove: removeNote } = useNotes();

  const [chapterNoteOpen, setChapterNoteOpen] = useState(false);
  const chapterNote = forRef({ book: bookName, chapter: chapterNum, verse: 0 });
  const [chapterDraft, setChapterDraft] = useState("");
  useEffect(() => {
    setChapterDraft(chapterNote?.text ?? "");
  }, [chapterNote?.id]);

  const [noteFor, setNoteFor] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const openNote = (vn: number) => {
    const existing = forRef({ book: bookName, chapter: chapterNum, verse: vn });
    setNoteDraft(existing?.text ?? "");
    setNoteFor(vn);
    setActive(null);
  };

  const go = (c: number) => {
    stopAudio();
    router.replace({ pathname: "/bible/[book]/[chapter]", params: { book, chapter: String(c) } });
  };

  const copyVerse = async (v: { n: number; t: string }) => {
    const text = `"${v.t}" — ${bookName} ${chapterNum}:${v.n}`;
    await Clipboard.setStringAsync(text);
    toast.success("Verse copied");
    setActive(null);
  };

  const shareVerse = async (v: { n: number; t: string }) => {
    const text = `"${v.t}" — ${bookName} ${chapterNum}:${v.n}`;
    try {
      await Share.share({ message: text });
    } catch {}
    setActive(null);
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView ref={scrollRef} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
        <FadeUp delay={0}>
          <View className="flex-row items-center justify-between">
            <Link href={{ pathname: "/bible/[book]", params: { book } }} asChild>
              <Pressable className="flex-row items-center gap-1.5">
                <ArrowLeft size={16} color={colors.mutedForeground} />
                <Text className="font-sans text-sm text-muted-foreground">Chapters</Text>
              </Pressable>
            </Link>
            <View className="flex-row items-center gap-2">
              <Pressable
                onPress={() => setFontMenu((s) => !s)}
                className="h-11 w-11 items-center justify-center rounded-full border border-border bg-background/40 active:scale-90"
              >
                <Type size={14} color={colors.foreground} />
              </Pressable>
              <Pressable
                onPress={() => setChapterNoteOpen(true)}
                className="h-11 w-11 items-center justify-center rounded-full border border-border bg-background/40 active:scale-90"
              >
                <StickyNote size={14} color={colors.foreground} />
              </Pressable>
              <Pressable
                onPress={toggleListen}
                disabled={!ch}
                className="h-11 w-11 items-center justify-center rounded-full border border-border bg-background/40 active:scale-90"
                style={{ opacity: ch ? 1 : 0.4 }}
              >
                {loadingAudio ? (
                  <ActivityIndicator size="small" color={colors.foreground} />
                ) : speaking ? (
                  <Square size={14} color={colors.foreground} fill={colors.foreground} />
                ) : (
                  <Volume2 size={14} color={colors.foreground} />
                )}
              </Pressable>
            </View>
          </View>
        </FadeUp>

        {fontMenu && (
          <View className="mt-3 flex-row items-center justify-end gap-2 rounded-xl border border-border bg-background/60 px-3 py-2">
            <Text className="font-sans text-xs text-muted-foreground">Font</Text>
            <Pressable onPress={dec} className="h-9 w-9 items-center justify-center rounded-full border border-border active:scale-90">
              <Minus size={12} color={colors.foreground} />
            </Pressable>
            <Text className="w-6 text-center font-sans text-xs text-foreground">{size}</Text>
            <Pressable onPress={inc} className="h-9 w-9 items-center justify-center rounded-full border border-border active:scale-90">
              <Plus size={12} color={colors.foreground} />
            </Pressable>
          </View>
        )}

        <Text className="mt-4 font-serif text-3xl text-foreground">{bookName || "Loading…"}</Text>
        <Text className="mt-1 font-sans text-sm text-muted-foreground">{ch ? `Chapter ${ch.n}` : ""}</Text>

        {error && <Text className="mt-6 font-sans text-sm text-destructive">{error}</Text>}

        <View className="mt-6" style={{ gap: 12 }}>
          {!ch && !error && <Text className="font-sans text-sm text-muted-foreground">Loading the Word…</Text>}
          {ch?.verses.map((v) => {
            const ref = { book: bookName, chapter: chapterNum, verse: v.n };
            const hl = get(ref);
            const bookmarked = has(ref);
            const note = forRef(ref);
            const isActive = active === v.n;
            return (
              <View
                key={v.n}
                onLayout={(e) => verseOffsets.current.set(v.n, e.nativeEvent.layout.y)}
              >
                <Pressable
                  onPress={() => setActive(isActive ? null : v.n)}
                  className={`rounded-lg px-2 py-1 ${isActive ? "border border-primary/40" : ""}`}
                  style={{ backgroundColor: hl ? HIGHLIGHT_BG[hl] : "transparent" }}
                >
                  <Text className="font-serif text-foreground" style={{ fontSize: size, lineHeight: size * 1.75 }}>
                    <Text style={{ fontSize: size * 0.65, color: colors.primary }}>{v.n} </Text>
                    {v.t}
                    {bookmarked && "  ✓"}
                    {note ? "  📝" : ""}
                  </Text>
                </Pressable>

                {isActive && (
                  <View className="mt-2 rounded-xl border border-border bg-background/70 p-2">
                    <View className="flex-row flex-wrap items-center gap-2">
                      <ActionBtn icon={Copy} label="Copy" onPress={() => copyVerse(v)} />
                      <ActionBtn icon={Share2} label="Share" onPress={() => shareVerse(v)} />
                      <ActionBtn
                        icon={bookmarked ? BookmarkCheck : Bookmark}
                        label={bookmarked ? "Saved" : "Save"}
                        onPress={() => {
                          toggle({ book: bookName, chapter: chapterNum, verse: v.n, text: v.t });
                          toast.success(bookmarked ? "Removed from saved" : "Verse saved");
                          setActive(null);
                        }}
                      />
                      <ActionBtn icon={StickyNote} label="Note" onPress={() => openNote(v.n)} />
                    </View>
                    <View className="mt-2 flex-row items-center gap-2 border-t border-border pt-2">
                      <Palette size={14} color={colors.mutedForeground} />
                      {HIGHLIGHT_COLORS.map((c) => (
                        <Pressable
                          key={c}
                          onPress={() => {
                            if (!isPremium) {
                              setPaywall("highlight");
                              setActive(null);
                              return;
                            }
                            set(ref, hl === c ? null : c);
                            setActive(null);
                          }}
                          className="h-9 w-9 items-center justify-center active:scale-90"
                        >
                          <View
                            className="h-6 w-6 rounded-full border-2"
                            style={{ backgroundColor: highlightSwatch[c], borderColor: hl === c ? colors.primary : "transparent" }}
                          />
                        </Pressable>
                      ))}
                      {hl && (
                        <Pressable
                          onPress={() => {
                            set(ref, null);
                            setActive(null);
                          }}
                          className="ml-auto -m-1.5 h-9 w-9 items-center justify-center active:scale-90"
                        >
                          <X size={16} color={colors.mutedForeground} />
                        </Pressable>
                      )}
                    </View>
                  </View>
                )}

                {noteFor === v.n && (
                  <View className="mt-2 rounded-xl border border-border bg-background/70 p-3">
                    <TextInput
                      value={noteDraft}
                      onChangeText={setNoteDraft}
                      multiline
                      numberOfLines={3}
                      placeholder={`Note on ${bookName} ${chapterNum}:${v.n}`}
                      placeholderTextColor="rgba(190,182,169,0.6)"
                      autoFocus
                      className="rounded-lg border border-border bg-background/40 p-2 font-sans text-base text-foreground"
                      style={{ textAlignVertical: "top" }}
                    />
                    <View className="mt-2 flex-row gap-2">
                      <Pressable
                        onPress={() => {
                          if (noteDraft.trim()) {
                            upsert(bookName, chapterNum, v.n, noteDraft.trim());
                            toast.success("Note saved");
                          }
                          setNoteFor(null);
                        }}
                        className="overflow-hidden rounded-full"
                      >
                        <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 16, paddingVertical: 6 }}>
                          <Check size={12} color={colors.primaryForeground} />
                          <Text className="font-sans text-xs font-medium text-primary-foreground">Save</Text>
                        </DivineGradient>
                      </Pressable>
                      {note && (
                        <Pressable
                          onPress={() => {
                            removeNote(note.id);
                            setNoteFor(null);
                            toast.success("Note deleted");
                          }}
                          className="rounded-full border border-border px-4 py-1.5"
                        >
                          <Text className="font-sans text-xs text-foreground">Delete</Text>
                        </Pressable>
                      )}
                      <Pressable onPress={() => setNoteFor(null)} className="ml-auto rounded-full border border-border px-4 py-1.5">
                        <Text className="font-sans text-xs text-foreground">Cancel</Text>
                      </Pressable>
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <FadeUp delay={0}>
          <View className="mt-8 flex-row items-center justify-between gap-3">
            <Pressable onPress={() => go(Math.max(1, chapterNum - 1))} disabled={chapterNum <= 1} style={{ opacity: chapterNum <= 1 ? 0.3 : 1 }}>
              <View className="flex-row items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2.5">
                <ChevronLeft size={16} color={colors.foreground} />
                <Text className="font-sans text-sm text-foreground">Prev</Text>
              </View>
            </Pressable>
            <Text className="font-sans text-xs text-muted-foreground">
              Chapter {chapterNum} / {maxChapter}
            </Text>
            <Pressable
              onPress={() => go(Math.min(maxChapter, chapterNum + 1))}
              disabled={chapterNum >= maxChapter}
              style={{ opacity: chapterNum >= maxChapter ? 0.3 : 1 }}
            >
              <View className="flex-row items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2.5">
                <Text className="font-sans text-sm text-foreground">Next</Text>
                <ChevronRight size={16} color={colors.foreground} />
              </View>
            </Pressable>
          </View>
        </FadeUp>
      </ScrollView>

      <Modal visible={chapterNoteOpen} transparent animationType="fade" onRequestClose={() => setChapterNoteOpen(false)}>
        <Pressable className="flex-1 justify-end bg-black/60" onPress={() => setChapterNoteOpen(false)}>
          <Pressable onPress={(e) => e.stopPropagation()}>
            <View
              className="max-h-[85%] rounded-t-3xl border border-border bg-background p-5"
              style={{ paddingBottom: Math.max(20, insets.bottom) }}
            >
              <View className="flex-row items-center justify-between">
                <Text className="font-serif text-lg text-foreground">Chapter note</Text>
                <Pressable onPress={() => setChapterNoteOpen(false)} className="-m-2.5 h-11 w-11 items-center justify-center active:scale-90">
                  <X size={16} color={colors.mutedForeground} />
                </Pressable>
              </View>
              <Text className="font-sans text-xs text-muted-foreground">
                {bookName} {chapterNum}
              </Text>
              <TextInput
                value={chapterDraft}
                onChangeText={setChapterDraft}
                multiline
                numberOfLines={5}
                autoFocus
                placeholder="Your reflections on this chapter…"
                placeholderTextColor="rgba(190,182,169,0.6)"
                className="mt-3 rounded-xl border border-border bg-background/40 p-3 font-sans text-base text-foreground"
                style={{ textAlignVertical: "top", minHeight: 120 }}
              />
              <View className="mt-3 flex-row gap-2">
                <Pressable
                  onPress={() => {
                    if (chapterDraft.trim()) {
                      upsert(bookName, chapterNum, 0, chapterDraft.trim());
                      toast.success("Chapter note saved");
                    }
                    setChapterNoteOpen(false);
                  }}
                  className="flex-1 overflow-hidden rounded-full"
                >
                  <DivineGradient style={{ alignItems: "center", paddingVertical: 10 }}>
                    <Text className="font-sans text-sm font-medium text-primary-foreground">Save</Text>
                  </DivineGradient>
                </Pressable>
                {chapterNote && (
                  <Pressable
                    onPress={() => {
                      removeNote(chapterNote.id);
                      setChapterNoteOpen(false);
                      toast.success("Note deleted");
                    }}
                    className="items-center rounded-full border border-border px-4 py-2.5"
                  >
                    <Text className="font-sans text-sm text-foreground">Delete</Text>
                  </Pressable>
                )}
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <PaywallSheet
        open={paywall !== null}
        onClose={() => setPaywall(null)}
        title={paywall === "audio" ? "Audio Bible is Premium" : "Highlights are Premium"}
        highlight={
          paywall === "audio"
            ? "Listen to any chapter with a warm, natural voice. Unlock with HeavenMade+."
            : "Save colorful highlights to every verse. Unlock with HeavenMade+."
        }
      />
    </View>
  );
}

function ActionBtn({ icon: Icon, label, onPress }: { icon: LucideIcon; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1.5">
      <Icon size={14} color={colors.foreground} />
      <Text className="font-sans text-xs text-foreground">{label}</Text>
    </Pressable>
  );
}
