import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, X } from 'lucide-react-native';
import { ScreenHeader } from '@/components/ScreenHeader';
import { StrainCard, StrainCardHorizontal } from '@/components/StrainCard';
import { STRAINS, StrainType } from '@/lib/data/strains';
import { theme } from '@/lib/theme';

const TYPES: Array<StrainType | 'All'> = ['All', 'Indica', 'Sativa', 'Hybrid'];

export default function DiscoverScreen() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<StrainType | 'All'>('All');

  const filtered = useMemo(() => {
    return STRAINS.filter((s) => {
      if (type !== 'All' && s.type !== type) return false;
      if (query.trim() && !s.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [query, type]);

  const topRated = [...STRAINS].sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.bg }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.colors.bg }}>
        <ScreenHeader eyebrow="Catalog" title="Discover" subtitle="Every flower tells a story." />

        <View className="px-5">
          <View
            className="flex-row items-center px-4 rounded-2xl"
            style={{
              backgroundColor: theme.colors.surface,
              borderWidth: 0.5,
              borderColor: theme.colors.border,
              height: 46,
            }}>
            <Search size={17} color={theme.colors.textFaint} strokeWidth={1.75} />
            <TextInput
              testID="discover-search"
              value={query}
              onChangeText={setQuery}
              placeholder="Search strains, terpenes…"
              placeholderTextColor={theme.colors.textFaint}
              style={{
                flex: 1,
                marginLeft: 10,
                color: theme.colors.text,
                fontFamily: theme.font.body,
                fontSize: 15,
                height: '100%',
              }}
            />
            {query ? (
              <Pressable onPress={() => setQuery('')} hitSlop={10}>
                <X size={16} color={theme.colors.textFaint} />
              </Pressable>
            ) : null}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flexGrow: 0, marginTop: 14 }}
            contentContainerStyle={{ gap: 8 }}>
            {TYPES.map((t) => {
              const active = type === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setType(t)}
                  className="px-4 active:opacity-80"
                  style={{
                    height: 34,
                    borderRadius: 17,
                    justifyContent: 'center',
                    backgroundColor: active ? theme.colors.amber : 'transparent',
                    borderWidth: 0.5,
                    borderColor: active ? theme.colors.amber : theme.colors.borderStrong,
                  }}>
                  <Text
                    style={{
                      color: active ? theme.colors.bg : theme.colors.textMuted,
                      fontFamily: theme.font.bodyMedium,
                      fontSize: 12,
                      letterSpacing: 0.5,
                    }}>
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 8 }}>
        {!query && type === 'All' ? (
          <>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.bodyMedium,
                fontSize: 10,
                letterSpacing: 2,
                marginTop: 16,
                marginBottom: 12,
                marginLeft: 20,
              }}>
              HIGHEST RATED
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ flexGrow: 0 }}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
              {topRated.map((s) => (
                <StrainCard key={s.id} strain={s} width={220} />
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
            marginTop: 24,
            marginBottom: 12,
            marginLeft: 20,
          }}>
          {query || type !== 'All' ? `${filtered.length} RESULTS` : 'ALL STRAINS'}
        </Text>

        <View className="px-5" style={{ gap: 10 }}>
          {filtered.map((s) => (
            <StrainCardHorizontal key={s.id} strain={s} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
