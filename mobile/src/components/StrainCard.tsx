import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Strain } from '@/lib/data/strains';
import { theme } from '@/lib/theme';
import { StrainBadge } from './StrainBadge';
import { StarRating } from './StarRating';

export const StrainCard = ({ strain, width = 200 }: { strain: Strain; width?: number }) => {
  const router = useRouter();
  return (
    <Pressable
      testID={`strain-card-${strain.id}`}
      onPress={() => router.push(`/strain/${strain.id}` as any)}
      style={{ width }}
      className="active:opacity-80">
      <View
        className="rounded-3xl overflow-hidden"
        style={{
          backgroundColor: theme.colors.surface,
          borderWidth: 0.5,
          borderColor: theme.colors.border,
          height: width * 1.35,
        }}>
        <Image
          source={{ uri: strain.image }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={200}
        />
        <LinearGradient
          colors={['transparent', 'rgba(11,13,8,0.4)', 'rgba(11,13,8,0.95)']}
          locations={[0, 0.5, 1]}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 0 }}
        />
        <View className="absolute top-3 left-3">
          <StrainBadge type={strain.type} size="sm" />
        </View>
        <View className="absolute bottom-0 left-0 right-0 p-4">
          <Text
            style={{
              color: theme.colors.text,
              fontFamily: theme.font.display,
              fontSize: 20,
              lineHeight: 24,
            }}
            numberOfLines={2}>
            {strain.name}
          </Text>
          <View className="flex-row items-center mt-1.5" style={{ gap: 6 }}>
            <StarRating value={strain.rating} size={11} />
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.body,
                fontSize: 11,
              }}>
              {strain.rating.toFixed(1)}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export const StrainCardHorizontal = ({ strain }: { strain: Strain }) => {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push(`/strain/${strain.id}` as any)}
      className="flex-row active:opacity-80 rounded-2xl overflow-hidden"
      style={{
        backgroundColor: theme.colors.surface,
        borderWidth: 0.5,
        borderColor: theme.colors.border,
      }}>
      <Image
        source={{ uri: strain.image }}
        style={{ width: 84, height: 84 }}
        contentFit="cover"
      />
      <View className="flex-1 p-3 justify-center">
        <View className="flex-row items-center" style={{ gap: 6 }}>
          <StrainBadge type={strain.type} size="sm" />
          <Text
            style={{
              color: theme.colors.textFaint,
              fontFamily: theme.font.body,
              fontSize: 11,
            }}>
            {strain.thc}% THC
          </Text>
        </View>
        <Text
          style={{
            color: theme.colors.text,
            fontFamily: theme.font.display,
            fontSize: 17,
            marginTop: 2,
          }}
          numberOfLines={1}>
          {strain.name}
        </Text>
        <View className="flex-row items-center mt-1" style={{ gap: 6 }}>
          <StarRating value={strain.rating} size={10} />
          <Text
            style={{
              color: theme.colors.textMuted,
              fontFamily: theme.font.body,
              fontSize: 11,
            }}>
            {strain.rating.toFixed(1)} · {strain.reviewCount.toLocaleString()} logs
          </Text>
        </View>
      </View>
    </Pressable>
  );
};
