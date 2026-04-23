import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Heart, MessageCircle } from 'lucide-react-native';
import { formatDistanceToNow } from 'date-fns';
import { getStrainById } from '@/lib/data/strains';
import { theme } from '@/lib/theme';
import { StarRating } from './StarRating';
import { StrainBadge } from './StrainBadge';
import * as Haptics from 'expo-haptics';

type DBReview = {
  id: string;
  strainId: string;
  strainName: string;
  rating: number;
  text: string;
  createdAt: string;
  user: { id: string; name: string; image: string | null; handle: string | null };
};

export const DBFeedItem = ({ review }: { review: DBReview }) => {
  const router = useRouter();
  const strain = getStrainById(review.strainId);
  const [liked, setLiked] = React.useState(false);

  const avatar =
    review.user.image ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(review.user.name)}&background=1A1C14&color=D4A574&size=200`;

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: theme.colors.amber + '55',
      }}>
      {/* Author row */}
      <Pressable
        onPress={() => router.push(`/user/${review.user.id}` as any)}
        style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
        <Image source={{ uri: avatar }} style={{ width: 32, height: 32, borderRadius: 16 }} />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={{ color: theme.colors.text, fontFamily: theme.font.bodyMedium, fontSize: 13 }}>
            {review.user.name}
          </Text>
          <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 11 }}>
            @{review.user.handle ?? review.user.name.toLowerCase().replace(/\s+/g, '')} ·{' '}
            {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
          </Text>
        </View>
        {/* "Community" badge to distinguish real reviews */}
        <View style={{
          paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10,
          backgroundColor: 'rgba(212,165,116,0.15)', borderWidth: 0.5, borderColor: theme.colors.amber + '66',
        }}>
          <Text style={{ color: theme.colors.amber, fontFamily: theme.font.bodyMedium, fontSize: 9, letterSpacing: 1 }}>
            NEW
          </Text>
        </View>
      </Pressable>

      {/* Strain row */}
      <Pressable
        onPress={() => router.push(`/strain/${review.strainId}` as any)}
        style={{ flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12 }}>
        {strain ? (
          <Image source={{ uri: strain.image }} style={{ width: 68, height: 92, borderRadius: 12 }} contentFit="cover" />
        ) : null}
        <View style={{ flex: 1, marginLeft: 12, justifyContent: 'center' }}>
          {strain ? <StrainBadge type={strain.type} size="sm" /> : null}
          <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 22, lineHeight: 26, marginTop: 4 }} numberOfLines={2}>
            {review.strainName}
          </Text>
          <View style={{ marginTop: 6 }}>
            <StarRating value={review.rating} size={14} />
          </View>
        </View>
      </Pressable>

      {review.text ? (
        <Text style={{
          color: theme.colors.cream, fontFamily: theme.font.displayItalic,
          fontSize: 15, lineHeight: 22, paddingHorizontal: 16, paddingBottom: 14,
        }}>
          &ldquo;{review.text}&rdquo;
        </Text>
      ) : null}

      <View style={{
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12,
        borderTopWidth: 0.5, borderTopColor: theme.colors.border, gap: 20,
      }}>
        <Pressable
          onPress={() => { Haptics.selectionAsync(); setLiked((v) => !v); }}
          style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Heart size={16} color={liked ? '#E8598A' : theme.colors.textMuted}
            fill={liked ? '#E8598A' : 'transparent'} strokeWidth={1.75} />
          <Text style={{ color: liked ? '#E8598A' : theme.colors.textMuted, fontFamily: theme.font.body, fontSize: 12, marginLeft: 5 }}>
            {liked ? 1 : 0}
          </Text>
        </Pressable>
        <Pressable style={{ flexDirection: 'row', alignItems: 'center' }}>
          <MessageCircle size={16} color={theme.colors.textMuted} strokeWidth={1.75} />
          <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.body, fontSize: 12, marginLeft: 5 }}>0</Text>
        </Pressable>
      </View>
    </View>
  );
};
