import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Navigation, Clock, DollarSign, Star, Plus, Target } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
  warning: '#ffc107',
  danger: '#dc3545',
  info: '#17a2b8',
};

const mockRides = [
  {
    id: 1,
    origin: 'Av. Paulista, 1000',
    destination: 'Shopping Ibirapuera',
    status: 'completed',
    fare: 25.50,
    distance: 8.5,
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 2,
    origin: 'Centro, São Paulo',
    destination: 'Vila Madalena',
    status: 'completed',
    fare: 18.75,
    distance: 6.2,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
];

const rideTypes = [
  {
    id: 'economica',
    name: 'Econômica',
    description: 'Opção mais barata',
    price: 'R$ 15-25',
    time: '5-10 min',
    icon: '🚗',
  },
  {
    id: 'conforto',
    name: 'Conforto',
    description: 'Carros mais novos',
    price: 'R$ 20-35',
    time: '3-8 min',
    icon: '🚙',
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Carros de luxo',
    price: 'R$ 30-50',
    time: '2-5 min',
    icon: '🚘',
  },
];

export default function RidesScreen() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedRideType, setSelectedRideType] = useState('economica');
  const [showRideRequest, setShowRideRequest] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { user } = useAuth();

  const requestRide = async () => {
    if (!origin || !destination) {
      Alert.alert('Erro', 'Preencha origem e destino');
      return;
    }

    setLoading(true);
    
    try {
      // Simular solicitação de corrida
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Corrida Solicitada!',
        'Procurando motoristas próximos...',
        [{ text: 'OK', onPress: () => setShowRideRequest(false) }]
      );
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível solicitar a corrida');
    } finally {
      setLoading(false);
    }
  };

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Corridas</Text>
    </View>
  );

  const QuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => setShowRideRequest(true)}>
        <Plus size={32} color={colors.secondary} />
        <Text style={styles.actionTitle}>Nova Corrida</Text>
        <Text style={styles.actionSubtitle}>Solicitar agora</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionCard}>
        <MapPin size={32} color={colors.info} />
        <Text style={styles.actionTitle}>Mapa</Text>
        <Text style={styles.actionSubtitle}>Ver motoristas</Text>
      </TouchableOpacity>
    </View>
  );

  const RecentRides = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Corridas Recentes</Text>
      
      {mockRides.map((ride) => (
        <View key={ride.id} style={styles.rideCard}>
          <View style={styles.rideHeader}>
            <View style={styles.rideInfo}>
              <Text style={styles.rideOrigin}>{ride.origin}</Text>
              <Text style={styles.rideDestination}>→ {ride.destination}</Text>
            </View>
            <View style={styles.rideStatus}>
              <Text style={styles.rideStatusText}>Concluída</Text>
            </View>
          </View>
          
          <View style={styles.rideDetails}>
            <View style={styles.rideDetail}>
              <Clock size={14} color={colors.darkGray} />
              <Text style={styles.rideDetailText}>
                {ride.date.toLocaleDateString('pt-BR')}
              </Text>
            </View>
            <View style={styles.rideDetail}>
              <DollarSign size={14} color={colors.success} />
              <Text style={styles.rideDetailText}>R$ {ride.fare.toFixed(2)}</Text>
            </View>
            <View style={styles.rideDetail}>
              <Navigation size={14} color={colors.info} />
              <Text style={styles.rideDetailText}>{ride.distance.toFixed(1)} km</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <QuickActions />
        <RecentRides />
      </ScrollView>

      {/* Ride Request Modal */}
      <Modal
        visible={showRideRequest}
        transparent
        animationType="slide"
        onRequestClose={() => setShowRideRequest(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.rideRequestContent}>
            <Text style={styles.modalTitle}>Solicitar Corrida</Text>
            
            <View style={styles.addressInputs}>
              <View style={styles.inputContainer}>
                <MapPin size={20} color={colors.success} />
                <TextInput
                  style={styles.addressInput}
                  placeholder="De onde você está saindo?"
                  value={origin}
                  onChangeText={setOrigin}
                  placeholderTextColor={colors.darkGray}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Target size={20} color={colors.danger} />
                <TextInput
                  style={styles.addressInput}
                  placeholder="Para onde você vai?"
                  value={destination}
                  onChangeText={setDestination}
                  placeholderTextColor={colors.darkGray}
                />
              </View>
            </View>
            
            <View style={styles.rideTypesContainer}>
              <Text style={styles.sectionTitle}>Escolha o tipo de corrida</Text>
              {rideTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.rideTypeCard,
                    selectedRideType === type.id && styles.rideTypeCardSelected
                  ]}
                  onPress={() => setSelectedRideType(type.id)}>
                  <Text style={styles.rideTypeIcon}>{type.icon}</Text>
                  <View style={styles.rideTypeInfo}>
                    <Text style={styles.rideTypeName}>{type.name}</Text>
                    <Text style={styles.rideTypeDescription}>{type.description}</Text>
                    <Text style={styles.rideTypeTime}>{type.time}</Text>
                  </View>
                  <View style={styles.rideTypePrice}>
                    <Text style={styles.rideTypePriceText}>{type.price}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowRideRequest(false)}>
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.requestButton, loading && styles.requestButtonDisabled]}
                onPress={requestRide}
                disabled={loading}>
                <Text style={styles.requestButtonText}>
                  {loading ? 'Solicitando...' : 'Solicitar Corrida'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: colors.secondary,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  logoDri: {
    color: colors.white,
  },
  logoRoad: {
    color: colors.primary,
  },
  logoSubtitle: {
    color: colors.white,
    fontSize: 14,
    marginTop: 4,
    opacity: 0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 12,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  rideCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  rideInfo: {
    flex: 1,
  },
  rideOrigin: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  rideDestination: {
    fontSize: 14,
    color: colors.darkGray,
  },
  rideStatus: {
    backgroundColor: colors.success,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  rideStatusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  rideDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rideDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rideDetailText: {
    fontSize: 12,
    color: colors.darkGray,
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  rideRequestContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  addressInputs: {
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 12,
  },
  addressInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  rideTypesContainer: {
    marginBottom: 24,
  },
  rideTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  rideTypeCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.secondary,
  },
  rideTypeIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  rideTypeInfo: {
    flex: 1,
  },
  rideTypeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  rideTypeDescription: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 2,
  },
  rideTypeTime: {
    fontSize: 12,
    color: colors.info,
    fontWeight: '600',
  },
  rideTypePrice: {
    alignItems: 'flex-end',
  },
  rideTypePriceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.success,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  requestButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  requestButtonDisabled: {
    opacity: 0.6,
  },
  requestButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
});