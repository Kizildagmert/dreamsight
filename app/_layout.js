import { useEffect, useState, useRef } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, Text } from 'react-native';
import { DreamProvider } from '../contexts/DreamContext';
import { ToastProvider } from '../contexts/ToastContext';
import { initializeRevenueCat } from '../services/revenuecat';
import { initLanguage } from '../utils/i18n';
import { hasCompletedOnboarding } from '../utils/onboarding';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Layout() {
  const [isReady, setIsReady] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const router = useRouter();
  const segments = useSegments();
  const hasInitialized = useRef(false);

  // Initialize RevenueCat, i18n, and check onboarding
  useEffect(() => {
    // Prevent double initialization in React Strict Mode
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    const setupApp = async () => {
      try {
        // Initialize language first
        await initLanguage();
        // Then initialize RevenueCat
        await initializeRevenueCat();
        // Check if user has completed onboarding
        const completed = await hasCompletedOnboarding();
        setShowOnboarding(!completed);
        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize app:', error);
        // Still allow app to continue even if initialization fails
        setIsReady(true);
      }
    };

    setupApp();
  }, []);
  // Navigate to onboarding if needed
  useEffect(() => {
    if (!isReady) return;
    if (showOnboarding) {
      router.replace('/onboarding');
    }
  }, [isReady, showOnboarding]);
  // Show simple loading while initializing
  if (!isReady) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0f0f1e', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FFE500" />
      </View>
    );
  }

  return (
    <ToastProvider>
      <DreamProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#0f0f1e' },
            animation: 'slide_from_right',
            animationDuration: 300,
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="result"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="premium"
            options={{
              presentation: 'modal',
              animation: 'fade_from_bottom',
            }}
          />
          <Stack.Screen
            name="chat"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="support"
            options={{
              presentation: 'card',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="privacy-policy"
            options={{
              presentation: 'card',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="terms"
            options={{
              presentation: 'card',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="about"
            options={{
              presentation: 'card',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="onboarding"
            options={{
              headerShown: false,
              presentation: 'card',
              animation: 'fade',
            }}
          />
        </Stack>
      </DreamProvider>
    </ToastProvider>
  );
}
