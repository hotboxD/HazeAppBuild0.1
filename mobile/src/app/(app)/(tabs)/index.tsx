import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Plus, TrendingUp, Flame, Star, Lightbulb, X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useQuery } from '@tanstack/react-query';
import { FeedItem } from '@/components/FeedItem';
import { DBFeedItem } from '@/components/DBFeedItem';
import { StrainCard } from '@/components/StrainCard';
import { MOCK_REVIEWS } from '@/lib/data/reviews';
import { getFeaturedStrains, STRAINS } from '@/lib/data/strains';
import { api } from '@/lib/api/api';
import { theme } from '@/lib/theme';

type DBReview = {
  id: string; strainId: string; strainName: string; rating: number; text: string; createdAt: string;
  user: { id: string; name: string; image: string | null; handle: string | null };
};

export default function FeedScreen() {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const featured = getFeaturedStrains();
  const trending = STRAINS.slice(0, 6).sort((a, b) => b.reviewCount - a.reviewCount);

  const { data: dbReviews = [] } = useQuery({
    queryKey: ['reviews', 'feed'],
    queryFn: () => api.get<DBReview[]>('/api/reviews/feed'),
    staleTime: 1000 * 60 * 2,
  });

  const openMenu = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowMenu(true);
  };

  const goReview = () => {
    setShowMenu(false);
    router.push('/log' as any);
  };

  const goRecommend = () => {
    setShowMenu(false);
    router.push('/strain-recommend' as any);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.bg }}>
      {/* Action Sheet Modal */}
      <Modal visible={showMenu} transparent animationType="fade" onRequestClose={() => setShowMenu(false)}>
        <Pressable
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}
          onPress={() => setShowMenu(false)}>
          <Pressable onPress={() => null}>
            <SafeAreaView edges={['bottom']} style={{ backgroundColor: theme.colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 0.5, borderColor: theme.colors.border }}>
              <View style={{ padding: 20 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2 }}>
                    WHAT WOULD YOU LIKE TO DO?
                  </Text>
                  <Pressable onPress={() => setShowMenu(false)} style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: theme.colors.bgElev, alignItems: 'center', justifyContent: 'center' }}>
                    <X size={14} color={theme.colors.textMuted} strokeWidth={2} />
                  </Pressable>
                </View>
                <Pressable
                  testID="review-strain-button"
                  onPress={goReview}
                  style={{
                    flexDirection: 'row', alignItems: 'center', gap: 14,
                    backgroundColor: theme.colors.amber, borderRadius: 18,
                    padding: 18, marginBottom: 12,
                  }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(11,13,8,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                    <Star size={20} color={theme.colors.bg} strokeWidth={2} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: theme.colors.bg, fontFamily: theme.font.bodyBold, fontSize: 16 }}>Review a Strain</Text>
                    <Text style={{ color: 'rgba(11,13,8,0.6)', fontFamily: theme.font.body, fontSize: 13, marginTop: 2 }}>Log your experience with a strain</Text>
                  </View>
                </Pressable>
                <Pressable
                  testID="recommend-strain-button"
                  onPress={goRecommend}
                  style={{
                    flexDirection: 'row', alignItems: 'center', gap: 14,
                    backgroundColor: theme.colors.bgElev, borderRadius: 18,
                    padding: 18, borderWidth: 0.5, borderColor: theme.colors.border,
                  }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center' }}>
                    <Lightbulb size={20} color={theme.colors.sage} strokeWidth={2} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: theme.colors.text, fontFamily: theme.font.bodyBold, fontSize: 16 }}>Recommend a New Strain</Text>
                    <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.body, fontSize: 13, marginTop: 2 }}>Suggest a strain to add to our database</Text>
                  </View>
                </Pressable>
              </View>
            </SafeAreaView>
          </Pressable>
        </Pressable>
      </Modal>

      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.colors.bg }}>
        <View className="flex-row items-end justify-between px-5 pt-2">
          <View>
            <Text
              style={{
                color: theme.colors.amber,
                fontFamily: theme.font.bodyMedium,
                fontSize: 10,
                letterSpacing: 3,
              }}>
              HAZE
            </Text>
            <Text
              style={{
                color: theme.colors.text,
                fontFamily: theme.font.display,
                fontSize: 32,
                marginTop: 2,
              }}>
              The Field
            </Text>
          </View>
          <Pressable
            testID="log-button"
            onPress={openMenu}
            className="active:opacity-80"
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: theme.colors.amber,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Plus size={22} color={theme.colors.bg} strokeWidth={2.5} />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}>
        <HeroCarousel strains={featured} />

        <View className="flex-row items-center px-5 mt-8 mb-3" style={{ gap: 6 }}>
          <Flame size={14} color={theme.colors.amber} strokeWidth={2} />
          <Text
            style={{
              color: theme.colors.textMuted,
              fontFamily: theme.font.bodyMedium,
              fontSize: 11,
              letterSpacing: 2,
            }}>
            TRENDING NOW
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flexGrow: 0 }}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
          {trending.map((s) => (
            <StrainCard key={s.id} strain={s} width={170} />
          ))}
        </ScrollView>

        {dbReviews.length > 0 ? (
          <>
            <View className="flex-row items-center px-5 mt-8 mb-3" style={{ gap: 6 }}>
              <TrendingUp size={14} color={theme.colors.amber} strokeWidth={2} />
              <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 11, letterSpacing: 2 }}>
                LATEST REVIEWS
              </Text>
            </View>
            <View className="px-5" style={{ gap: 16 }}>
              {dbReviews.map((r) => (
                <DBFeedItem key={r.id} review={r} />
              ))}
            </View>
          </>
        ) : null}

        <View className="flex-row items-center px-5 mt-8 mb-3" style={{ gap: 6 }}>
          <TrendingUp size={14} color={theme.colors.sage} strokeWidth={2} />
          <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 11, letterSpacing: 2 }}>
            FROM THE COMMUNITY
          </Text>
        </View>

        <View className="px-5" style={{ gap: 16 }}>
          {MOCK_REVIEWS.map((r) => (
            <FeedItem key={r.id} review={r} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const HeroCarousel = ({ strains }: { strains: { id: string; name: string; type: string; image: string; description: string }[] }) => {
  const router = useRouter();
  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0, marginTop: 16 }}
      snapToInterval={330}
      decelerationRate="fast"
      contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}>
      {strains.map((s, i) => (
        <Pressable
          key={s.id}
          onPress={() => router.push(`/strain/${s.id}` as any)}
          className="active:opacity-90 rounded-3xl overflow-hidden"
          style={{
            width: 316,
            height: 380,
            borderWidth: 0.5,
            borderColor: theme.colors.border,
          }}>
          <Image
            source={{ uri: s.image }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          <LinearGradient
            colors={['rgba(11,13,8,0.2)', 'rgba(11,13,8,0.3)', 'rgba(11,13,8,0.97)']}
            locations={[0, 0.45, 1]}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />
          <View className="absolute top-5 left-5 right-5 flex-row items-center justify-between">
            <Text
              style={{
                color: theme.colors.cream,
                fontFamily: theme.font.bodyMedium,
                fontSize: 10,
                letterSpacing: 2,
              }}>
              FEATURED · 0{i + 1}
            </Text>
            <Text
              style={{
                color: theme.colors.cream,
                fontFamily: theme.font.bodyMedium,
                fontSize: 10,
                letterSpacing: 2,
              }}>
              {s.type.toUpperCase()}
            </Text>
          </View>
          <View className="absolute bottom-0 left-0 right-0 p-6">
            <Text
              style={{
                color: theme.colors.text,
                fontFamily: theme.font.display,
                fontSize: 34,
                lineHeight: 38,
              }}>
              {s.name}
            </Text>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.displayItalic,
                fontSize: 14,
                lineHeight: 20,
                marginTop: 6,
              }}
              numberOfLines={2}>
              {s.description}
            </Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
};
