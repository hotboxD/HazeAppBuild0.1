import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { Clock, ExternalLink } from "lucide-react-native";
import { useRouter } from "expo-router";
import { api } from "@/lib/api/api";
import { theme } from "@/lib/theme";

type Article = {
  id: string;
  title: string;
  description: string;
  source: string;
  category: "Policy" | "Science" | "Industry" | "Culture";
  publishedAt: string;
  image: string;
  url: string;
  readTime: number;
};

const CATEGORIES = ["All", "Policy", "Science", "Industry", "Culture"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const CATEGORY_COLORS: Record<string, string> = {
  Policy: "#7AA5D4",
  Science: theme.colors.sage,
  Industry: theme.colors.amber,
  Culture: theme.colors.dusk,
};

export default function NewsScreen() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const router = useRouter();

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["news", activeCategory],
    queryFn: () =>
      api.get<Article[]>(`/api/news${activeCategory !== "All" ? `?category=${activeCategory}` : ""}`),
    staleTime: 1000 * 60 * 10,
  });

  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <SafeAreaView edges={["top"]} style={{ backgroundColor: theme.colors.bg }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 }}>
          <Text
            style={{
              color: theme.colors.amber,
              fontFamily: theme.font.bodyMedium,
              fontSize: 10,
              letterSpacing: 3,
              marginBottom: 6,
            }}>
            HAZE
          </Text>
          <Text
            style={{
              color: theme.colors.text,
              fontFamily: theme.font.display,
              fontSize: 34,
              lineHeight: 38,
            }}>
            The Dispatch
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flexGrow: 0, marginTop: 14 }}
            contentContainerStyle={{ gap: 8 }}>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const accent = cat !== "All" ? CATEGORY_COLORS[cat] : theme.colors.text;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setActiveCategory(cat)}
                  style={{
                    height: 32,
                    paddingHorizontal: 14,
                    borderRadius: 16,
                    justifyContent: "center",
                    backgroundColor: active
                      ? cat !== "All"
                        ? `${CATEGORY_COLORS[cat]}22`
                        : theme.colors.surface
                      : "transparent",
                    borderWidth: 0.5,
                    borderColor: active
                      ? cat !== "All"
                        ? CATEGORY_COLORS[cat]
                        : theme.colors.borderStrong
                      : theme.colors.border,
                  }}>
                  <Text
                    style={{
                      color: active ? accent : theme.colors.textFaint,
                      fontFamily: theme.font.bodyMedium,
                      fontSize: 12,
                    }}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </SafeAreaView>

      {isLoading ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator color={theme.colors.amber} />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20, gap: 14 }}>
          {featured ? <FeaturedCard article={featured} onPress={() => router.push(`/news-article?id=${featured.id}` as any)} /> : null}
          {rest.map((a) => (
            <ArticleCard key={a.id} article={a} onPress={() => router.push(`/news-article?id=${a.id}` as any)} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const FeaturedCard = ({ article, onPress }: { article: Article; onPress: () => void }) => {
  const catColor = CATEGORY_COLORS[article.category] ?? theme.colors.amber;
  return (
    <Pressable
      onPress={onPress}
      className="active:opacity-90 overflow-hidden rounded-3xl"
      style={{
        height: 340,
        borderWidth: 0.5,
        borderColor: theme.colors.border,
      }}>
      <Image source={{ uri: article.image }} style={{ width: "100%", height: "100%" }} contentFit="cover" />
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}>
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: 20,
            paddingTop: 80,
            backgroundColor: "rgba(11,13,8,0.72)",
          }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginBottom: 8,
            }}>
            <CategoryPill category={article.category} color={catColor} />
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.body,
                fontSize: 11,
              }}>
              {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
            </Text>
          </View>
          <Text
            style={{
              color: theme.colors.text,
              fontFamily: theme.font.displayBold,
              fontSize: 24,
              lineHeight: 30,
            }}
            numberOfLines={3}>
            {article.title}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8, gap: 6 }}>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.bodyMedium,
                fontSize: 11,
              }}>
              {article.source}
            </Text>
            <Text style={{ color: theme.colors.textFaint, fontSize: 11 }}>·</Text>
            <Clock size={11} color={theme.colors.textFaint} strokeWidth={1.75} />
            <Text
              style={{
                color: theme.colors.textFaint,
                fontFamily: theme.font.body,
                fontSize: 11,
              }}>
              {article.readTime} min read
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const ArticleCard = ({ article, onPress }: { article: Article; onPress: () => void }) => {
  const catColor = CATEGORY_COLORS[article.category] ?? theme.colors.amber;
  return (
    <Pressable
      onPress={onPress}
      className="active:opacity-80"
      style={{
        flexDirection: "row",
        backgroundColor: theme.colors.surface,
        borderRadius: 20,
        overflow: "hidden",
        borderWidth: 0.5,
        borderColor: theme.colors.border,
      }}>
      <Image
        source={{ uri: article.image }}
        style={{ width: 100, minHeight: 110 }}
        contentFit="cover"
      />
      <View style={{ flex: 1, padding: 14, justifyContent: "space-between" }}>
        <View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <CategoryPill category={article.category} color={catColor} small />
          </View>
          <Text
            style={{
              color: theme.colors.text,
              fontFamily: theme.font.display,
              fontSize: 16,
              lineHeight: 21,
            }}
            numberOfLines={3}>
            {article.title}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8, gap: 6 }}>
          <Text
            style={{
              color: theme.colors.textMuted,
              fontFamily: theme.font.body,
              fontSize: 10,
            }}>
            {article.source}
          </Text>
          <Text style={{ color: theme.colors.textFaint }}>·</Text>
          <Clock size={10} color={theme.colors.textFaint} strokeWidth={1.75} />
          <Text
            style={{
              color: theme.colors.textFaint,
              fontFamily: theme.font.body,
              fontSize: 10,
            }}>
            {article.readTime}m
          </Text>
          <View style={{ flex: 1 }} />
          <ExternalLink size={13} color={theme.colors.textFaint} strokeWidth={1.75} />
        </View>
      </View>
    </Pressable>
  );
};

const CategoryPill = ({
  category,
  color,
  small,
}: {
  category: string;
  color: string;
  small?: boolean;
}) => (
  <View
    style={{
      paddingHorizontal: small ? 8 : 10,
      paddingVertical: small ? 2 : 3,
      borderRadius: 10,
      backgroundColor: `${color}22`,
      borderWidth: 0.5,
      borderColor: `${color}66`,
    }}>
    <Text
      style={{
        color,
        fontFamily: theme.font.bodyMedium,
        fontSize: small ? 9 : 10,
        letterSpacing: 0.8,
      }}>
      {category.toUpperCase()}
    </Text>
  </View>
);
