import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../src/components/AppButton';
import { AppText } from '../../src/components/AppText';
import { useAccessibilityStore } from '../../src/store/accessibility.store';
import { useAuthStore } from '../../src/store/auth.store';
import { useVisitsStore } from '../../src/store/visits.store';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);
  const visits = useVisitsStore((state) => state.visits);
  const loadVisits = useVisitsStore((state) => state.loadVisits);
  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;

  useEffect(() => {
    if (user?.id) {
      loadVisits(user.id);
    }
  }, [user?.id, loadVisits]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: palette.background,
      }}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Saudação */}
        <AppText size={30} weight="700" style={{ marginBottom: 4 }}>
          Olá, {user?.name ?? 'Agente'}!
        </AppText>

        <AppText muted style={{ marginBottom: 20 }}>
          Bom ter você de volta.
        </AppText>

        {/* Descrição do Sistema */}
        <View style={{ marginBottom: 28 }}>
          <AppText size={16} weight="600" style={{ marginBottom: 8, color: palette.text }}>
            O que é app-visitas?
          </AppText>
          <AppText muted style={{ lineHeight: 22, marginBottom: 14 }}>
            Registro simplificado de visitas comerciais. Capture dados de prospects em tempo real, mantenha seu pipeline organizado e acompanhe oportunidades com eficiência.
          </AppText>

          {/* Benefícios rápidos */}
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <AppText style={{ color: palette.primary, fontSize: 16 }}>📍</AppText>
              <AppText muted style={{ flex: 1, lineHeight: 20 }}>
                Localização automática em cada visita
              </AppText>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <AppText style={{ color: palette.primary, fontSize: 16 }}>☁️</AppText>
              <AppText muted style={{ flex: 1, lineHeight: 20 }}>
                Sincronização automática na nuvem
              </AppText>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <AppText style={{ color: palette.primary, fontSize: 16 }}>🔍</AppText>
              <AppText muted style={{ flex: 1, lineHeight: 20 }}>
                Busca rápida e filtros por status
              </AppText>
            </View>
          </View>
        </View>

        {/* Estatísticas */}
        <View
          style={{
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: palette.border,
            borderRadius: spacing.radius,
            padding: spacing.lg,
            marginBottom: spacing.lg,
          }}
        >
          <AppText muted>Visitas registradas</AppText>
          <AppText size={36} weight="700" style={{ marginTop: 8 }}>
            {visits.length}
          </AppText>
        </View>

        {/* Ações rápidas */}
        <AppButton
          title="Nova Visita"
          onPress={() => router.push('/(tabs)/nova-visita')}
          style={{ marginBottom: spacing.md }}
        />

        <AppButton
          title="Minhas Visitas"
          variant="outline"
          onPress={() => router.push('/(tabs)/visitas')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
