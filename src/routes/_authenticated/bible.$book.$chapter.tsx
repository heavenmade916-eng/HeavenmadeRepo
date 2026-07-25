import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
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
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  loadBook,
  useBookmarks,
  useHighlights,
  useNotes,
  useReadingPos,
  useChaptersRead,
  useFontSize,
  HIGHLIGHT_COLORS,
  HIGHLIGHT_CLASS,
  type BibleBook,
  type BibleChapter,
  type HighlightColor,
} from "@/lib/bible";
import { usePremium } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";

type Search = { verse?: number };

export const Route = createFileRoute("/_authenticated/bible/$book/$chapter")({
  component: ReaderPage,
  validateSearch: (s: Record<string, unknown>): Search => ({
    verse: s.verse !== undefined ? Number(s.verse) || undefined : undefined,
  }),
});

function ReaderPage() {
  const { book, chapter } = Route.useParams();
  const { verse: hashVerse } = Route.useSearch();
  const navigate = useNavigate();
  const chapterNum = parseInt(chapter, 10);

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

  const ch: BibleChapter | undefined = useMemo(
    () => data?.chapters.find((c) => c.n === chapterNum),
    [data, chapterNum],
  );
  const maxChapter = data?.chapters.length ?? 1;
  const bookName = data?.name ?? "";

  // Persist last reading position
  const { save } = useReadingPos();
  const { mark } = useChaptersRead();
  useEffect(() => {
    if (bookName && ch) {
      save({ book: bookName, slug: book, chapter: chapterNum, verse: hashVerse ?? 1 });
      mark(bookName, chapterNum);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookName, chapterNum]);

  // Scroll to verse if provided
  useEffect(() => {
    if (!hashVerse || !ch) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`v-${hashVerse}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [hashVerse, ch]);

  // Font size
  const { size, inc, dec } = useFontSize();
  const [fontMenu, setFontMenu] = useState(false);

  // Audio — high-quality neural TTS via /api/tts (Lovable AI, openai/gpt-4o-mini-tts, voice: onyx)
  const [speaking, setSpeaking] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const stopAudio = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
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
    // Build spoken text with light natural pauses between verses.
    const spoken = ch.verses
      .map((v) => `Verse ${v.n}.  ${v.t}`)
      .join("  \n\n");
    const reference = `${bookName} chapter ${chapterNum}`;

    setLoadingAudio(true);
    const ac = new AbortController();
    abortRef.current = ac;
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spoken, reference }),
        signal: ac.signal,
      });
      if (!res.ok) throw new Error(await res.text().catch(() => "TTS failed"));
      const blob = await res.blob();
      if (ac.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      const audio = new Audio(url);
      audio.playbackRate = 1.0;
      audio.onended = () => stopAudio();
      audio.onerror = () => {
        toast.error("Playback error");
        stopAudio();
      };
      audioRef.current = audio;
      setLoadingAudio(false);
      setSpeaking(true);
      await audio.play();
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      toast.error("Could not generate audio");
      stopAudio();
    }
  };

  // Stop audio when leaving the chapter or unmounting.
  useEffect(() => () => stopAudio(), []);
  useEffect(() => {
    stopAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book, chapterNum]);

  // Verse actions
  const [active, setActive] = useState<number | null>(null);
  const { has, toggle } = useBookmarks();
  const { get, set } = useHighlights();
  const { forRef, upsert, remove: removeNote } = useNotes();

  // Chapter note
  const [chapterNoteOpen, setChapterNoteOpen] = useState(false);
  const chapterNote = forRef({ book: bookName, chapter: chapterNum, verse: 0 });
  const [chapterDraft, setChapterDraft] = useState("");
  useEffect(() => {
    setChapterDraft(chapterNote?.text ?? "");
  }, [chapterNote?.id]);

  // Per-verse note editing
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
    navigate({
      to: "/bible/$book/$chapter",
      params: { book, chapter: String(c) },
      search: {},
    });
  };

  const copyVerse = async (v: { n: number; t: string }) => {
    const text = `"${v.t}" — ${bookName} ${chapterNum}:${v.n}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Verse copied");
    } catch {
      toast.error("Could not copy");
    }
    setActive(null);
  };

  const shareVerse = async (v: { n: number; t: string }) => {
    const text = `"${v.t}" — ${bookName} ${chapterNum}:${v.n}`;
    if (navigator.share) {
      try {
        await navigator.share({ text, title: `${bookName} ${chapterNum}:${v.n}` });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Copied for sharing");
    }
    setActive(null);
  };

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <div className="fade-up flex items-center justify-between">
        <Link
          to="/bible/$book"
          params={{ book }}
          className="flex items-center gap-1 text-sm text-muted-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Chapters
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFontMenu((s) => !s)}
            className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 text-xs font-medium"
            aria-label="Font size"
          >
            <Type className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setChapterNoteOpen(true)}
            className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 text-xs font-medium"
            aria-label="Chapter note"
          >
            <StickyNote className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={toggleListen}
            disabled={!ch}
            className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 text-xs font-medium disabled:opacity-40"
          >
            {loadingAudio ? (
              <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : speaking ? (
              <Square className="h-3.5 w-3.5" fill="currentColor" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {fontMenu && (
        <div className="fade-up mt-3 flex items-center justify-end gap-2 rounded-xl border border-border bg-background/60 px-3 py-2">
          <span className="text-xs text-muted-foreground">Font</span>
          <button onClick={dec} className="rounded-full border border-border p-1.5"><Minus className="h-3 w-3" /></button>
          <span className="w-6 text-center text-xs">{size}</span>
          <button onClick={inc} className="rounded-full border border-border p-1.5"><Plus className="h-3 w-3" /></button>
        </div>
      )}

      <h1 className="fade-up mt-4 font-serif text-3xl">{bookName || "Loading…"}</h1>
      <p className="fade-up mt-1 text-sm text-muted-foreground">
        {ch ? `Chapter ${ch.n}` : ""}
      </p>

      {error && <p className="mt-6 text-sm text-destructive">{error}</p>}

      <div
        className="fade-up mt-6 space-y-3"
        style={{ animationDelay: "60ms", fontSize: `${size}px`, lineHeight: 1.75 }}
      >
        {!ch && !error && <p className="text-sm text-muted-foreground">Loading the Word…</p>}
        {ch?.verses.map((v) => {
          const ref = { book: bookName, chapter: chapterNum, verse: v.n };
          const hl = get(ref);
          const bookmarked = has(ref);
          const note = forRef(ref);
          return (
            <div key={v.n} id={`v-${v.n}`}>
              <p
                onClick={() => setActive(active === v.n ? null : v.n)}
                className={`cursor-pointer rounded-lg px-2 py-1 font-serif transition ${
                  hl ? HIGHLIGHT_CLASS[hl] : "hover:bg-muted/30"
                } ${active === v.n ? "ring-1 ring-primary/40" : ""}`}
              >
                <sup className="mr-1.5 text-xs text-primary">{v.n}</sup>
                {v.t}
                {bookmarked && (
                  <BookmarkCheck className="ml-1 inline h-3.5 w-3.5 align-baseline text-primary" />
                )}
                {note && (
                  <StickyNote className="ml-1 inline h-3.5 w-3.5 align-baseline text-amber-300" />
                )}
              </p>

              {active === v.n && (
                <div className="mt-2 rounded-xl border border-border bg-background/70 p-2 backdrop-blur">
                  <div className="flex flex-wrap items-center gap-2">
                    <ActionBtn icon={Copy} label="Copy" onClick={() => copyVerse(v)} />
                    <ActionBtn icon={Share2} label="Share" onClick={() => shareVerse(v)} />
                    <ActionBtn
                      icon={bookmarked ? BookmarkCheck : Bookmark}
                      label={bookmarked ? "Saved" : "Save"}
                      onClick={() => {
                        toggle({ book: bookName, chapter: chapterNum, verse: v.n, text: v.t });
                        toast.success(bookmarked ? "Removed from saved" : "Verse saved");
                        setActive(null);
                      }}
                    />
                    <ActionBtn icon={StickyNote} label="Note" onClick={() => openNote(v.n)} />
                  </div>
                  <div className="mt-2 flex items-center gap-2 border-t border-border pt-2">
                    <Palette className="h-3.5 w-3.5 text-muted-foreground" />
                    {HIGHLIGHT_COLORS.map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          if (!isPremium) {
                            setPaywall("highlight");
                            setActive(null);
                            return;
                          }
                          set(ref, hl === c ? null : c);
                          setActive(null);
                        }}
                        className={`h-6 w-6 rounded-full border-2 transition ${
                          hl === c ? "border-primary" : "border-transparent"
                        }`}
                        style={{ backgroundColor: swatch(c) }}
                        aria-label={`Highlight ${c}`}
                      />
                    ))}
                    {hl && (
                      <button
                        onClick={() => {
                          set(ref, null);
                          setActive(null);
                        }}
                        className="ml-auto rounded-full p-1 text-muted-foreground"
                        aria-label="Clear highlight"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {noteFor === v.n && (
                <div className="mt-2 rounded-xl border border-border bg-background/70 p-3">
                  <textarea
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    rows={3}
                    placeholder={`Note on ${bookName} ${chapterNum}:${v.n}`}
                    className="w-full rounded-lg border border-border bg-background/40 p-2 text-sm focus:border-primary focus:outline-none"
                    autoFocus
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => {
                        if (noteDraft.trim()) {
                          upsert(bookName, chapterNum, v.n, noteDraft.trim());
                          toast.success("Note saved");
                        }
                        setNoteFor(null);
                      }}
                      className="rounded-full bg-divine-gradient px-4 py-1.5 text-xs font-medium text-primary-foreground"
                    >
                      <Check className="mr-1 inline h-3 w-3" /> Save
                    </button>
                    {note && (
                      <button
                        onClick={() => {
                          removeNote(note.id);
                          setNoteFor(null);
                          toast.success("Note deleted");
                        }}
                        className="rounded-full border border-border px-4 py-1.5 text-xs"
                      >
                        Delete
                      </button>
                    )}
                    <button
                      onClick={() => setNoteFor(null)}
                      className="ml-auto rounded-full border border-border px-4 py-1.5 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="fade-up mt-8 flex items-center justify-between gap-3">
        <button
          onClick={() => go(Math.max(1, chapterNum - 1))}
          disabled={chapterNum <= 1}
          className="glass-card flex items-center gap-2 px-4 py-2.5 text-sm disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" /> Prev
        </button>
        <span className="text-xs text-muted-foreground">
          Chapter {chapterNum} / {maxChapter}
        </span>
        <button
          onClick={() => go(Math.min(maxChapter, chapterNum + 1))}
          disabled={chapterNum >= maxChapter}
          className="glass-card flex items-center gap-2 px-4 py-2.5 text-sm disabled:opacity-30"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {chapterNoteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setChapterNoteOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl border border-border bg-background p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="font-serif text-lg">Chapter note</p>
              <button onClick={() => setChapterNoteOpen(false)} className="p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              {bookName} {chapterNum}
            </p>
            <textarea
              value={chapterDraft}
              onChange={(e) => setChapterDraft(e.target.value)}
              rows={5}
              placeholder="Your reflections on this chapter…"
              className="mt-3 w-full rounded-xl border border-border bg-background/40 p-3 text-sm focus:border-primary focus:outline-none"
              autoFocus
            />
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  if (chapterDraft.trim()) {
                    upsert(bookName, chapterNum, 0, chapterDraft.trim());
                    toast.success("Chapter note saved");
                  }
                  setChapterNoteOpen(false);
                }}
                className="flex-1 rounded-full bg-divine-gradient px-4 py-2.5 text-sm font-medium text-primary-foreground"
              >
                Save
              </button>
              {chapterNote && (
                <button
                  onClick={() => {
                    removeNote(chapterNote.id);
                    setChapterNoteOpen(false);
                    toast.success("Note deleted");
                  }}
                  className="rounded-full border border-border px-4 py-2.5 text-sm"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>
      )}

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
    </div>
  );
}

function ActionBtn({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Copy;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1.5 text-xs"
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function swatch(c: HighlightColor) {
  return {
    yellow: "#fde047",
    blue: "#7dd3fc",
    green: "#6ee7b7",
    orange: "#fdba74",
    purple: "#f0abfc",
  }[c];
}
