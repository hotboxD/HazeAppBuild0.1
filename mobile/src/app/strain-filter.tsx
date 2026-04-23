import React, { useMemo } from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { STRAINS } from '@/lib/data/strains';
import { theme } from '@/lib/theme';
import { Image } from 'expo-image';
import { StarRating } from '@/components/StarRating';
import { StrainBadge } from '@/components/StrainBadge';

export default function StrainFilterScreen() {
  const { filterType, value } = useLocalSearchParams<{ filterType: string; value: string }>();
  const router = useRouter();

  const filtered = useMemo(() => {
    if (!filterType || !value) return STRAINS;
    switch (filterType) {
      case 'effect': return STRAINS.filter(s => s.effects.includes(value));
      case 'terpene': return STRAINS.filter(s => s.terpenes.includes(value));
      case 'flavor': return STRAINS.filter(s => s.flavors.includes(value));
      case 'type': return STRAINS.filter(s => s.type.toLowerCase() === value.toLowerCase());
      default: return STRAINS;
    }
  }, [filterType, value]);

  const typeColor = filterType === 'terpene' ? theme.colors.dusk : filterType === 'flavor' ? theme.colors.sage : theme.colors.amber;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      {/* STICKY HEADER */}
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.colors.bg, borderBottomWidth: 0.5, borderBottomColor: theme.colors.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 14, paddingTop: 8, gap: 14 }}>
          <Pressable
            onPress={() => router.back()}
            style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 0.5, borderColor: theme.colors.border }}>
            <ChevronLeft size={20} color={theme.colors.cream} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2 }}>
              {filterType?.toUpperCase() ?? 'FILTER'}
            </Text>
            <Text style={{ color: typeColor, fontFamily: theme.font.display, fontSize: 22, marginTop: 1 }}>
              {value}
            </Text>
          </View>
          <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 13 }}>
            {filtered.length} strains
          </Text>
        </View>
      </SafeAreaView>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/strain/${item.id}` as any)}
            style={{ backgroundColor: theme.colors.surface, borderRadius: 20, borderWidth: 0.5, borderColor: theme.colors.border, flexDirection: 'row', overflow: 'hidden' }}>
            <Image source={{ uri: item.image }} style={{ width: 80, height: 80 }} contentFit="cover" />
            <View style={{ flex: 1, padding: 12, justifyContent: 'center', gap: 4 }}>
              <StrainBadge type={item.type} size="sm" />
              <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 18 }}>{item.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <StarRating value={item.rating} size={11} />
                <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 12 }}>{item.rating.toFixed(1)}</Text>
                <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 12 }}>· {item.thc}% THC</Text>
              </View>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}
