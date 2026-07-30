import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { loadBook, type BibleBook } from "@/lib/bible";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { colors } from "@/lib/theme";

export default function ChapterListPage() {
  const { book } = useLocalSearchParams<{ book: string }>();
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
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <Link href="/bible" asChild>
          <Pressable className="flex-row items-center gap-1.5 self-start">
            <ArrowLeft size={16} color={colors.mutedForeground} />
            <Text className="font-sans text-sm text-muted-foreground">Books</Text>
          </Pressable>
        </Link>

        <Text className="mt-4 font-serif text-3xl text-foreground">{data?.name ?? "Loading…"}</Text>
        <Text className="mt-1 font-sans text-sm text-muted-foreground">{data ? `${data.chapters.length} chapters` : ""}</Text>
      </FadeUp>

      {error && <Text className="mt-6 font-sans text-sm text-destructive">{error}</Text>}

      {data && (
        <FadeUp delay={60}>
          <View className="mt-6 flex-row flex-wrap gap-2">
            {data.chapters.map((c) => (
              <Link key={c.n} href={{ pathname: "/bible/[book]/[chapter]", params: { book, chapter: String(c.n) } }} asChild>
                <Pressable style={{ width: "17%", aspectRatio: 1 }} className="active:scale-95">
                  <GlassCard style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                    <Text className="font-serif text-lg text-foreground">{c.n}</Text>
                  </GlassCard>
                </Pressable>
              </Link>
            ))}
          </View>
        </FadeUp>
      )}
    </ScrollView>
  );
}
