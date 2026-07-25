import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, Bookmark, StickyNote, BookOpen, X, Trash2, ChevronRight, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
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

export const Route = createFileRoute("/_authenticated/bible/")({
  component: BiblePage,
});

type Tab = "read" | "saved" | "notes";

function BiblePage() {
  const [tab, setTab] = useState<Tab>("read");
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<BibleBookIndex[]>([]);
  const { pos } = useReadingPos();
  const { percent, count } = useChaptersRead();

  useEffect(() => {
    loadBibleIndex().then(setIndex).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-md px-5 pt-12">
      <h1 className="fade-up text-3xl">The Word</h1>
      <p className="fade-up mt-1 text-sm text-muted-foreground">
        Search, highlight, and let it dwell richly.
      </p>

      {pos && tab === "read" && !q && (
        <Link
          to="/bible/$book/$chapter"
          params={{ book: pos.slug, chapter: String(pos.chapter) }}
          className="fade-up mt-5 flex items-center justify-between rounded-2xl border border-primary/30 bg-divine-gradient/10 p-4"
          style={{ animationDelay: "40ms" }}
        >
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-primary">Continue reading</p>
            <p className="mt-0.5 truncate font-serif text-lg">
              {pos.book} {pos.chapter}
            </p>
            <p className="text-xs text-muted-foreground">
              {percent}% complete · {count} chapter{count === 1 ? "" : "s"} read
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-primary" />
        </Link>
      )}

      <div className="fade-up relative mt-6" style={{ animationDelay: "60ms" }}>
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search book, verse, theme... (e.g. John 3:16, love)"
          className="w-full rounded-2xl border border-border bg-background/40 py-3.5 pl-11 pr-10 text-sm focus:border-primary focus:outline-none"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="fade-up mt-4 grid grid-cols-3 gap-2" style={{ animationDelay: "100ms" }}>
        <Tab3 icon={BookOpen} label="Read" active={tab === "read"} onClick={() => setTab("read")} />
        <Tab3 icon={Bookmark} label="Saved" active={tab === "saved"} onClick={() => setTab("saved")} />
        <Tab3 icon={StickyNote} label="Notes" active={tab === "notes"} onClick={() => setTab("notes")} />
      </div>

      <div className="fade-up mt-6" style={{ animationDelay: "140ms" }}>
        {q ? (
          <SearchResults q={q} index={index} />
        ) : tab === "read" ? (
          <BookList index={index} />
        ) : tab === "saved" ? (
          <SavedTab />
        ) : (
          <NotesTab />
        )}
      </div>
    </div>
  );
}

function Tab3({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof Search;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-medium transition ${
        active
          ? "border-primary bg-divine-gradient text-primary-foreground"
          : "border-border bg-background/30 text-muted-foreground"
      }`}
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function BookList({ index }: { index: BibleBookIndex[] }) {
  if (!index.length) return <p className="text-sm text-muted-foreground">Loading books…</p>;
  const ot = index.slice(0, 39);
  const nt = index.slice(39);
  return (
    <div className="space-y-6">
      <Section title="Old Testament" books={ot} />
      <Section title="New Testament" books={nt} />
    </div>
  );
}

function Section({ title, books }: { title: string; books: BibleBookIndex[] }) {
  return (
    <div>
      <p className="mb-2 text-[10px] uppercase tracking-wider text-primary">{title}</p>
      <div className="space-y-2">
        {books.map((b) => (
          <Link
            key={b.slug}
            to="/bible/$book"
            params={{ book: b.slug }}
            className="glass-card flex items-center justify-between p-4 transition active:scale-[0.98]"
          >
            <div>
              <p className="font-serif text-lg">{b.name}</p>
              <p className="text-xs text-muted-foreground">{b.chapters} chapters</p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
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
  const book = index.find(
    (b) => b.name.toLowerCase() === name || b.name.toLowerCase().startsWith(name),
  );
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
            out.push({
              book: b.name,
              slug: slugify(b.name),
              chapter: c.n,
              verse: v.n,
              text: v.t,
            });
            n++;
            if (n >= 300) return out;
          }
        }
      }
    }
    return out;
  }, [q, books, ref]);

  if (loading) return <p className="text-sm text-muted-foreground">Indexing Scripture…</p>;
  if (!hits.length) return <p className="text-sm text-muted-foreground">No matches found for "{q}".</p>;

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">{hits.length} result{hits.length === 1 ? "" : "s"}</p>
      {hits.map((h) => (
        <Link
          key={`${h.slug}-${h.chapter}-${h.verse}`}
          to="/bible/$book/$chapter"
          params={{ book: h.slug, chapter: String(h.chapter) }}
          search={{ verse: h.verse }}
          className="glass-card block p-4 active:scale-[0.99]"
        >
          <p className="text-xs font-semibold text-primary">
            {h.book} {h.chapter}:{h.verse}
          </p>
          <p className="mt-1 font-serif text-sm leading-relaxed">{h.text}</p>
        </Link>
      ))}
    </div>
  );
}

function SavedTab() {
  const { bookmarks, remove } = useBookmarks();
  if (!bookmarks.length)
    return (
      <p className="text-sm text-muted-foreground">
        No saved verses yet. Tap a verse while reading to save it.
      </p>
    );
  return (
    <div className="space-y-2">
      {bookmarks.map((b) => (
        <div key={`${b.book}-${b.chapter}-${b.verse}`} className="glass-card p-4">
          <div className="flex items-start justify-between gap-3">
            <Link
              to="/bible/$book/$chapter"
              params={{ book: slugify(b.book), chapter: String(b.chapter) }}
              search={{ verse: b.verse }}
              className="min-w-0 flex-1"
            >
              <p className="text-xs font-semibold text-primary">
                {b.book} {b.chapter}:{b.verse}
              </p>
              <p className="mt-1 font-serif text-sm leading-relaxed">{b.text}</p>
            </Link>
            <button
              onClick={() => remove({ book: b.book, chapter: b.chapter, verse: b.verse })}
              className="rounded-full p-1.5 text-muted-foreground hover:text-destructive"
              aria-label="Remove bookmark"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function NotesTab() {
  const { notes, remove, upsert } = useNotes();
  const navigate = useNavigate();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  if (!notes.length)
    return (
      <p className="text-sm text-muted-foreground">
        No notes yet. Tap a verse or use chapter notes while reading.
      </p>
    );

  return (
    <div className="space-y-2">
      {notes.map((n) => {
        const isEditing = editing === n.id;
        return (
          <div key={n.id} className="glass-card p-4">
            <div className="flex items-start justify-between gap-3">
              <button
                onClick={() =>
                  navigate({
                    to: "/bible/$book/$chapter",
                    params: { book: slugify(n.book), chapter: String(n.chapter) },
                    search: n.verse ? { verse: n.verse } : {},
                  })
                }
                className="min-w-0 flex-1 text-left"
              >
                <p className="text-xs font-semibold text-primary">
                  {n.book} {n.chapter}
                  {n.verse ? `:${n.verse}` : " · chapter note"}
                </p>
              </button>
              <button
                onClick={() => remove(n.id)}
                className="rounded-full p-1.5 text-muted-foreground hover:text-destructive"
                aria-label="Delete note"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {isEditing ? (
              <div className="mt-2">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-border bg-background/40 p-3 text-sm focus:border-primary focus:outline-none"
                />
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => {
                      upsert(n.book, n.chapter, n.verse, draft);
                      setEditing(null);
                    }}
                    className="rounded-full bg-divine-gradient px-4 py-1.5 text-xs font-medium text-primary-foreground"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditing(null)}
                    className="rounded-full border border-border px-4 py-1.5 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => {
                  setEditing(n.id);
                  setDraft(n.text);
                }}
                className="mt-2 block w-full text-left text-sm text-muted-foreground"
              >
                {n.text}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}