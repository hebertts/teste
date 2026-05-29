import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthBootstrap } from '../src/components/AuthBootstrap';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthBootstrap />
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
