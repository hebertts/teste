import { router, useLocalSearchParams } from 'expo-router';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../../src/components/AppButton';
import { AppInput } from '../../../src/components/AppInput';
import { AppText } from '../../../src/components/AppText';
import { visitSchema } from '../../../src/schemas/visit.schema';
import { useAccessibilityStore } from '../../../src/store/accessibility.store';
import { useAuthStore } from '../../../src/store/auth.store';
import { useVisitsStore } from '../../../src/store/visits.store';
import { colors } from '../../../src/theme/colors';
import { spacing } from '../../../src/theme/spacing';

const statusOptions = [
  { label: 'Conta aberta', value: 'conta_aberta' },
  { label: 'Em análise', value: 'em_analise' },
  { label: 'Perdido', value: 'perdido' },
] as const;

const opportunityOptions = [
  { label: 'Alta', value: 'alta' },
  { label: 'Média', value: 'media' },
  { label: 'Baixa', value: 'baixa' },
] as const;

export default function EditVisitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const visit = useVisitsStore((state) => state.getVisitById(id));
  const updateVisit = useVisitsStore((state) => state.updateVisit);
  const user = useAuthStore((state) => state.user);
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;
  const [loading, setLoading] = useState(false);

  if (!visit) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: palette.background,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <AppText>Visita não encontrada.</AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <AppText size={28} weight="700" style={{ marginBottom: spacing.sm }}>
          Editar visita
        </AppText>

        <AppText muted style={{ marginBottom: spacing.lg }}>
          Atualize os dados da visita e salve as alterações.
        </AppText>

        <Formik
          initialValues={{
            companyName: visit.companyName,
            cnpj: visit.cnpj,
            responsibleName: visit.responsibleName,
            phone: visit.phone,
            email: visit.email ?? '',
            segment: visit.segment ?? '',
            estimatedRevenue: visit.estimatedRevenue ?? '',
            employeeCount: visit.employeeCount?.toString() ?? '',
            notes: visit.notes ?? '',
            status: visit.status,
            opportunity: visit.opportunity,
          }}
          validationSchema={visitSchema}
          onSubmit={async (values) => {
            try {
              setLoading(true);
              const patch = {
                companyName: values.companyName.trim(),
                cnpj: values.cnpj.trim(),
                responsibleName: values.responsibleName.trim(),
                phone: values.phone.trim(),
                email: values.email.trim() || undefined,
                segment: values.segment.trim() || undefined,
                estimatedRevenue: values.estimatedRevenue.trim() || undefined,
                employeeCount: values.employeeCount ? Number(values.employeeCount) : undefined,
                notes: values.notes.trim() || undefined,
                status: values.status,
                opportunity: values.opportunity,
              };

              if (!user?.id) {
                Alert.alert('Erro', 'Faça login para editar visitas.');
                return;
              }

              await updateVisit(id, patch, user.id);
              Alert.alert('Sucesso', 'Visita atualizada com sucesso.', [
                {
                  text: 'OK',
                  onPress: () => router.replace(`/visita/${id}`),
                },
              ]);
            } catch {
              Alert.alert('Erro', 'Não foi possível atualizar a visita.');
            } finally {
              setLoading(false);
            }
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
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
                error={touched.responsibleName ? errors.responsibleName : undefined}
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
                error={touched.employeeCount ? (errors.employeeCount as string) : undefined}
              />

              <View style={{ marginBottom: spacing.md }}>
                <AppText weight="600" style={{ marginBottom: spacing.xs }}>
                  Status
                </AppText>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                  {statusOptions.map((option) => {
                    const active = values.status === option.value;
                    return (
                      <TouchableOpacity
                        key={option.value}
                        onPress={() => setFieldValue('status', option.value)}
                        style={{
                          paddingVertical: 10,
                          paddingHorizontal: 14,
                          borderRadius: spacing.radius,
                          borderWidth: 1,
                          borderColor: active ? palette.primary : palette.border,
                          backgroundColor: active ? palette.primary : palette.surface,
                        }}
                      >
                        <AppText style={{ color: active ? '#fff' : palette.text }}>
                          {option.label}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={{ marginBottom: spacing.md }}>
                <AppText weight="600" style={{ marginBottom: spacing.xs }}>
                  Oportunidade
                </AppText>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                  {opportunityOptions.map((option) => {
                    const active = values.opportunity === option.value;
                    return (
                      <TouchableOpacity
                        key={option.value}
                        onPress={() => setFieldValue('opportunity', option.value)}
                        style={{
                          paddingVertical: 10,
                          paddingHorizontal: 14,
                          borderRadius: spacing.radius,
                          borderWidth: 1,
                          borderColor: active ? palette.primary : palette.border,
                          backgroundColor: active ? palette.primary : palette.surface,
                        }}
                      >
                        <AppText style={{ color: active ? '#fff' : palette.text }}>
                          {option.label}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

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
                title="Salvar alterações"
                onPress={handleSubmit as any}
                loading={loading}
                style={{ marginTop: spacing.sm }}
              />
            </View>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
}
