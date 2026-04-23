import React from 'react';
import { View, Pressable } from 'react-native';
import { theme } from '@/lib/theme';
import Svg, { Path, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';

type StarRatingProps = {
  value: number;
  size?: number;
  color?: string;
  onChange?: (value: number) => void;
  allowHalf?: boolean;
  max?: number;
};

const StarIcon = ({ fill, size }: { fill: 'full' | 'half' | 'empty'; size: number }) => {
  const gradId = `star-${fill}-${size}`;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Defs>
        <SvgGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor={theme.colors.amberBright} />
          <Stop offset="50%" stopColor={theme.colors.amberBright} />
          <Stop offset="50%" stopColor="transparent" />
          <Stop offset="100%" stopColor="transparent" />
        </SvgGradient>
      </Defs>
      <Path
        d="M12 2.5 L14.85 8.9 L21.5 9.6 L16.5 14.2 L18 21 L12 17.5 L6 21 L7.5 14.2 L2.5 9.6 L9.15 8.9 Z"
        fill={fill === 'full' ? theme.colors.amberBright : fill === 'half' ? `url(#${gradId})` : 'transparent'}
        stroke={theme.colors.amberBright}
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export const StarRating = ({
  value,
  size = 18,
  onChange,
  max = 5,
}: StarRatingProps) => {
  const stars: Array<'full' | 'half' | 'empty'> = [];
  for (let i = 1; i <= max; i++) {
    if (value >= i) stars.push('full');
    else if (value >= i - 0.5) stars.push('half');
    else stars.push('empty');
  }

  if (!onChange) {
    return (
      <View className="flex-row" style={{ gap: 2 }}>
        {stars.map((fill, idx) => (
          <StarIcon key={idx} fill={fill} size={size} />
        ))}
      </View>
    );
  }

  return (
    <View className="flex-row" style={{ gap: 4 }}>
      {Array.from({ length: max }).map((_, idx) => {
        const starIndex = idx + 1;
        const fill =
          value >= starIndex ? 'full' : value >= starIndex - 0.5 ? 'half' : 'empty';
        return (
          <View key={idx} className="flex-row">
            <Pressable
              onPress={() => onChange(starIndex - 0.5)}
              hitSlop={4}
              style={{ width: size / 2 }}>
              <View style={{ overflow: 'hidden', width: size / 2 }}>
                <StarIcon fill={fill === 'empty' ? 'empty' : 'half'} size={size} />
              </View>
            </Pressable>
            <Pressable
              onPress={() => onChange(starIndex)}
              hitSlop={4}
              style={{ width: size / 2 }}>
              <View style={{ overflow: 'hidden', width: size / 2, alignItems: 'flex-end' }}>
                <View style={{ width: size, marginLeft: -size / 2 }}>
                  <StarIcon fill={fill === 'full' ? 'full' : 'empty'} size={size} />
                </View>
              </View>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
};
