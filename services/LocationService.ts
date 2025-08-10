import { Platform } from 'react-native';

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface RouteInfo {
  distance: number; // em metros
  duration: number; // em segundos
  coordinates: LocationCoords[];
}

class LocationService {
  private watchId: any = null;
  private currentLocation: LocationCoords | null = null;

  async requestPermissions(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        return true; // Sempre permitir no web para desenvolvimento
      }

      const { requestForegroundPermissionsAsync } = await import('expo-location');
      const { status: foregroundStatus } = await requestForegroundPermissionsAsync();
      
      return foregroundStatus === 'granted';
    } catch (error) {
      console.warn('Aviso ao solicitar permissões:', error);
      return true; // Permitir no web mesmo com erro
    }
  }

  async getCurrentLocation(): Promise<LocationCoords | null> {
    try {
      if (Platform.OS === 'web') {
        // Localização padrão para São Paulo no web
        this.currentLocation = {
          latitude: -23.5505,
          longitude: -46.6333,
        };
        return this.currentLocation;
      }

      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        console.warn('Permissão de localização negada');
        return this.getDefaultLocation();
      }

      const { getCurrentPositionAsync, Accuracy } = await import('expo-location');
      const location = await getCurrentPositionAsync({
        accuracy: Accuracy.High,
        timeoutMs: 10000,
      });

      this.currentLocation = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      return this.currentLocation;
    } catch (error) {
      console.warn('Aviso ao obter localização:', error);
      return this.getDefaultLocation();
    }
  }

  private getDefaultLocation(): LocationCoords {
    return {
      latitude: -23.5505,
      longitude: -46.6333,
    };
  }

  async startLocationTracking(callback: (location: LocationCoords) => void): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        // Simular tracking no web
        const mockLocation = this.getDefaultLocation();
        callback(mockLocation);
        return;
      }

      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        callback(this.getDefaultLocation());
        return;
      }

      const { watchPositionAsync, Accuracy } = await import('expo-location');
      this.watchId = await watchPositionAsync(
        {
          accuracy: Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (location) => {
          const coords = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          };
          this.currentLocation = coords;
          callback(coords);
        }
      );
    } catch (error) {
      console.warn('Aviso ao iniciar rastreamento:', error);
      callback(this.getDefaultLocation());
    }
  }

  stopLocationTracking(): void {
    if (this.watchId) {
      try {
        this.watchId.remove();
      } catch (error) {
        console.warn('Aviso ao parar rastreamento:', error);
      }
      this.watchId = null;
    }
  }

  calculateDistance(point1: LocationCoords, point2: LocationCoords): number {
    const R = 6371; // Raio da Terra em km
    const dLat = this.toRad(point2.latitude - point1.latitude);
    const dLon = this.toRad(point2.longitude - point1.longitude);
    const lat1 = this.toRad(point1.latitude);
    const lat2 = this.toRad(point2.latitude);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;

    return d * 1000; // Retornar em metros
  }

  private toRad(value: number): number {
    return value * Math.PI / 180;
  }

  async getRoute(origin: LocationCoords, destination: LocationCoords): Promise<RouteInfo | null> {
    try {
      const distance = this.calculateDistance(origin, destination);
      const duration = (distance / 1000) * 120; // Estimativa: 2 minutos por km
      
      // Gerar pontos intermediários da rota
      const coordinates: LocationCoords[] = [];
      const steps = 10;
      
      for (let i = 0; i <= steps; i++) {
        const ratio = i / steps;
        coordinates.push({
          latitude: origin.latitude + (destination.latitude - origin.latitude) * ratio,
          longitude: origin.longitude + (destination.longitude - origin.longitude) * ratio,
        });
      }

      return {
        distance,
        duration,
        coordinates,
      };
    } catch (error) {
      console.warn('Aviso ao calcular rota:', error);
      return null;
    }
  }

  generateHeatmapData(centerLocation: LocationCoords): Array<{
    latitude: number;
    longitude: number;
    intensity: number;
  }> {
    const heatmapPoints = [];
    const radius = 0.05;
    
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * radius;
      
      heatmapPoints.push({
        latitude: centerLocation.latitude + Math.cos(angle) * distance,
        longitude: centerLocation.longitude + Math.sin(angle) * distance,
        intensity: Math.random(),
      });
    }
    
    return heatmapPoints;
  }
}

export default new LocationService();