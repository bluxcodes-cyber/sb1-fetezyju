import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Alert } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { AuthProvider } from '@/contexts/AuthContext';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

// Prevenir auto-hide do splash screen
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useFrameworkReady();
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Aguardar inicialização básica
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setIsReady(true);
        
        // Esconder splash screen
        await SplashScreen.hideAsync();
      } catch (error) {
        console.warn('Aviso na inicialização:', error);
        setIsReady(true);
        
        try {
          await SplashScreen.hideAsync();
        } catch (splashError) {
          console.warn('Aviso ao esconder splash:', splashError);
        }
      }
    };

    initializeApp();
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </AuthProvider>
  );
}