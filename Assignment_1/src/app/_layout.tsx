import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { NeoColors } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

const NeoMonochromeTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: NeoColors.ink,
    background: NeoColors.canvas,
    card: NeoColors.surface,
    text: NeoColors.ink,
    border: NeoColors.border,
    notification: NeoColors.ink,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={NeoMonochromeTheme}>
      <AnimatedSplashOverlay />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: NeoColors.surface },
          headerTintColor: NeoColors.ink,
          headerTitleStyle: { fontWeight: '800', color: NeoColors.ink },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: NeoColors.canvas },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
      </Stack>
    </ThemeProvider>
  );
}
