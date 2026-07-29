import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { loadBibleIndex, loadBook, useBookmarks, type BibleBookIndex, type BibleBook } from "@/lib/bible";

export default function BootCheck() {
  const [index, setIndex] = useState<BibleBookIndex[]>([]);
  const [genesis, setGenesis] = useState<BibleBook | null>(null);
  const { bookmarks, toggle, has } = useBookmarks();

  useEffect(() => {
    loadBibleIndex().then(setIndex);
    loadBook("genesis").then(setGenesis);
  }, []);

  const ref = { book: "Genesis", chapter: 1, verse: 1 };
  const v1 = genesis?.chapters[0]?.verses[0];

  return (
    <View className="flex-1 bg-background px-6 pt-16">
      <FadeUp>
        <Text className="font-serif text-3xl text-divine">Bible data check</Text>
        <Text className="mt-2 font-sans text-xs text-muted-foreground">
          {index.length} books indexed · Genesis loaded: {genesis ? "yes" : "no"}
        </Text>
      </FadeUp>

      <FadeUp delay={80}>
        <GlassCard style={{ marginTop: 24, padding: 20 }}>
          <Text className="font-serif text-base text-foreground">
            {v1 ? `Genesis 1:1 — "${v1.t}"` : "Loading..."}
          </Text>
          <Pressable
            onPress={() => toggle({ ...ref, text: v1?.t ?? "" })}
            className="mt-4 self-start rounded-full bg-primary px-4 py-2 active:scale-95"
          >
            <Text className="font-sans text-xs font-semibold text-primary-foreground">
              {has(ref) ? "Bookmarked ✓ (tap to remove)" : "Bookmark this verse"}
            </Text>
          </Pressable>
          <Text className="mt-2 font-sans text-xs text-muted-foreground">Total bookmarks: {bookmarks.length}</Text>
        </GlassCard>
      </FadeUp>
    </View>
  );
}
