import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../src/components/AppButton';
import { AppText } from '../../src/components/AppText';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useAccessibilityStore } from '../../src/store/accessibility.store';
import { useAuthStore } from '../../src/store/auth.store';
import { useVisitsStore } from '../../src/store/visits.store';
import { formatVisitDate } from '../../src/utils/date';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function VisitDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const getVisitById = useVisitsStore((state) => state.getVisitById);
  const removeVisit = useVisitsStore((state) => state.removeVisit);
  const user = useAuthStore((state) => state.user);

  const visit = getVisitById(id);
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;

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

  const currentVisit = visit;

  function handleRemove() {
    Alert.alert(
      'Remover visita',
      `Deseja remover a visita de ${currentVisit.companyName}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            if (!user?.id) {
              Alert.alert('Erro', 'Faça login para remover visitas.');
              return;
            }

            try {
              await removeVisit(currentVisit.id, user.id);
              router.replace('/(tabs)/visitas');
            } catch {
              Alert.alert('Erro', 'Não foi possível remover a visita.');
            }
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <AppText size={28} weight="700" style={{ marginBottom: spacing.sm }}>
          {currentVisit.companyName}
        </AppText>

        <StatusBadge status={currentVisit.status} />

        <View
          style={{
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: palette.border,
            borderRadius: spacing.radius,
            padding: spacing.lg,
            marginTop: spacing.lg,
            gap: 10,
          }}
        >
          <AppText><AppText weight="700">CNPJ:</AppText> {currentVisit.cnpj}</AppText>
          <AppText><AppText weight="700">Responsável:</AppText> {currentVisit.responsibleName}</AppText>
          <AppText><AppText weight="700">Telefone:</AppText> {currentVisit.phone}</AppText>
          <AppText><AppText weight="700">Email:</AppText> {currentVisit.email || '-'}</AppText>
          <AppText><AppText weight="700">Segmento:</AppText> {currentVisit.segment || '-'}</AppText>
          <AppText><AppText weight="700">Faturamento:</AppText> {currentVisit.estimatedRevenue || '-'}</AppText>
          <AppText><AppText weight="700">Funcionários:</AppText> {currentVisit.employeeCount ?? '-'}</AppText>
          <AppText><AppText weight="700">Oportunidade:</AppText> {currentVisit.opportunity}</AppText>
          <AppText>
            <AppText weight="700">Data:</AppText> {formatVisitDate(currentVisit.createdAt)}
          </AppText>
          <AppText><AppText weight="700">Observações:</AppText> {currentVisit.notes || '-'}</AppText>
          <AppText>
            <AppText weight="700">Localização:</AppText>{' '}
            {currentVisit.latitude && currentVisit.longitude
              ? `${currentVisit.latitude}, ${currentVisit.longitude}`
              : 'Não capturada'}
          </AppText>
        </View>

        <AppButton
          title="Editar visita"
          variant="outline"
          onPress={() => router.push(`/visita/${currentVisit.id}/edit`)}
          style={{ marginTop: spacing.lg, marginBottom: spacing.sm }}
        />

        <AppButton
          title="Remover visita"
          variant="danger"
          onPress={handleRemove}
          style={{ marginTop: spacing.sm }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}