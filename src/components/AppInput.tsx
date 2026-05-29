import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { useAccessibilityStore } from '../store/accessibility.store';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { AppText } from './AppText';

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function AppInput({ label, error, style, ...rest }: Props) {
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;

  return (
    <View style={{ marginBottom: spacing.md }}>
      <AppText weight="600" style={{ marginBottom: spacing.xs }}>
        {label}
      </AppText>

      <TextInput
        placeholderTextColor={palette.textMuted}
        style={[
          styles.input,
          {
            color: palette.text,
            borderColor: error ? palette.danger : palette.border,
            backgroundColor: palette.surface,
          },
          style,
        ]}
        {...rest}
      />

      {!!error && (
        <AppText size={13} style={{ color: palette.danger, marginTop: 4 }}>
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    borderRadius: spacing.radius,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
  },
});