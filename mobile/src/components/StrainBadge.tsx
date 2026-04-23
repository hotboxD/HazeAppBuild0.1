import React from 'react';
import { View, Text } from 'react-native';
import { StrainType, TYPE_COLORS } from '@/lib/data/strains';
import { theme } from '@/lib/theme';

export const StrainBadge = ({ type, size = 'md' }: { type: StrainType; size?: 'sm' | 'md' }) => {
  const c = TYPE_COLORS[type];
  const pad = size === 'sm' ? 'px-1.5 py-0.5' : 'px-2 py-1';
  const fontSize = size === 'sm' ? 9 : 10;
  return (
    <View
      className={`self-start rounded-full border ${pad}`}
      style={{ backgroundColor: c.bg, borderColor: c.border }}>
      <Text
        style={{
          color: c.text,
          fontFamily: theme.font.bodyMedium,
          fontSize,
          letterSpacing: 1.2,
        }}>
        {type.toUpperCase()}
      </Text>
    </View>
  );
};
