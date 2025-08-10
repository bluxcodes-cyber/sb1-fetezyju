import { useEffect } from 'react';
import { Platform } from 'react-native';

export function useFrameworkReady() {
  useEffect(() => {
    // Executar apenas no web
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const timer = setTimeout(() => {
        if (window.frameworkReady && typeof window.frameworkReady === 'function') {
          try {
            window.frameworkReady();
          } catch (error) {
            console.log('Erro ao chamar frameworkReady:', error);
          }
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, []);
}