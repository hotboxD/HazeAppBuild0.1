import React from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { useQuery } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import { api } from '@/lib/api/api';
import { theme } from '@/lib/theme';
import { LinearGradient } from 'expo-linear-gradient';

type NewsArticle = {
  id: string;
  title: string;
  description: string;
  content: string;
  source: string;
  category: string;
  publishedAt: string;
  image: string;
  readTime: number;
};

const CATEGORY_COLORS: Record<string, string> = {
  Policy: '#E8A87C',
  Science: '#9FB58A',
  Industry: '#D4A574',
  Culture: '#9A71B8',
};

export default function NewsArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const { data: article, isLoading } = useQuery({
    queryKey: ['news-article', id],
    queryFn: () => api.get<NewsArticle>(`/api/news/${id}`),
    enabled: !!id,
  });

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      {/* Sticky back button overlay */}
      <SafeAreaView edges={['top']} style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(11,13,8,0.7)',
              alignItems: 'center', justifyContent: 'center',
              borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.15)',
            }}>
            <ChevronLeft size={22} color={theme.colors.cream} />
          </Pressable>
        </View>
      </SafeAreaView>

      {isLoading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={theme.colors.amber} />
        </View>
      ) : article ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
          {/* Hero Image */}
          <View style={{ height: 280 }}>
            <Image source={{ uri: article.image }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
            <LinearGradient
              colors={['rgba(11,13,8,0.3)', 'transparent', theme.colors.bg]}
              locations={[0, 0.3, 1]}
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            />
          </View>

          <View style={{ paddingHorizontal: 22, marginTop: -20 }}>
            {/* Category + Meta */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <View style={{ backgroundColor: CATEGORY_COLORS[article.category] ?? theme.colors.amber, borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: theme.colors.bg, fontFamily: theme.font.bodyBold, fontSize: 11 }}>{article.category}</Text>
              </View>
              <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 12 }}>
                {article.source} · {article.readTime} min read · {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
              </Text>
            </View>

            {/* Title */}
            <Text style={{ color: theme.colors.text, fontFamily: theme.font.displayBold, fontSize: 26, lineHeight: 32, marginBottom: 14 }}>
              {article.title}
            </Text>

            {/* Description as lede */}
            <Text style={{ color: theme.colors.cream, fontFamily: theme.font.displayItalic, fontSize: 16, lineHeight: 25, marginBottom: 20, borderLeftWidth: 2, borderLeftColor: theme.colors.amber, paddingLeft: 14 }}>
              {article.description}
            </Text>

            {/* Full content */}
            <Text style={{ color: theme.colors.text, fontFamily: theme.font.body, fontSize: 15, lineHeight: 26 }}>
              {article.content}
            </Text>
          </View>
        </ScrollView>
      ) : null}
    </View>
  );
}
