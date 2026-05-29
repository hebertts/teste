import React from 'react';
import { View } from 'react-native';
import { VisitStatus } from '../types/visit';
import { AppText } from './AppText';

type Props = {
  status: VisitStatus;
};

export function StatusBadge({ status }: Props) {
  const map = {
    conta_aberta: { label: 'Conta aberta', color: '#22C55E' },
    em_analise: { label: 'Em análise', color: '#F59E0B' },
    perdido: { label: 'Perdido', color: '#EF4444' },
  };

  const item = map[status];

  return (
    <View
      style={{
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: item.color,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 6,
      }}
    >
      <AppText size={13} style={{ color: item.color }}>
        {item.label}
      </AppText>
    </View>
  );
}