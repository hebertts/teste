import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useMemo } from 'react';
import { FlatList, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../src/components/AppButton';
import { AppText } from '../../src/components/AppText';
import { VisitCard } from '../../src/components/VisitCard';
import { useAccessibilityStore } from '../../src/store/accessibility.store';
import { useAuthStore } from '../../src/store/auth.store';
import { useVisitsStore } from '../../src/store/visits.store';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

const filters = [
  { label: 'Todos', value: 'todos' },
  { label: 'Conta aberta', value: 'conta_aberta' },
  { label: 'Em análise', value: 'em_analise' },
  { label: 'Perdido', value: 'perdido' },
] as const;

export default function VisitsScreen() {
  const visits = useVisitsStore((state) => state.visits);
  const search = useVisitsStore((state) => state.search);
  const setSearch = useVisitsStore((state) => state.setSearch);
  const statusFilter = useVisitsStore((state) => state.statusFilter);
  const setStatusFilter = useVisitsStore((state) => state.setStatusFilter);
  const loadVisits = useVisitsStore((state) => state.loadVisits);
  const user = useAuthStore((state) => state.user);

  const { highContrast } = useAccessibilityStore();
  const palette = highContrast ? colors.highContrast : colors;

  useEffect(() => {
    if (user?.id) {
      loadVisits(user.id);
    }
  }, [user?.id, loadVisits]);

  const filteredVisits = useMemo(() => {
    return visits.filter((visit) => {
      const matchesSearch =
        visit.companyName.toLowerCase().includes(search.toLowerCase()) ||
        visit.responsibleName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'todos' ? true : visit.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [visits, search, statusFilter]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <View
        style={{
          flex: 1,
          padding: spacing.lg,
        }}
      >
        <AppText size={28} weight="700" style={{ marginBottom: spacing.md }}>
          Minhas Visitas
        </AppText>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Buscar empresa..."
          placeholderTextColor={palette.textMuted}
          style={{
            minHeight: 52,
            borderRadius: spacing.radius,
            borderWidth: 1,
            borderColor: palette.border,
            backgroundColor: palette.surface,
            paddingHorizontal: spacing.md,
            color: palette.text,
            marginBottom: spacing.md,
          }}
        />

        <FlatList
          data={filters}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.value}
          style={{
            flexGrow: 0,
            maxHeight: 52,
            marginBottom: spacing.md,
          }}
          contentContainerStyle={{
            gap: 10,
            paddingRight: 8,
            alignItems: 'center',
          }}
          renderItem={({ item }) => {
            const active = statusFilter === item.value;

            return (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setStatusFilter(item.value)}
                style={{
                  height: 44,
                  paddingHorizontal: 16,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: active ? palette.primary : palette.border,
                  backgroundColor: active ? palette.primary : palette.surface,
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
              >
                <AppText style={{ color: active ? '#fff' : palette.text }}>
                  {item.label}
                </AppText>
              </TouchableOpacity>
            );
          }}
        />

        {filteredVisits.length === 0 ? (
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: spacing.lg,
              paddingBottom: 60,
            }}
          >
            <View
              style={{
                width: 88,
                height: 88,
                borderRadius: 44,
                backgroundColor: palette.primarySoft,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: spacing.lg,
              }}
            >
              <Ionicons
                name={visits.length === 0 ? 'clipboard-outline' : 'search-outline'}
                size={40}
                color={palette.primary}
              />
            </View>

            <AppText size={18} weight="700" style={{ marginBottom: 6, textAlign: 'center' }}>
              {visits.length === 0 ? 'Nenhuma visita ainda' : 'Nada encontrado'}
            </AppText>

            <AppText muted style={{ textAlign: 'center', lineHeight: 22, marginBottom: spacing.lg }}>
              {visits.length === 0
                ? 'Registre sua primeira visita para começar a acompanhar seu pipeline.'
                : 'Tente ajustar a busca ou os filtros de status.'}
            </AppText>

            {visits.length === 0 && (
              <AppButton
                title="Registrar primeira visita"
                onPress={() => router.push('/(tabs)/nova-visita')}
                style={{ alignSelf: 'stretch' }}
              />
            )}
          </View>
        ) : (
          <FlatList
            data={filteredVisits}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <VisitCard visit={item} />}
            contentContainerStyle={{ paddingBottom: 30 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}