import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { useAccessibilityStore } from '../store/accessibility.store';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { AppText } from './AppText';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'danger';
  style?: ViewStyle;
  loading?: boolean;
  disabled?: boolean;
};

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  style,
  loading = false,
  disabled = false,
}: Props) {
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;

  const isBlocked = loading || disabled;

  const backgroundColor =
    variant === 'primary'
      ? palette.primary
      : variant === 'danger'
      ? palette.danger
      : 'transparent';

  const borderColor = variant === 'outline' ? palette.border : backgroundColor;
  const textColor = variant === 'primary' ? '#fff' : palette.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={isBlocked}
      style={[
        styles.button,
        { backgroundColor, borderColor },
        isBlocked && { opacity: 0.5 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <AppText weight="700" style={{ color: textColor }}>
          {title}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: spacing.radius,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
  },
});
