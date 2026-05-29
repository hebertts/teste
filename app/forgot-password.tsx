import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiSendPasswordReset } from '../src/api/auth';
import { AppButton } from '../src/components/AppButton';
import { AppInput } from '../src/components/AppInput';
import { AppText } from '../src/components/AppText';
import { forgotPasswordSchema } from '../src/schemas/forgot-password.schema';
import { getAuthErrorMessage } from '../src/services/auth.service';
import { useAccessibilityStore } from '../src/store/accessibility.store';
import { colors } from '../src/theme/colors';
import { spacing } from '../src/theme/spacing';

export default function ForgotPasswordScreen() {
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: palette.primarySoft }]}>
          <Ionicons name="lock-closed-outline" size={30} color={palette.primary} />
        </View>

        <AppText size={30} weight="700" style={{ marginBottom: 8 }}>
          Recuperar senha
        </AppText>

        <AppText muted style={{ marginBottom: 28, lineHeight: 22 }}>
          Informe o email da sua conta e enviaremos um link para você criar uma nova senha.
        </AppText>

        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          {sentTo ? (
            <View style={{ alignItems: 'center', gap: 12 }}>
              <Ionicons name="mail-unread-outline" size={42} color={palette.primary} />
              <AppText weight="700" size={18} style={{ textAlign: 'center' }}>
                Email enviado!
              </AppText>
              <AppText muted style={{ textAlign: 'center', lineHeight: 22 }}>
                Enviamos um link de recuperação para {sentTo}. Verifique sua caixa de entrada e
                a pasta de spam.
              </AppText>
              <AppButton
                title="Voltar ao login"
                onPress={() => router.replace('/login')}
                style={{ alignSelf: 'stretch', marginTop: spacing.sm }}
              />
            </View>
          ) : (
            <Formik
              initialValues={{ email: '' }}
              validationSchema={forgotPasswordSchema}
              onSubmit={async (values) => {
                try {
                  setLoading(true);
                  const email = values.email.trim();
                  await apiSendPasswordReset(email);
                  setSentTo(email);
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
                    label="Email"
                    placeholder="seu.email@empresa.com"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    onBlur={handleBlur('email')}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    error={touched.email ? errors.email : undefined}
                  />

                  <AppButton
                    title="Enviar link de recuperação"
                    onPress={handleSubmit as any}
                    loading={loading}
                    style={{ marginTop: spacing.sm }}
                  />

                  <TouchableOpacity
                    onPress={() => router.replace('/login')}
                    style={{ marginTop: spacing.md, alignItems: 'center' }}
                  >
                    <AppText style={{ color: palette.primary }}>Voltar ao login</AppText>
                  </TouchableOpacity>
                </>
              )}
            </Formik>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  card: {
    borderWidth: 1,
    borderRadius: spacing.radius,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
});
