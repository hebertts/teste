import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../src/components/AppButton';
import { AppInput } from '../src/components/AppInput';
import { AppText } from '../src/components/AppText';
import { registerSchema } from '../src/schemas/register.schema';
import { useAccessibilityStore } from '../src/store/accessibility.store';
import { useAuthStore } from '../src/store/auth.store';
import { colors } from '../src/theme/colors';
import { spacing } from '../src/theme/spacing';

export default function RegisterScreen() {
  const register = useAuthStore((state) => state.register);
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;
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
          Crie sua conta
        </AppText>

        <AppText muted style={{ marginBottom: 24 }}>
          Cadastre-se para começar a registrar visitas e acompanhar o pipeline.
        </AppText>

        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}> 
          <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
          }}
          validationSchema={registerSchema}
          onSubmit={async (values) => {
            try {
              setLoading(true);
              await register(values.name.trim(), values.email.trim(), values.password);
              router.replace('/(tabs)/home');
            } catch (error) {
              const message =
                error instanceof Error
                  ? error.message
                  : 'Não foi possível criar a conta. Verifique seus dados e tente novamente.';
              Alert.alert('Erro', message);
            } finally {
              setLoading(false);
            }
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <>
              <AppInput
                label="Nome completo"
                placeholder="Seu nome"
                value={values.name}
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                error={touched.name ? errors.name : undefined}
              />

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
                placeholder="Mínimo 6 caracteres"
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                secureTextEntry
                error={touched.password ? errors.password : undefined}
              />

              <AppInput
                label="Confirmar senha"
                placeholder="Repita a senha"
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                secureTextEntry
                error={touched.confirmPassword ? errors.confirmPassword : undefined}
              />

              <AppButton
                title="Cadastrar"
                onPress={handleSubmit as any}
                loading={loading}
                style={{ marginTop: spacing.sm }}
              />

              <TouchableOpacity onPress={() => router.push('/login')} style={{ marginTop: spacing.md, alignItems: 'center' }}>
                <AppText style={{ color: palette.primary }}>
                  Já tem uma conta? Faça login
                </AppText>
              </TouchableOpacity>
            </>
          )}
        </Formik>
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
