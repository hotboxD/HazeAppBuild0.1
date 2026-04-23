import React from 'react';
import { View, Text } from 'react-native';
import { theme } from '@/lib/theme';

export const ScreenHeader = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) => {
  return (
    <View className="px-5 pt-3 pb-4">
      {eyebrow ? (
        <Text
          style={{
            color: theme.colors.amber,
            fontFamily: theme.font.bodyMedium,
            fontSize: 10,
            letterSpacing: 2,
            marginBottom: 6,
          }}>
          {eyebrow.toUpperCase()}
        </Text>
      ) : null}
      <Text
        style={{
          color: theme.colors.text,
          fontFamily: theme.font.display,
          fontSize: 34,
          lineHeight: 38,
        }}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={{
            color: theme.colors.textMuted,
            fontFamily: theme.font.displayItalic,
            fontSize: 15,
            marginTop: 4,
          }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
};
