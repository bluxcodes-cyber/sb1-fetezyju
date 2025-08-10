import { View, Text, StyleSheet, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // Redirecionar para auth após splash
    const timer = setTimeout(() => {
      router.replace('/auth');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.loadingText}>Carregando...</Text>
      {Platform.OS === 'web' && (
        <Text style={styles.webNotice}>
          💡 Para melhor experiência, use no Expo Go
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#102847',
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  logoDri: {
    color: '#ffffff',
  },
  logoRoad: {
    color: '#ffde59',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  webNotice: {
    color: '#ffffff',
    fontSize: 16,
    marginTop: 16,
    opacity: 0.8,
    textAlign: 'center',
  },
});