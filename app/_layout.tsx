import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { useAssets } from 'expo-asset';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SplashScreen from 'expo-splash-screen';
import { useReducedMotion } from '../src/hooks/useReducedMotion';
import { colors } from '../src/theme/colors';
import { CalculatorSessionProvider } from '../src/state/CalculatorSessionProvider';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const reduced = useReducedMotion();
  const [readyFallback, setReadyFallback] = useState(false);

  const [openingAssets, assetError] = useAssets([
    require('../assets/imgs/merlin_logo.webp'),
  ]);

  const [fontsLoaded, fontError] = useFonts({
    GoogleSans_400Regular: require('../assets/fonts/GoogleSans-Regular.ttf'),
    GoogleSans_500Medium: require('../assets/fonts/GoogleSans-Medium.ttf'),
    GoogleSans_600SemiBold: require('../assets/fonts/GoogleSans-SemiBold.ttf'),
    GoogleSans_700Bold: require('../assets/fonts/GoogleSans-Bold.ttf'),
  });

  // Safety timer: If local Metro network is slow or asset downloads stall over LAN Wi-Fi,
  // allow the app to boot after 2.5s with system font fallback instead of hanging indefinitely.
  useEffect(() => {
    const timer = setTimeout(() => setReadyFallback(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (fontError) {
      console.warn('[Merlin Life Care] Font loading notice (falling back to system fonts):', fontError);
    }
  }, [fontError]);

  useEffect(() => {
    const isReady =
      (fontsLoaded || fontError || readyFallback) &&
      (openingAssets || assetError || readyFallback);

    if (isReady) {
      const frame = requestAnimationFrame(() => {
        SplashScreen.hideAsync().catch(() => {});
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [fontError, fontsLoaded, openingAssets, assetError, readyFallback]);

  if (!fontsLoaded && !fontError && !readyFallback) return null;
  if (!openingAssets && !assetError && !readyFallback) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <CalculatorSessionProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.surface },
              animation: reduced ? 'fade' : 'fade_from_bottom',
              animationDuration: reduced ? 100 : 240,
            }}
          >
            <Stack.Screen
              name="index"
              options={{ headerShown: false, animation: 'fade' }}
            />
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false, animation: 'fade' }}
            />
            <Stack.Screen
              name="products/[slug]"
              options={{
                headerShown: false,
                animation: 'fade',
                animationDuration: reduced ? 100 : 260,
                contentStyle: { backgroundColor: colors.surface },
              }}
            />
            <Stack.Screen
              name="calculator-result"
              options={{
                headerShown: false,
                  animation: reduced ? 'fade' : 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="faq"
                options={{
                  headerShown: false,
                  animation: reduced ? 'fade' : 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="about"
                options={{
                  headerShown: false,
                  animation: reduced ? 'fade' : 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="team"
                options={{
                  headerShown: false,
                  animation: reduced ? 'fade' : 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="contact"
                options={{
                  headerShown: false,
                  animation: reduced ? 'fade' : 'slide_from_bottom',
                }}
              />
            </Stack>
        </CalculatorSessionProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
