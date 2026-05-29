import { router } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../src/components/AppButton';
import { AppInput } from '../../src/components/AppInput';
import { AppText } from '../../src/components/AppText';
import { visitSchema } from '../../src/schemas/visit.schema';
import { getCurrentLocation } from '../../src/services/location.service';
import { createVisitTimestamp } from '../../src/utils/date';
import { useAccessibilityStore } from '../../src/store/accessibility.store';
import { useAuthStore } from '../../src/store/auth.store';
import { useVisitsStore } from '../../src/store/visits.store';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function NewVisitScreen() {
  const addVisit = useVisitsStore((state) => state.addVisit);
  const user = useAuthStore((state) => state.user);
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;
  const [loadingLocation, setLoadingLocation] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <AppText size={28} weight="700" style={{ marginBottom: spacing.sm }}>
          Nova Visita
        </AppText>

        <AppText muted style={{ marginBottom: spacing.lg }}>
          Campos marcados com * são obrigatórios.
        </AppText>

        <Formik
          initialValues={{
            companyName: '',
            cnpj: '',
            responsibleName: '',
            phone: '',
            email: '',
            segment: '',
            estimatedRevenue: '',
            employeeCount: '',
            notes: '',
          }}
          validationSchema={visitSchema}
          onSubmit={async (values, { resetForm }) => {
            if (!user?.id) {
              Alert.alert('Erro', 'Faça login para registrar uma visita.');
              return;
            }

            try {
              setLoadingLocation(true);
              const location = await getCurrentLocation();

              const newVisit = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                companyName: values.companyName.trim(),
                cnpj: values.cnpj.trim(),
                responsibleName: values.responsibleName.trim(),
                phone: values.phone.trim(),
                email: values.email.trim() || undefined,
                segment: values.segment.trim() || undefined,
                estimatedRevenue: values.estimatedRevenue.trim() || undefined,
                employeeCount: values.employeeCount
                  ? Number(values.employeeCount)
                  : undefined,
                notes: values.notes.trim() || undefined,
                status: 'em_analise' as const,
                opportunity: 'media' as const,
                createdAt: createVisitTimestamp(),
                latitude: location?.latitude,
                longitude: location?.longitude,
              };

              await addVisit(newVisit, user.id);
              resetForm();

              Alert.alert('Sucesso', 'Visita registrada com sucesso.', [
                {
                  text: 'OK',
                  onPress: () => router.push('/(tabs)/visitas'),
                },
              ]);
            } catch {
              Alert.alert('Erro', 'Não foi possível salvar a visita.');
            } finally {
              setLoadingLocation(false);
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
            <View>
              <AppInput
                label="Nome da empresa *"
                placeholder="Ex: Tech Solutions Ltda"
                value={values.companyName}
                onChangeText={handleChange('companyName')}
                onBlur={handleBlur('companyName')}
                error={touched.companyName ? errors.companyName : undefined}
              />

              <AppInput
                label="CNPJ *"
                placeholder="00.000.000/0000-00"
                value={values.cnpj}
                onChangeText={handleChange('cnpj')}
                onBlur={handleBlur('cnpj')}
                error={touched.cnpj ? errors.cnpj : undefined}
              />

              <AppInput
                label="Nome do responsável *"
                placeholder="Ex: Maria Oliveira"
                value={values.responsibleName}
                onChangeText={handleChange('responsibleName')}
                onBlur={handleBlur('responsibleName')}
                error={
                  touched.responsibleName ? errors.responsibleName : undefined
                }
              />

              <AppInput
                label="Telefone *"
                placeholder="Ex: (11) 99999-0000"
                value={values.phone}
                onChangeText={handleChange('phone')}
                onBlur={handleBlur('phone')}
                error={touched.phone ? errors.phone : undefined}
              />

              <AppInput
                label="Email"
                placeholder="contato@empresa.com"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                error={touched.email ? errors.email : undefined}
              />

              <AppInput
                label="Segmento da empresa"
                placeholder="Ex: Tecnologia, Varejo"
                value={values.segment}
                onChangeText={handleChange('segment')}
                onBlur={handleBlur('segment')}
              />

              <AppInput
                label="Faturamento estimado (mensal)"
                placeholder="Ex: R$ 50.000"
                value={values.estimatedRevenue}
                onChangeText={handleChange('estimatedRevenue')}
                onBlur={handleBlur('estimatedRevenue')}
              />

              <AppInput
                label="Número de funcionários"
                placeholder="Ex: 25"
                value={values.employeeCount}
                onChangeText={handleChange('employeeCount')}
                onBlur={handleBlur('employeeCount')}
                keyboardType="numeric"
                error={
                  touched.employeeCount
                    ? (errors.employeeCount as string)
                    : undefined
                }
              />

              <AppInput
                label="Observações"
                placeholder="Informações adicionais sobre a visita..."
                value={values.notes}
                onChangeText={handleChange('notes')}
                onBlur={handleBlur('notes')}
                multiline
                style={{
                  minHeight: 120,
                  textAlignVertical: 'top',
                  paddingTop: 14,
                }}
              />

              <AppButton
                title={
                  loadingLocation
                    ? 'Obtendo localização...'
                    : 'Salvar e Continuar'
                }
                onPress={handleSubmit as any}
                disabled={loadingLocation}
                style={{ marginTop: spacing.sm }}
              />
            </View>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
}