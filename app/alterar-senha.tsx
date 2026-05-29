import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiChangePassword } from '../src/api/auth';
import { AppButton } from '../src/components/AppButton';
import { AppInput } from '../src/components/AppInput';
import { AppText } from '../src/components/AppText';
import { changePasswordSchema } from '../src/schemas/change-password.schema';
import { getAuthErrorMessage } from '../src/services/auth.service';
import { useAccessibilityStore } from '../src/store/accessibility.store';
import { colors } from '../src/theme/colors';
import { spacing } from '../src/theme/spacing';

export default function ChangePasswordScreen() {
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;
  const [loading, setLoading] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}
        >
          <Ionicons name="chevron-back" size={22} color={palette.primary} />
          <AppText style={{ color: palette.primary }}>Voltar</AppText>
        </TouchableOpacity>

        <AppText size={28} weight="700" style={{ marginBottom: spacing.sm }}>
          Alterar senha
        </AppText>

        <AppText muted style={{ marginBottom: spacing.lg, lineHeight: 22 }}>
          Por segurança, confirme sua senha atual antes de definir uma nova.
        </AppText>

        <View
          style={{
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: palette.border,
            borderRadius: spacing.radius,
            padding: spacing.lg,
          }}
        >
          <Formik
            initialValues={{ currentPassword: '', newPassword: '', confirmPassword: '' }}
            validationSchema={changePasswordSchema}
            onSubmit={async (values, { resetForm }) => {
              try {
                setLoading(true);
                await apiChangePassword(values.currentPassword, values.newPassword);
                resetForm();
                Alert.alert('Sucesso', 'Sua senha foi alterada com sucesso.', [
                  { text: 'OK', onPress: () => router.back() },
                ]);
              } catch (error) {
                Alert.alert('Erro', getAuthErrorMessage(error));
              } finally {
                setLoading(false);
              }
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
              <>
                <AppInput
                  label="Senha atual"
                  placeholder="Digite sua senha atual"
                  value={values.currentPassword}
                  onChangeText={handleChange('currentPassword')}
                  onBlur={handleBlur('currentPassword')}
                  secureTextEntry
                  error={touched.currentPassword ? errors.currentPassword : undefined}
                />

                <AppInput
                  label="Nova senha"
                  placeholder="Mínimo 6 caracteres"
                  value={values.newPassword}
                  onChangeText={handleChange('newPassword')}
                  onBlur={handleBlur('newPassword')}
                  secureTextEntry
                  error={touched.newPassword ? errors.newPassword : undefined}
                />

                <AppInput
                  label="Confirmar nova senha"
                  placeholder="Repita a nova senha"
                  value={values.confirmPassword}
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  secureTextEntry
                  error={touched.confirmPassword ? errors.confirmPassword : undefined}
                />

                <AppButton
                  title="Salvar nova senha"
                  onPress={handleSubmit as any}
                  loading={loading}
                  style={{ marginTop: spacing.sm }}
                />
              </>
            )}
          </Formik>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
