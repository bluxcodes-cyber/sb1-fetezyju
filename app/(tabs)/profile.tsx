import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Star, Car, Bell, Shield, LogOut, Settings, CreditCard as Edit3, Camera } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
  danger: '#dc3545',
};

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({
    name: '',
    phone: '',
  });
  
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair da sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sair', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/auth');
          }
        }
      ]
    );
  };

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Perfil</Text>
    </View>
  );

  const ProfileHeader = () => (
    <View style={styles.profileHeader}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>
          {user?.name.split(' ').map(n => n[0]).join('') || 'U'}
        </Text>
        <View style={styles.onlineIndicator} />
        <TouchableOpacity style={styles.cameraButton}>
          <Camera size={16} color={colors.secondary} />
        </TouchableOpacity>
      </View>
      <View style={styles.profileInfo}>
        <Text style={styles.profileName}>{user?.name || 'Usuário'}</Text>
        <Text style={styles.profileEmail}>{user?.email || 'email@exemplo.com'}</Text>
        <View style={styles.ratingContainer}>
          <Star size={16} color={colors.primary} fill={colors.primary} />
          <Text style={styles.profileRating}>{user?.rating || 0}</Text>
          <Text style={styles.profileTrips}>• {user?.totalRides || 0} viagens</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.editButton}
        onPress={() => {
          setEditData({
            name: user?.name || '',
            phone: user?.phone || '',
          });
          setShowEditModal(true);
        }}>
        <Edit3 size={20} color={colors.secondary} />
      </TouchableOpacity>
    </View>
  );

  const StatsGrid = () => (
    <View style={styles.statsGrid}>
      <View style={styles.statCard}>
        <Car size={24} color={colors.secondary} />
        <Text style={styles.statNumber}>{user?.totalRides || 0}</Text>
        <Text style={styles.statLabel}>Corridas</Text>
      </View>
      <View style={styles.statCard}>
        <User size={24} color={colors.secondary} />
        <Text style={styles.statNumber}>{user?.totalLessons || 0}</Text>
        <Text style={styles.statLabel}>Aulas</Text>
      </View>
      <View style={styles.statCard}>
        <Star size={24} color={colors.warning} />
        <Text style={styles.statNumber}>{user?.rating || 0}</Text>
        <Text style={styles.statLabel}>Avaliação</Text>
      </View>
    </View>
  );

  const MenuSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <View style={styles.menuSection}>
      <Text style={styles.menuSectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const MenuItem = ({ 
    icon: Icon, 
    title, 
    subtitle, 
    onPress, 
    rightComponent,
    danger 
  }: { 
    icon: any, 
    title: string, 
    subtitle?: string, 
    onPress: () => void,
    rightComponent?: React.ReactNode,
    danger?: boolean
  }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuItemIcon, danger && styles.menuItemIconDanger]}>
          <Icon size={20} color={danger ? colors.danger : colors.secondary} />
        </View>
        <View style={styles.menuItemContent}>
          <Text style={[styles.menuItemTitle, danger && styles.menuItemTitleDanger]}>
            {title}
          </Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent && <View style={styles.menuItemRight}>{rightComponent}</View>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHeader />
        <StatsGrid />
        
        <MenuSection title="Conta">
          <MenuItem
            icon={User}
            title="Informações Pessoais"
            subtitle="Editar dados do perfil"
            onPress={() => setShowEditModal(true)}
          />
          <MenuItem
            icon={Shield}
            title="Documentos"
            subtitle="CNH e outros documentos"
            onPress={() => Alert.alert('Info', 'Funcionalidade em desenvolvimento')}
          />
        </MenuSection>

        <MenuSection title="Configurações">
          <MenuItem
            icon={Bell}
            title="Notificações"
            subtitle="Alertas e avisos"
            onPress={() => {}}
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.gray, true: colors.primary }}
                thumbColor={colors.white}
              />
            }
          />
          <MenuItem
            icon={Settings}
            title="Preferências"
            subtitle="Configurações gerais"
            onPress={() => Alert.alert('Info', 'Funcionalidade em desenvolvimento')}
          />
        </MenuSection>

        <MenuSection title="Suporte">
          <MenuItem
            icon={LogOut}
            title="Sair"
            onPress={handleLogout}
            danger
          />
        </MenuSection>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEditModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.editModalContent}>
            <Text style={styles.modalTitle}>Editar Perfil</Text>
            
            <View style={styles.editForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nome Completo</Text>
                <TextInput
                  style={styles.editInput}
                  value={editData.name}
                  onChangeText={(text) => setEditData({...editData, name: text})}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Telefone</Text>
                <TextInput
                  style={styles.editInput}
                  value={editData.phone}
                  onChangeText={(text) => setEditData({...editData, phone: text})}
                  keyboardType="phone-pad"
                />
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowEditModal(false)}>
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={() => setShowEditModal(false)}>
                <Text style={styles.saveButtonText}>Salvar</Text>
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    position: 'relative',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.success,
    borderWidth: 3,
    borderColor: colors.white,
  },
  cameraButton: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileRating: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  profileTrips: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  editButton: {
    padding: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 20,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
  },
  menuSection: {
    marginBottom: 32,
  },
  menuSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemIconDanger: {
    backgroundColor: '#ffebee',
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  menuItemTitleDanger: {
    color: colors.danger,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: colors.darkGray,
    marginTop: 2,
  },
  menuItemRight: {
    marginLeft: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  editModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  editForm: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 8,
  },
  editInput: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: colors.secondary,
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
  saveButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
});