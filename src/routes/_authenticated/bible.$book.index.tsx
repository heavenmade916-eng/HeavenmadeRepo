import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { loadBook, type BibleBook } from "@/lib/bible";

export const Route = createFileRoute("/_authenticated/bible/$book/")({
  component: ChapterListPage,
});

function ChapterListPage() {
  const { book } = Route.useParams();
  const [data, setData] = useState<BibleBook | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(null);
    loadBook(book)
      .then((d) => !cancelled && setData(d))
      .catch(() => !cancelled && setError("Book not found"));
    return () => {
      cancelled = true;
    };
  }, [book]);

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <div className="fade-up flex items-center justify-between">
        <Link to="/bible" className="flex items-center gap-1 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Books
        </Link>
      </div>

      <h1 className="fade-up mt-4 font-serif text-3xl">{data?.name ?? "Loading…"}</h1>
      <p className="fade-up mt-1 text-sm text-muted-foreground">
        {data ? `${data.chapters.length} chapters` : ""}
      </p>

      {error && <p className="mt-6 text-sm text-destructive">{error}</p>}

      {data && (
        <div
          className="fade-up mt-6 grid grid-cols-5 gap-2"
          style={{ animationDelay: "60ms" }}
        >
          {data.chapters.map((c) => (
            <Link
              key={c.n}
              to="/bible/$book/$chapter"
              params={{ book, chapter: String(c.n) }}
              className="glass-card flex aspect-square items-center justify-center font-serif text-lg transition active:scale-95"
            >
              {c.n}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}