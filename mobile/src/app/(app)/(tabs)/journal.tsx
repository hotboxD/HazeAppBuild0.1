import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BookMarked, Plus } from 'lucide-react-native';
import { format } from 'date-fns';
import { ScreenHeader } from '@/components/ScreenHeader';
import { StarRating } from '@/components/StarRating';
import { StrainBadge } from '@/components/StrainBadge';
import { useJournalStore } from '@/lib/state/journal-store';
import { getStrainById } from '@/lib/data/strains';
import { theme } from '@/lib/theme';

export default function JournalScreen() {
  const router = useRouter();
  const entries = useJournalStore((s) => s.entries);
  const watchlistIds = useJournalStore((s) => s.watchlist);

  const watchlist = watchlistIds
    .map((id) => getStrainById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.bg }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.colors.bg }}>
        <ScreenHeader
          eyebrow="Private"
          title="Your Journal"
          subtitle={`${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} logged`}
        />
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}>
        {watchlist.length > 0 ? (
          <>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.bodyMedium,
                fontSize: 10,
                letterSpacing: 2,
                marginBottom: 12,
                marginLeft: 20,
              }}>
              WANT TO TRY · {watchlist.length}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ flexGrow: 0 }}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}>
              {watchlist.map((s) => (
                <Pressable
                  key={s.id}
                  onPress={() => router.push(`/strain/${s.id}` as any)}
                  className="rounded-2xl overflow-hidden active:opacity-80"
                  style={{
                    width: 120,
                    height: 160,
                    borderWidth: 0.5,
                    borderColor: theme.colors.border,
                  }}>
                  <Image source={{ uri: s.image }} style={{ width: '100%', height: '100%' }} />
                  <LinearGradient
                    colors={['transparent', 'rgba(11,13,8,0.95)']}
                    style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 }}
                  />
                  <Text
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      right: 10,
                      color: theme.colors.text,
                      fontFamily: theme.font.display,
                      fontSize: 14,
                    }}
                    numberOfLines={2}>
                    {s.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}

        <Text
          style={{
            color: theme.colors.textMuted,
            fontFamily: theme.font.bodyMedium,
            fontSize: 10,
            letterSpacing: 2,
            marginTop: 28,
            marginBottom: 12,
            marginLeft: 20,
          }}>
          YOUR LOGS
        </Text>

        {entries.length === 0 ? (
          <View className="mx-5 items-center rounded-3xl py-12 px-6"
            style={{
              backgroundColor: theme.colors.surface,
              borderWidth: 0.5,
              borderColor: theme.colors.border,
            }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: 'rgba(212,165,116,0.15)',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <BookMarked size={24} color={theme.colors.amber} strokeWidth={1.75} />
            </View>
            <Text
              style={{
                color: theme.colors.text,
                fontFamily: theme.font.display,
                fontSize: 22,
                marginTop: 14,
                textAlign: 'center',
              }}>
              Nothing logged yet
            </Text>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.displayItalic,
                fontSize: 14,
                marginTop: 6,
                textAlign: 'center',
                lineHeight: 20,
              }}>
              Log your first strain to start building your private archive.
            </Text>
            <Pressable
              testID="journal-empty-log"
              onPress={() => router.push('/log' as any)}
              className="mt-6 flex-row items-center active:opacity-80"
              style={{
                backgroundColor: theme.colors.amber,
                paddingHorizontal: 18,
                paddingVertical: 11,
                borderRadius: 100,
                gap: 6,
              }}>
              <Plus size={16} color={theme.colors.bg} strokeWidth={2.5} />
              <Text
                style={{
                  color: theme.colors.bg,
                  fontFamily: theme.font.bodyBold,
                  fontSize: 13,
                  letterSpacing: 0.3,
                }}>
                Log a strain
              </Text>
            </Pressable>
          </View>
        ) : (
          <View className="px-5" style={{ gap: 12 }}>
            {entries.map((e) => {
              const strain = getStrainById(e.strainId);
              if (!strain) return null;
              return (
                <Pressable
                  key={e.id}
                  onPress={() => router.push(`/strain/${strain.id}` as any)}
                  className="rounded-2xl overflow-hidden active:opacity-90 flex-row"
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderWidth: 0.5,
                    borderColor: theme.colors.border,
                  }}>
                  <Image
                    source={{ uri: strain.image }}
                    style={{ width: 90, height: 'auto' }}
                    contentFit="cover"
                  />
                  <View className="flex-1 p-4">
                    <Text
                      style={{
                        color: theme.colors.textFaint,
                        fontFamily: theme.font.bodyMedium,
                        fontSize: 10,
                        letterSpacing: 1.5,
                      }}>
                      {format(e.createdAt, 'MMM d · yyyy').toUpperCase()}
                    </Text>
                    <Text
                      style={{
                        color: theme.colors.text,
                        fontFamily: theme.font.display,
                        fontSize: 20,
                        marginTop: 3,
                      }}>
                      {strain.name}
                    </Text>
                    <View className="flex-row items-center mt-2" style={{ gap: 8 }}>
                      <StarRating value={e.rating} size={13} />
                      <StrainBadge type={strain.type} size="sm" />
                    </View>
                    {e.note ? (
                      <Text
                        style={{
                          color: theme.colors.textMuted,
                          fontFamily: theme.font.displayItalic,
                          fontSize: 13,
                          lineHeight: 18,
                          marginTop: 8,
                        }}
                        numberOfLines={2}>
                        &ldquo;{e.note}&rdquo;
                      </Text>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
