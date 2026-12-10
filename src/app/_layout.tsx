import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EmDiaProvider } from '../context/EmDiaContext';
import { theme } from '../theme/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <EmDiaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="add-medicine"
            options={{ presentation: 'modal' }}
          />
        </Stack>
      </EmDiaProvider>
    </SafeAreaProvider>
  );
}