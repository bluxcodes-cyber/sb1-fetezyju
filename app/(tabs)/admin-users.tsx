import React, { useState } from 'react';
import { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Users, Search, Filter, MoveVertical as MoreVertical, UserCheck, UserX, CreditCard as Edit3, Trash2, Star, MapPin, Calendar, DollarSign, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Clock } from 'lucide-react-native';
import AdminService, { UserWithDetails } from '@/services/AdminService';
import ApprovalService from '@/services/ApprovalService';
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

export default function AdminUsers() {
  const [users, setUsers] = useState<UserWithDetails[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<any[]>([]);
  const [searchText, setSearchText] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const { user: currentUser } = useAuth();

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      loadUsers();
      loadPendingApprovals();
    }
  }, [currentUser, selectedRole, selectedCity]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const filters = {
        role: selectedRole !== 'all' ? selectedRole : undefined,
        city: selectedCity !== 'all' ? selectedCity : undefined,
      };
      
      const usersData = await AdminService.getAllUsers(filters);
      setUsers(usersData);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPendingApprovals = async () => {
    try {
      const approvals = await ApprovalService.getPendingApprovals();
      setPendingApprovals(approvals);
    } catch (error) {
      console.error('Erro ao carregar aprovações pendentes:', error);
    }
  };

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Gerenciar Usuários</Text>
    </View>
  );

  const getRoleLabel = (role: string) => {
    const labels = {
      student: 'Aluno',
      instructor: 'Instrutor',
      driver: 'Motorista',
      admin: 'Admin',
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return colors.success;
      case 'pending': return colors.warning;
      case 'suspended': return colors.danger;
      default: return colors.darkGray;
    }
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      verified: 'Verificado',
      pending: 'Pendente',
      suspended: 'Suspenso',
    };
    return labels[status as keyof typeof labels] || status;
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchText.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesCity = selectedCity === 'all' || user.city === selectedCity;
    
    return matchesSearch && matchesRole && matchesCity;
  });

  if (currentUser?.role !== 'admin') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.unauthorizedContainer}>
          <Text style={styles.unauthorizedText}>Acesso negado</Text>
          <Text style={styles.unauthorizedSubtext}>Apenas administradores podem acessar esta área</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleUserAction = (userId: string, action: string) => {
    const executeAction = async () => {
      try {
        switch (action) {
          case 'activate':
            await AdminService.updateUserStatus(userId, { isActive: true });
            break;
          case 'suspend':
            await AdminService.updateUserStatus(userId, { isActive: false });
            break;
          case 'approve':
            const approval = pendingApprovals.find(a => a.user_id === userId);
            if (approval && currentUser) {
              await ApprovalService.approveRequest(approval.id, currentUser.id);
            }
            break;
          case 'reject':
            const rejectionApproval = pendingApprovals.find(a => a.user_id === userId);
            if (rejectionApproval && currentUser) {
              await ApprovalService.rejectRequest(rejectionApproval.id, currentUser.id, 'Documentos incompletos ou inválidos');
            }
            break;
          case 'delete':
            await AdminService.deleteUser(userId);
            break;
        }
        
        // Recarregar lista de usuários
        await loadUsers();
        await loadPendingApprovals();
        setShowUserModal(false);
      } catch (error) {
        console.error('Erro ao executar ação:', error);
      }
    };

    executeAction();
  };

  const UserCard = ({ user }: { user: any }) => (
    <TouchableOpacity 
      style={styles.userCard}
      onPress={() => {
        setSelectedUser(user);
        setShowUserModal(true);
      }}>
      <View style={styles.userHeader}>
        <View style={styles.userAvatar}>
          <Text style={styles.userInitial}>
            {user.name.split(' ').map((n: string) => n[0]).join('')}
          </Text>
          <View style={[
            styles.statusIndicator,
            { backgroundColor: user.isActive ? colors.success : colors.danger }
          ]} />
        </View>
        
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.phone || 'Sem telefone'}</Text>
          <View style={styles.userMeta}>
            <View style={[styles.roleBadge, { backgroundColor: user.is_active ? colors.success : colors.danger }]}>
              <Text style={styles.roleText}>{getRoleLabel(user.role)}</Text>
            </View>
            <View style={styles.cityContainer}>
              <MapPin size={12} color={colors.darkGray} />
              <Text style={styles.cityText}>{user.city || 'Não informado'}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.userActions}>
          <TouchableOpacity style={styles.actionButton}>
            <MoreVertical size={20} color={colors.darkGray} />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.userStats}>
        <View style={styles.statItem}>
          <Star size={14} color={colors.primary} />
          <Text style={styles.statText}>{user.rating}</Text>
        </View>
        
        {user.role === 'student' && (
          <>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Corridas:</Text>
              <Text style={styles.statValue}>{user.total_rides}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Aulas:</Text>
              <Text style={styles.statValue}>{user.total_lessons}</Text>
            </View>
            <View style={styles.statItem}>
              <DollarSign size={14} color={colors.success} />
              <Text style={styles.statText}>R$ {user.total_spent?.toFixed(0)}</Text>
            </View>
          </>
        )}
        
        {(user.role === 'instructor' || user.role === 'driver') && (
          <>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>
                {user.role === 'instructor' ? 'Aulas:' : 'Corridas:'}
              </Text>
              <Text style={styles.statValue}>
                {user.role === 'instructor' ? user.total_lessons : user.total_rides}
              </Text>
            </View>
            <View style={styles.statItem}>
              <DollarSign size={14} color={colors.success} />
              <Text style={styles.statText}>R$ {user.total_earnings?.toFixed(0)}</Text>
            </View>
          </>
        )}
        
        <View style={styles.statItem}>
          <Clock size={14} color={colors.darkGray} />
          <Text style={styles.statText}>Online</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const UserModal = () => (
    <Modal
      visible={showUserModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowUserModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.userModalContent}>
          {selectedUser && (
            <>
              <Text style={styles.modalTitle}>Gerenciar Usuário</Text>
              
              <View style={styles.userModalHeader}>
                <View style={styles.userModalAvatar}>
                  <Text style={styles.userModalInitial}>
                    {selectedUser.name.split(' ').map((n: string) => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.userModalInfo}>
                  <Text style={styles.userModalName}>{selectedUser.name}</Text>
                  <Text style={styles.userModalEmail}>{selectedUser.phone || 'Sem telefone'}</Text>
                  <Text style={styles.userModalRole}>{getRoleLabel(selectedUser.role)}</Text>
                </View>
              </View>
              
              <View style={styles.userModalStats}>
                <View style={styles.modalStatCard}>
                  <Text style={styles.modalStatLabel}>Status</Text>
                  <Text style={[
                    styles.modalStatValue,
                    { color: selectedUser.is_active ? colors.success : colors.danger }
                  ]}>
                    {selectedUser.is_active ? 'Ativo' : 'Inativo'}
                  </Text>
                </View>
                <View style={styles.modalStatCard}>
                  <Text style={styles.modalStatLabel}>Avaliação</Text>
                  <Text style={styles.modalStatValue}>{selectedUser.rating}</Text>
                </View>
                <View style={styles.modalStatCard}>
                  <Text style={styles.modalStatLabel}>Cidade</Text>
                  <Text style={styles.modalStatValue}>{selectedUser.city || 'N/A'}</Text>
                </View>
                <View style={styles.modalStatCard}>
                  <Text style={styles.modalStatLabel}>Membro desde</Text>
                  <Text style={styles.modalStatValue}>
                    {new Date(selectedUser.created_at).toLocaleDateString()}
                  </Text>
                </View>
              </View>
              
              <View style={styles.userActions}>
                <Text style={styles.actionsTitle}>Ações Administrativas</Text>
                
                <View style={styles.actionsList}>
                  <TouchableOpacity 
                    style={[styles.actionItem, styles.actionSuccess]}
                    onPress={() => handleUserAction(selectedUser.id, 'activate')}>
                    <UserCheck size={20} color={colors.success} />
                    <Text style={styles.actionText}>Ativar Usuário</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionItem, styles.actionWarning]}
                    onPress={() => handleUserAction(selectedUser.id, 'suspend')}>
                    <UserX size={20} color={colors.warning} />
                    <Text style={styles.actionText}>Suspender Conta</Text>
                  </TouchableOpacity>
                  
                  {selectedUser.approval_status === 'pending' && (
                    <TouchableOpacity 
                      style={[styles.actionItem, styles.actionSuccess]}
                      onPress={() => handleUserAction(selectedUser.id, 'approve')}>
                      <CheckCircle size={20} color={colors.success} />
                      <Text style={styles.actionText}>Aprovar Documentos</Text>
                    </TouchableOpacity>
                  )}
                  
                  <TouchableOpacity style={[styles.actionItem, styles.actionInfo]}>
                    <Edit3 size={20} color={colors.info} />
                    <Text style={styles.actionText}>Editar Dados</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionItem, styles.actionDanger]}
                    onPress={() => handleUserAction(selectedUser.id, 'delete')}>
                    <Trash2 size={20} color={colors.danger} />
                    <Text style={styles.actionText}>Remover Usuário</Text>
                  </TouchableOpacity>
                </View>
              </View>
              
              <TouchableOpacity 
                style={styles.closeModalButton}
                onPress={() => setShowUserModal(false)}>
                <Text style={styles.closeModalButtonText}>Fechar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );

  const FiltersModal = () => (
    <Modal
      visible={showFilters}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilters(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.filtersModalContent}>
          <Text style={styles.modalTitle}>Filtros</Text>
          
          <View style={styles.filterSection}>
            <Text style={styles.filterLabel}>Tipo de Usuário</Text>
            <View style={styles.filterOptions}>
              {[
                { key: 'all', label: 'Todos' },
                { key: 'student', label: 'Alunos' },
                { key: 'instructor', label: 'Instrutores' },
                { key: 'driver', label: 'Motoristas' },
              ].map((option) => (
                <TouchableOpacity 
                  key={option.key}
                  style={[
                    styles.filterOption,
                    selectedRole === option.key && styles.filterOptionSelected
                  ]}
                  onPress={() => setSelectedRole(option.key)}>
                  <Text style={[
                    styles.filterOptionText,
                    selectedRole === option.key && styles.filterOptionTextSelected
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.filterSection}>
            <Text style={styles.filterLabel}>Cidade</Text>
            <View style={styles.filterOptions}>
              {[
                { key: 'all', label: 'Todas' },
                { key: 'São Paulo', label: 'São Paulo' },
                { key: 'Rio de Janeiro', label: 'Rio de Janeiro' },
                { key: 'Belo Horizonte', label: 'Belo Horizonte' },
              ].map((option) => (
                <TouchableOpacity 
                  key={option.key}
                  style={[
                    styles.filterOption,
                    selectedCity === option.key && styles.filterOptionSelected
                  ]}
                  onPress={() => setSelectedCity(option.key)}>
                  <Text style={[
                    styles.filterOptionText,
                    selectedCity === option.key && styles.filterOptionTextSelected
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setShowFilters(false)}>
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.applyButton}
              onPress={() => setShowFilters(false)}>
              <Text style={styles.applyButtonText}>Aplicar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Search size={20} color={colors.darkGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar usuários..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={colors.darkGray}
          />
        </View>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setShowFilters(true)}>
          <Filter size={20} color={colors.secondary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.statsHeader}>
        <View style={styles.statHeaderCard}>
          <Text style={styles.statHeaderNumber}>{filteredUsers.length}</Text>
          <Text style={styles.statHeaderLabel}>Usuários Filtrados</Text>
        </View>
        <View style={styles.statHeaderCard}>
          <Text style={styles.statHeaderNumber}>
            {filteredUsers.filter(u => u.isActive).length}
          </Text>
          <Text style={styles.statHeaderLabel}>Ativos</Text>
        </View>
        <View style={styles.statHeaderCard}>
          <Text style={styles.statHeaderNumber}>
            {pendingApprovals.length}
          </Text>
          <Text style={styles.statHeaderLabel}>Aprovações</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Carregando usuários...</Text>
          </View>
        ) : (
          <>
            {pendingApprovals.length > 0 && (
              <View style={styles.pendingApprovalsSection}>
                <Text style={styles.pendingApprovalsTitle}>
                  🔍 Aprovações Pendentes ({pendingApprovals.length})
                </Text>
                {pendingApprovals.map((approval) => (
                  <View key={approval.id} style={styles.approvalCard}>
                    <View style={styles.approvalHeader}>
                      <Text style={styles.approvalUserName}>{approval.user.name}</Text>
                      <View style={styles.approvalType}>
                        <Text style={styles.approvalTypeText}>
                          {approval.request_type === 'instructor' ? 'Instrutor' : 'Motorista'}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.approvalUserInfo}>
                      {approval.user.email} • {approval.user.phone}
                    </Text>
                    <Text style={styles.approvalDate}>
                      Enviado em {new Date(approval.submitted_at).toLocaleDateString('pt-BR')}
                    </Text>
                    <View style={styles.approvalActions}>
                      <TouchableOpacity 
                        style={styles.approveButton}
                        onPress={() => handleUserAction(approval.user_id, 'approve')}>
                        <CheckCircle size={16} color={colors.white} />
                        <Text style={styles.approveButtonText}>Aprovar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.rejectButton}
                        onPress={() => handleUserAction(approval.user_id, 'reject')}>
                        <AlertTriangle size={16} color={colors.white} />
                        <Text style={styles.rejectButtonText}>Rejeitar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </>
        )}
      </ScrollView>

      <UserModal />
      <FiltersModal />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.gray,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  filterButton: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.gray,
  },
  statHeaderCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: 16,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  statHeaderNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  statHeaderLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  userCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    position: 'relative',
  },
  userInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 8,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  roleText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  cityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityText: {
    fontSize: 12,
    color: colors.darkGray,
    marginLeft: 4,
  },
  userActions: {
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
  },
  userStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.gray,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginRight: 4,
  },
  statValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  statText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  userModalContent: {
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
  userModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  userModalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  userModalInitial: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  userModalInfo: {
    flex: 1,
  },
  userModalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  userModalEmail: {
    fontSize: 16,
    color: colors.darkGray,
    marginBottom: 4,
  },
  userModalRole: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  userModalStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  modalStatCard: {
    width: '48%',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  modalStatLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
  },
  modalStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  userActions: {
    marginBottom: 24,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  actionsList: {
    gap: 12,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  actionSuccess: {
    backgroundColor: '#e8f5e8',
  },
  actionWarning: {
    backgroundColor: '#fff8e1',
  },
  actionInfo: {
    backgroundColor: '#e3f2fd',
  },
  actionDanger: {
    backgroundColor: '#ffebee',
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
    marginLeft: 12,
  },
  filtersModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '70%',
  },
  filterSection: {
    marginBottom: 24,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterOption: {
    backgroundColor: colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterOptionSelected: {
    backgroundColor: colors.primary,
  },
  filterOptionText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  filterOptionTextSelected: {
    color: colors.secondary,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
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
  applyButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  closeModalButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeModalButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    fontSize: 18,
    color: colors.secondary,
    fontWeight: '600',
  },
  unauthorizedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  unauthorizedText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.danger,
    marginBottom: 8,
  },
  unauthorizedSubtext: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
  },
  pendingApprovalsSection: {
    backgroundColor: '#fff8e1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  pendingApprovalsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  approvalCard: {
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
  approvalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  approvalUserName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  approvalType: {
    backgroundColor: colors.warning,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  approvalTypeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  approvalUserInfo: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 4,
  },
  approvalDate: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 12,
  },
  approvalActions: {
    flexDirection: 'row',
    gap: 8,
  },
  approveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.success,
    paddingVertical: 12,
    borderRadius: 8,
  },
  approveButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
    marginLeft: 8,
  },
  rejectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.danger,
    paddingVertical: 12,
    borderRadius: 8,
  },
  rejectButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
    marginLeft: 8,
  },
});