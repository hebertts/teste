import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, GestureResponderEvent, Pressable, View } from 'react-native';
import { useAccessibilityStore } from '../store/accessibility.store';
import { useAuthStore } from '../store/auth.store';
import { useVisitsStore } from '../store/visits.store';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Visit } from '../types/visit';
import { formatVisitDate } from '../utils/date';
import { AppText } from './AppText';
import { StatusBadge } from './StatusBadge';

type Props = {
  visit: Visit;
};

export function VisitCard({ visit }: Props) {
  const { highContrast } = useAccessibilityStore();
  const user = useAuthStore((state) => state.user);
  const removeVisit = useVisitsStore((state) => state.removeVisit);
  const palette = highContrast ? colors.highContrast : colors;

  function handleRemove(event: GestureResponderEvent) {
    event.stopPropagation?.();

    Alert.alert(
      'Remover visita',
      `Deseja remover a visita de ${visit.companyName}?`,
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
              await removeVisit(visit.id, user.id);
            } catch {
              Alert.alert('Erro', 'Não foi possível remover a visita.');
            }
          },
        },
      ]
    );
  }

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/visita/[id]',
          params: { id: visit.id },
        })
      }
      style={{
        backgroundColor: palette.surface,
        borderWidth: 1,
        borderColor: palette.border,
        borderRadius: spacing.radius,
        padding: spacing.md,
        marginBottom: spacing.md,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: spacing.sm,
        }}
      >
        <View style={{ flex: 1, paddingRight: 12 }}>
          <AppText weight="700" size={20}>
            {visit.companyName}
          </AppText>

          <AppText size={14} muted style={{ marginTop: 4 }}>
            {formatVisitDate(visit.createdAt)}
          </AppText>
        </View>

        <Pressable onPress={handleRemove} hitSlop={10}>
          <Ionicons name="trash-outline" size={22} color={palette.danger || '#E53935'} />
        </Pressable>
      </View>

      <StatusBadge status={visit.status} />

      <View style={{ marginTop: spacing.sm }}>
        <AppText muted>Oportunidade: {visit.opportunity}</AppText>
      </View>
    </Pressable>
  );
}