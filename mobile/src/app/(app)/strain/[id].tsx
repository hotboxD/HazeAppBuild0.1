import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Bookmark, Check, Plus } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { formatDistanceToNow } from 'date-fns';
import { getStrainById } from '@/lib/data/strains';
import { getReviewsForStrain } from '@/lib/data/reviews';
import { getUserById } from '@/lib/data/users';
import { useJournalStore } from '@/lib/state/journal-store';
import { theme } from '@/lib/theme';
import { StarRating } from '@/components/StarRating';
import { StrainBadge } from '@/components/StrainBadge';

export default function StrainDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const strain = getStrainById(id ?? '');
  const watchlist = useJournalStore((s) => s.watchlist);
  const toggleWatch = useJournalStore((s) => s.toggleWatchlist);
  const hasLogged = useJournalStore((s) => (strain ? s.entries.some((e) => e.strainId === strain.id) : false));

  if (!strain) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: theme.colors.bg }}>
        <Text style={{ color: theme.colors.text }}>Strain not found.</Text>
      </View>
    );
  }

  const isWatched = watchlist.includes(strain.id);
  const reviews = getReviewsForStrain(strain.id);

  const onWatch = () => {
    Haptics.selectionAsync();
    toggleWatch(strain.id);
  };

  const onLog = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/log?strainId=${strain.id}` as any);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ height: 440 }}>
          <Image source={{ uri: strain.image }} style={{ width: '100%', height: '100%' }} />
          <LinearGradient
            colors={['rgba(11,13,8,0.5)', 'transparent', 'rgba(11,13,8,0.4)', theme.colors.bg]}
            locations={[0, 0.15, 0.6, 1]}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />

          <SafeAreaView edges={['top']} style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
            <View className="flex-row justify-between px-5 pt-2">
              <Pressable
                onPress={() => router.back()}
                className="active:opacity-70"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: 'rgba(11,13,8,0.5)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 0.5,
                  borderColor: theme.colors.border,
                }}>
                <ChevronLeft size={22} color={theme.colors.cream} />
              </Pressable>
              <Pressable
                onPress={onWatch}
                className="active:opacity-70"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: isWatched ? theme.colors.amber : 'rgba(11,13,8,0.5)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 0.5,
                  borderColor: isWatched ? theme.colors.amber : theme.colors.border,
                }}>
                <Bookmark
                  size={18}
                  color={isWatched ? theme.colors.bg : theme.colors.cream}
                  fill={isWatched ? theme.colors.bg : 'transparent'}
                  strokeWidth={1.75}
                />
              </Pressable>
            </View>
          </SafeAreaView>

          <View className="absolute bottom-0 left-0 right-0 px-5 pb-6">
            <StrainBadge type={strain.type} />
            <Text
              style={{
                color: theme.colors.text,
                fontFamily: theme.font.displayBold,
                fontSize: 44,
                lineHeight: 48,
                marginTop: 10,
              }}>
              {strain.name}
            </Text>
            <View className="flex-row items-center mt-3" style={{ gap: 10 }}>
              <StarRating value={strain.rating} size={16} />
              <Text
                style={{
                  color: theme.colors.cream,
                  fontFamily: theme.font.bodyMedium,
                  fontSize: 14,
                }}>
                {strain.rating.toFixed(1)}
              </Text>
              <Text
                style={{
                  color: theme.colors.textMuted,
                  fontFamily: theme.font.body,
                  fontSize: 13,
                }}>
                · {strain.reviewCount.toLocaleString()} logs
              </Text>
            </View>
          </View>
        </View>

        <View className="px-5 mt-6">
          <Text
            style={{
              color: theme.colors.cream,
              fontFamily: theme.font.displayItalic,
              fontSize: 17,
              lineHeight: 26,
            }}>
            {strain.description}
          </Text>
        </View>

        <View
          className="flex-row mx-5 mt-6 rounded-3xl"
          style={{
            backgroundColor: theme.colors.surface,
            borderWidth: 0.5,
            borderColor: theme.colors.border,
            paddingVertical: 16,
          }}>
          <Stat label="THC" value={`${strain.thc}%`} accent={theme.colors.amber} />
          <StatDivider />
          <Stat label="CBD" value={`${strain.cbd}%`} accent={theme.colors.sage} />
          <StatDivider />
          <Stat label="TYPE" value={strain.type} accent={theme.colors.cream} small />
        </View>

        <Section title="Effects">
          <View className="flex-row flex-wrap" style={{ gap: 8, paddingHorizontal: 20 }}>
            {strain.effects.map((e) => (
              <Chip key={e} label={e} />
            ))}
          </View>
        </Section>

        <Section title="Flavor Notes">
          <View className="flex-row flex-wrap" style={{ gap: 8, paddingHorizontal: 20 }}>
            {strain.flavors.map((f) => (
              <Chip key={f} label={f} variant="sage" />
            ))}
          </View>
        </Section>

        <Section title="Terpenes">
          <View className="flex-row flex-wrap" style={{ gap: 8, paddingHorizontal: 20 }}>
            {strain.terpenes.map((t) => (
              <Chip key={t} label={t} variant="dusk" />
            ))}
          </View>
        </Section>

        <Section title="Lineage">
          <View className="px-5">
            <View
              className="rounded-2xl px-4 py-3 flex-row items-center"
              style={{
                backgroundColor: theme.colors.surface,
                borderWidth: 0.5,
                borderColor: theme.colors.border,
                gap: 10,
              }}>
              {strain.lineage.map((parent, idx) => (
                <React.Fragment key={parent}>
                  <Text
                    style={{
                      color: theme.colors.text,
                      fontFamily: theme.font.displayItalic,
                      fontSize: 15,
                    }}>
                    {parent}
                  </Text>
                  {idx < strain.lineage.length - 1 ? (
                    <Text style={{ color: theme.colors.textFaint, fontSize: 12 }}>×</Text>
                  ) : null}
                </React.Fragment>
              ))}
            </View>
          </View>
        </Section>

        {reviews.length > 0 ? (
          <Section title={`Reviews · ${reviews.length}`}>
            <View className="px-5" style={{ gap: 12 }}>
              {reviews.map((r) => {
                const u = getUserById(r.userId);
                if (!u) return null;
                return (
                  <View
                    key={r.id}
                    className="rounded-2xl p-4"
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderWidth: 0.5,
                      borderColor: theme.colors.border,
                    }}>
                    <View className="flex-row items-center" style={{ gap: 10 }}>
                      <Image
                        source={{ uri: u.avatar }}
                        style={{ width: 28, height: 28, borderRadius: 14 }}
                      />
                      <View className="flex-1">
                        <Text
                          style={{
                            color: theme.colors.text,
                            fontFamily: theme.font.bodyMedium,
                            fontSize: 13,
                          }}>
                          {u.name}
                        </Text>
                        <Text
                          style={{
                            color: theme.colors.textFaint,
                            fontFamily: theme.font.body,
                            fontSize: 11,
                          }}>
                          {formatDistanceToNow(r.createdAt, { addSuffix: true })}
                        </Text>
                      </View>
                      <StarRating value={r.rating} size={13} />
                    </View>
                    <Text
                      style={{
                        color: theme.colors.cream,
                        fontFamily: theme.font.displayItalic,
                        fontSize: 14,
                        lineHeight: 20,
                        marginTop: 10,
                      }}>
                      &ldquo;{r.text}&rdquo;
                    </Text>
                  </View>
                );
              })}
            </View>
          </Section>
        ) : null}
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <View
          className="px-5 pt-3 pb-3"
          style={{
            backgroundColor: 'rgba(11,13,8,0.95)',
            borderTopWidth: 0.5,
            borderTopColor: theme.colors.border,
          }}>
          <Pressable
            testID="strain-log-cta"
            onPress={onLog}
            className="flex-row items-center justify-center active:opacity-85"
            style={{
              backgroundColor: hasLogged ? theme.colors.surface : theme.colors.amber,
              height: 54,
              borderRadius: 27,
              gap: 8,
              borderWidth: hasLogged ? 0.5 : 0,
              borderColor: theme.colors.border,
            }}>
            {hasLogged ? (
              <Check size={18} color={theme.colors.text} strokeWidth={2.25} />
            ) : (
              <Plus size={18} color={theme.colors.bg} strokeWidth={2.5} />
            )}
            <Text
              style={{
                color: hasLogged ? theme.colors.text : theme.colors.bg,
                fontFamily: theme.font.bodyBold,
                fontSize: 15,
                letterSpacing: 0.3,
              }}>
              {hasLogged ? 'Logged · Add another' : 'Log this strain'}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View className="mt-7">
    <Text
      style={{
        color: theme.colors.textMuted,
        fontFamily: theme.font.bodyMedium,
        fontSize: 10,
        letterSpacing: 2,
        marginBottom: 12,
        marginLeft: 20,
      }}>
      {title.toUpperCase()}
    </Text>
    {children}
  </View>
);

const Chip = ({ label, variant = 'amber' }: { label: string; variant?: 'amber' | 'sage' | 'dusk' }) => {
  const color =
    variant === 'sage' ? theme.colors.sage : variant === 'dusk' ? theme.colors.dusk : theme.colors.amber;
  return (
    <View
      className="rounded-full px-3.5 py-1.5"
      style={{
        backgroundColor: theme.colors.surface,
        borderWidth: 0.5,
        borderColor: theme.colors.border,
      }}>
      <Text
        style={{
          color,
          fontFamily: theme.font.bodyMedium,
          fontSize: 12,
        }}>
        {label}
      </Text>
    </View>
  );
};

const Stat = ({
  label,
  value,
  accent,
  small,
}: {
  label: string;
  value: string;
  accent: string;
  small?: boolean;
}) => (
  <View className="flex-1 items-center">
    <Text
      style={{
        color: accent,
        fontFamily: theme.font.display,
        fontSize: small ? 18 : 24,
      }}>
      {value}
    </Text>
    <Text
      style={{
        color: theme.colors.textMuted,
        fontFamily: theme.font.bodyMedium,
        fontSize: 9,
        letterSpacing: 1.5,
        marginTop: 3,
      }}>
      {label}
    </Text>
  </View>
);

const StatDivider = () => (
  <View style={{ width: 1, backgroundColor: theme.colors.border }} />
);
