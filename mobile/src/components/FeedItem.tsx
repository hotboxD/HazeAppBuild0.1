import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Heart, MessageCircle } from 'lucide-react-native';
import { formatDistanceToNow } from 'date-fns';
import { Review } from '@/lib/data/reviews';
import { getUserById } from '@/lib/data/users';
import { getStrainById } from '@/lib/data/strains';
import { theme } from '@/lib/theme';
import { StarRating } from './StarRating';
import { StrainBadge } from './StrainBadge';
import { useJournalStore } from '@/lib/state/journal-store';
import * as Haptics from 'expo-haptics';

export const FeedItem = ({ review }: { review: Review }) => {
  const router = useRouter();
  const user = getUserById(review.userId);
  const strain = getStrainById(review.strainId);
  const likedIds = useJournalStore((s) => s.likedReviewIds);
  const toggleLiked = useJournalStore((s) => s.toggleLikedReview);
  const isLiked = likedIds.includes(review.id);

  if (!user || !strain) return null;

  const onLike = () => {
    Haptics.selectionAsync();
    toggleLiked(review.id);
  };

  return (
    <View
      className="rounded-3xl overflow-hidden"
      style={{
        backgroundColor: theme.colors.surface,
        borderWidth: 0.5,
        borderColor: theme.colors.border,
      }}>
      <Pressable
        onPress={() => router.push(`/user/${user.id}` as any)}
        className="flex-row items-center px-4 pt-4 pb-3">
        <Image
          source={{ uri: user.avatar }}
          style={{ width: 32, height: 32, borderRadius: 16 }}
        />
        <View className="ml-2.5 flex-1">
          <Text
            style={{
              color: theme.colors.text,
              fontFamily: theme.font.bodyMedium,
              fontSize: 13,
            }}>
            {user.name}
          </Text>
          <Text
            style={{
              color: theme.colors.textFaint,
              fontFamily: theme.font.body,
              fontSize: 11,
            }}>
            @{user.handle} · {formatDistanceToNow(review.createdAt, { addSuffix: true })}
          </Text>
        </View>
      </Pressable>

      <Pressable
        onPress={() => router.push(`/strain/${strain.id}` as any)}
        className="flex-row px-4 pb-3">
        <Image
          source={{ uri: strain.image }}
          style={{ width: 68, height: 92, borderRadius: 12 }}
          contentFit="cover"
        />
        <View className="flex-1 ml-3 justify-center">
          <StrainBadge type={strain.type} size="sm" />
          <Text
            style={{
              color: theme.colors.text,
              fontFamily: theme.font.display,
              fontSize: 22,
              lineHeight: 26,
              marginTop: 4,
            }}
            numberOfLines={2}>
            {strain.name}
          </Text>
          <View className="mt-1.5">
            <StarRating value={review.rating} size={14} />
          </View>
        </View>
      </Pressable>

      <Text
        style={{
          color: theme.colors.cream,
          fontFamily: theme.font.displayItalic,
          fontSize: 15,
          lineHeight: 22,
          paddingHorizontal: 16,
          paddingBottom: 14,
        }}>
        &ldquo;{review.text}&rdquo;
      </Text>

      <View
        className="flex-row items-center px-4 py-3 border-t"
        style={{ borderColor: theme.colors.border, gap: 20 }}>
        <Pressable onPress={onLike} className="flex-row items-center active:opacity-60">
          <Heart
            size={16}
            color={isLiked ? '#E8598A' : theme.colors.textMuted}
            fill={isLiked ? '#E8598A' : 'transparent'}
            strokeWidth={1.75}
          />
          <Text
            style={{
              color: isLiked ? '#E8598A' : theme.colors.textMuted,
              fontFamily: theme.font.body,
              fontSize: 12,
              marginLeft: 5,
            }}>
            {(review.likes + (isLiked ? 1 : 0)).toLocaleString()}
          </Text>
        </Pressable>
        <Pressable className="flex-row items-center active:opacity-60">
          <MessageCircle size={16} color={theme.colors.textMuted} strokeWidth={1.75} />
          <Text
            style={{
              color: theme.colors.textMuted,
              fontFamily: theme.font.body,
              fontSize: 12,
              marginLeft: 5,
            }}>
            {review.comments}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
