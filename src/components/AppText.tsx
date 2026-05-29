import React from 'react';
import { Text, TextProps } from 'react-native';
import { useAccessibilityStore } from '../store/accessibility.store';
import { colors } from '../theme/colors';

type Props = TextProps & {
  size?: number;
  weight?: '400' | '500' | '600' | '700';
  muted?: boolean;
};

export function AppText({
  children,
  size = 16,
  weight = '400',
  muted = false,
  style,
  ...rest
}: Props) {
  const { fontScale, highContrast } = useAccessibilityStore();

  const palette = highContrast ? colors.highContrast : colors;

  return (
    <Text
      style={[
        {
          fontSize: size * fontScale,
          fontWeight: weight,
          color: muted ? palette.textMuted : palette.text,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}