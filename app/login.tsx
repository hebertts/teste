import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../src/components/AppButton';
import { AppInput } from '../src/components/AppInput';
import { AppText } from '../src/components/AppText';
import { loginSchema } from '../src/schemas/login.schema';
import { useAccessibilityStore } from '../src/store/accessibility.store';
import { useAuthStore } from '../src/store/auth.store';
import { colors } from '../src/theme/colors';
import { spacing } from '../src/theme/spacing';

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <View style={styles.content}>
        <View style={styles.brand}>
          <View style={[styles.brandIcon, { backgroundColor: palette.primary }]}>
            <Ionicons name="location" size={26} color="#fff" />
          </View>
          <AppText size={20} weight="700" style={{ marginLeft: 12 }}>
            app-visitas
          </AppText>
        </View>

        <AppText size={34} weight="700" style={{ marginBottom: 8 }}>
          Bem-vindo de volta
        </AppText>

        <AppText muted style={{ marginBottom: 28 }}>
          Acesse sua conta para registrar visitas.
        </AppText>

        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}> 
          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={loginSchema}
            onSubmit={async (values) => {
              try {
                setLoading(true);
                await login(values.email, values.password);
                router.replace('/(tabs)/home');
              } catch (error) {
                const message =
                  error instanceof Error
                    ? error.message
                    : 'Não foi possível entrar. Verifique seu email e senha.';
                Alert.alert('Erro', message);
              } finally {
                setLoading(false);
              }
            }}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
            }) => (
              <>
                <AppInput
                  label="Email corporativo"
                  placeholder="seu.email@empresa.com"
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  error={touched.email ? errors.email : undefined}
                />

                <AppInput
                  label="Senha"
                  placeholder="Digite sua senha"
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  secureTextEntry={secure}
                  error={touched.password ? errors.password : undefined}
                />

                <View style={styles.passwordRow}>
                  <TouchableOpacity onPress={() => setSecure(!secure)}>
                    <AppText style={{ color: palette.primary }}>
                      {secure ? 'Mostrar senha' : 'Ocultar senha'}
                    </AppText>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => router.push('/forgot-password' as any)}>
                    <AppText style={{ color: palette.primary }}>
                      Esqueci minha senha
                    </AppText>
                  </TouchableOpacity>
                </View>

                <AppButton
                  title="Entrar"
                  onPress={handleSubmit as any}
                  loading={loading}
                />
              </>
            )}
          </Formik>

          <View style={styles.registerRow}>
            <AppText muted>Não tem conta ainda?</AppText>
            <TouchableOpacity onPress={() => router.push({ pathname: '/register' } as any)}>
              <AppText style={{ color: palette.primary, marginLeft: 6 }}>
                Cadastre-se
              </AppText>
            </TouchableOpacity>
          </View>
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
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  brandIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  passwordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
});