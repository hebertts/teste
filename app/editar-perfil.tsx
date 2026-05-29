import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiRequestEmailChange } from '../src/api/auth';
import { AppButton } from '../src/components/AppButton';
import { AppInput } from '../src/components/AppInput';
import { AppText } from '../src/components/AppText';
import { editProfileSchema } from '../src/schemas/edit-profile.schema';
import { getAuthErrorMessage } from '../src/services/auth.service';
import { useAccessibilityStore } from '../src/store/accessibility.store';
import { useAuthStore } from '../src/store/auth.store';
import { colors } from '../src/theme/colors';
import { spacing } from '../src/theme/spacing';

export default function EditProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const updateName = useAuthStore((state) => state.updateName);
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
          Dados pessoais
        </AppText>

        <AppText muted style={{ marginBottom: spacing.lg, lineHeight: 22 }}>
          Atualize seu nome e email. Para trocar o email, confirme sua senha atual.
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
            initialValues={{
              name: user?.name ?? '',
              email: user?.email ?? '',
              currentPassword: '',
            }}
            validationSchema={editProfileSchema}
            onSubmit={async (values, { setFieldError, resetForm }) => {
              const name = values.name.trim();
              const email = values.email.trim();
              const nameChanged = name !== (user?.name ?? '');
              const emailChanged = email !== (user?.email ?? '');

              if (!nameChanged && !emailChanged) {
                Alert.alert('Nada a salvar', 'Você não alterou nenhum dado.');
                return;
              }

              if (emailChanged && !values.currentPassword) {
                setFieldError('currentPassword', 'Confirme sua senha para alterar o email');
                return;
              }

              try {
                setLoading(true);

                if (nameChanged) {
                  await updateName(name);
                }

                if (emailChanged) {
                  await apiRequestEmailChange(values.currentPassword, email);
                  Alert.alert(
                    'Confirme seu novo email',
                    `Enviamos um link de verificação para ${email}. O email da conta será atualizado após você confirmar.`,
                    [{ text: 'OK', onPress: () => router.back() }]
                  );
                  return;
                }

                resetForm({ values: { name, email, currentPassword: '' } });
                Alert.alert('Sucesso', 'Seus dados foram atualizados.', [
                  { text: 'OK', onPress: () => router.back() },
                ]);
              } catch (error) {
                Alert.alert('Erro', getAuthErrorMessage(error));
              } finally {
                setLoading(false);
              }
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => {
              const emailChanged = values.email.trim() !== (user?.email ?? '');

              return (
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
                    label="Email"
                    placeholder="seu.email@empresa.com"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    onBlur={handleBlur('email')}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    error={touched.email ? errors.email : undefined}
                  />

                  {emailChanged && (
                    <AppInput
                      label="Senha atual"
                      placeholder="Necessária para alterar o email"
                      value={values.currentPassword}
                      onChangeText={handleChange('currentPassword')}
                      onBlur={handleBlur('currentPassword')}
                      secureTextEntry
                      error={touched.currentPassword ? errors.currentPassword : undefined}
                    />
                  )}

                  <AppButton
                    title="Salvar alterações"
                    onPress={handleSubmit as any}
                    loading={loading}
                    style={{ marginTop: spacing.sm }}
                  />
                </>
              );
            }}
          </Formik>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
