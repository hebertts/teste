import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Image, Pressable, ScrollView, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../src/components/AppButton';
import { AppText } from '../../src/components/AppText';
import { useAccessibilityStore } from '../../src/store/accessibility.store';
import { useAuthStore } from '../../src/store/auth.store';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function ProfileScreen() {
  const { user, logout, setAvatar } = useAuthStore();
  const {
    fontScale,
    highContrast,
    simplifiedMode,
    increaseFont,
    decreaseFont,
    toggleContrast,
    toggleSimplifiedMode,
  } = useAccessibilityStore();

  const palette = highContrast ? colors.highContrast : colors;

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permissão necessária',
        'Permita o acesso à galeria para escolher uma foto.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      setAvatar(result.assets[0].uri);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: palette.border,
            borderRadius: spacing.radius,
            padding: spacing.lg,
            marginBottom: spacing.lg,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <Pressable onPress={handlePickImage}>
            {user?.avatarUri ? (
              <Image
                source={{ uri: user.avatarUri }}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                }}
              />
            ) : (
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  backgroundColor: '#DDEEE7',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <AppText size={26} weight="700">
                  {user?.name?.charAt(0) ?? 'U'}
                </AppText>
              </View>
            )}
          </Pressable>

          <View style={{ flex: 1 }}>
            <AppText size={28} weight="700">
              {user?.name ?? 'Usuário'}
            </AppText>

            <AppText muted style={{ marginTop: 6 }}>
              {user?.email ?? 'email@empresa.com'}
            </AppText>

            <Pressable onPress={handlePickImage}>
              <AppText style={{ color: palette.primary, marginTop: 8 }}>
                Alterar foto de perfil
              </AppText>
            </Pressable>
          </View>
        </View>

        <View
          style={{
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: palette.border,
            borderRadius: spacing.radius,
            padding: spacing.lg,
            gap: spacing.lg,
            marginBottom: spacing.lg,
          }}
        >
          <AppText size={24} weight="700">
            Configurações de Acessibilidade
          </AppText>

          <View>
            <AppText weight="600">Tamanho do texto</AppText>
            <AppText muted>{Math.round(fontScale * 100)}%</AppText>

            <View style={{ flexDirection: 'row', gap: 12, marginTop: 10 }}>
              <AppButton title="A-" variant="outline" onPress={decreaseFont} />
              <AppButton title="A+" variant="outline" onPress={increaseFont} />
            </View>
          </View>

          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <AppText weight="600">Alto Contraste</AppText>
              <AppText muted>Melhora a leitura para baixa visão</AppText>
            </View>
            <Switch value={highContrast} onValueChange={toggleContrast} />
          </View>

          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <AppText weight="600">Interface simplificada</AppText>
              <AppText muted>Reduz elementos visuais</AppText>
            </View>
            <Switch value={simplifiedMode} onValueChange={toggleSimplifiedMode} />
          </View>
        </View>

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
          <AppText size={24} weight="700" style={{ marginBottom: spacing.sm }}>
            Conta
          </AppText>

          <AccountRow
            icon="person-outline"
            label="Editar dados pessoais"
            description="Nome e email"
            palette={palette}
            onPress={() => router.push('/editar-perfil' as any)}
          />

          <View style={{ height: 1, backgroundColor: palette.border, marginVertical: spacing.sm }} />

          <AccountRow
            icon="lock-closed-outline"
            label="Alterar senha"
            description="Atualize sua senha de acesso"
            palette={palette}
            onPress={() => router.push('/alterar-senha' as any)}
          />
        </View>

        <AppButton
          title="Sair"
          variant="danger"
          onPress={async () => {
            await logout();
            router.replace('/login');
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

type AccountRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  description: string;
  palette: typeof colors | typeof colors.highContrast;
  onPress: () => void;
};

function AccountRow({ icon, label, description, palette, onPress }: AccountRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 6 }}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 12,
          backgroundColor: palette.primarySoft,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Ionicons name={icon} size={20} color={palette.primary} />
      </View>

      <View style={{ flex: 1 }}>
        <AppText weight="600">{label}</AppText>
        <AppText muted size={13}>
          {description}
        </AppText>
      </View>

      <Ionicons name="chevron-forward" size={20} color={palette.textMuted} />
    </Pressable>
  );
}