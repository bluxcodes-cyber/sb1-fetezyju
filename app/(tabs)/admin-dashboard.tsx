import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, Users, Car, GraduationCap, DollarSign, TriangleAlert as AlertTriangle, MapPin, Calendar, Activity, Target, Zap, Eye, Filter, Download, Bell } from 'lucide-react-native';
import AdminService, { DashboardStats } from '@/services/AdminService';
import { useAuth } from '@/contexts/AuthContext';

const { width } = Dimensions.get('window');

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

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [selectedCity, setSelectedCity] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState<DashboardStats | null>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();

  useEffect(() => {
    if (user?.role === 'admin') {
      loadDashboardData();
      loadAlerts();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const stats = await AdminService.getDashboardStats();
      setDashboardData(stats);
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAlerts = async () => {
    try {
      const systemAlerts = await AdminService.getSystemAlerts();
      setAlerts(systemAlerts);
    } catch (error) {
      console.error('Erro ao carregar alertas:', error);
    }
  };

  if (loading || !dashboardData) {
    return (
      <SafeAreaView style={styles.container}>
        <Logo />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando dashboard...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Painel Administrativo</Text>
    </View>
  );

  const OverviewCards = () => (
    <View style={styles.overviewContainer}>
      <View style={styles.overviewRow}>
        <View style={styles.overviewCard}>
          <Users size={24} color={colors.secondary} />
          <Text style={styles.overviewNumber}>
            {(dashboardData.totalUsers / 1000).toFixed(1)}k
          </Text>
          <Text style={styles.overviewLabel}>Usuários</Text>
          <View style={styles.growthIndicator}>
            <TrendingUp size={12} color={colors.success} />
            <Text style={styles.growthText}>+{dashboardData.monthlyGrowth}%</Text>
          </View>
        </View>
        
        <View style={styles.overviewCard}>
          <Car size={24} color={colors.info} />
          <Text style={styles.overviewNumber}>
            {(dashboardData.totalRides / 1000).toFixed(0)}k
          </Text>
          <Text style={styles.overviewLabel}>Corridas</Text>
          <Text style={styles.activeNow}>{dashboardData.ridesStats.activeNow} ativas</Text>
        </View>
      </View>
      
      <View style={styles.overviewRow}>
        <View style={styles.overviewCard}>
          <GraduationCap size={24} color={colors.warning} />
          <Text style={styles.overviewNumber}>
            {(dashboardData.totalLessons / 1000).toFixed(1)}k
          </Text>
          <Text style={styles.overviewLabel}>Aulas</Text>
          <Text style={styles.activeNow}>{dashboardData.lessonsStats.activeNow} ativas</Text>
        </View>
        
        <View style={styles.overviewCard}>
          <DollarSign size={24} color={colors.success} />
          <Text style={styles.overviewNumber}>
            R$ {(dashboardData.totalRevenue / 1000000).toFixed(1)}M
          </Text>
          <Text style={styles.overviewLabel}>Receita</Text>
          <View style={styles.growthIndicator}>
            <TrendingUp size={12} color={colors.success} />
            <Text style={styles.growthText}>+15.2%</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const AlertsPanel = () => (
    <View style={styles.alertsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Alertas Críticos</Text>
        <TouchableOpacity 
          style={styles.alertsBadge}
          onPress={() => setShowAlerts(true)}>
          <Bell size={16} color={colors.white} />
          <Text style={styles.alertsCount}>{alerts.length}</Text>
        </TouchableOpacity>
      </View>
      
      {alerts.slice(0, 2).map((alert) => (
        <TouchableOpacity key={alert.id} style={styles.alertCard}>
          <View style={[
            styles.alertIcon,
            alert.severity === 'danger' ? styles.alertDanger :
            alert.severity === 'warning' ? styles.alertWarning : styles.alertInfo
          ]}>
            <AlertTriangle size={16} color={colors.white} />
          </View>
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>{alert.title}</Text>
            <Text style={styles.alertDescription}>{alert.description}</Text>
            <Text style={styles.alertTime}>{alert.time}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const RevenueChart = () => (
    <View style={styles.chartContainer}>
      <View style={styles.chartHeader}>
        <Text style={styles.chartTitle}>Receita Mensal</Text>
        <TouchableOpacity style={styles.chartFilter}>
          <Filter size={16} color={colors.secondary} />
        </TouchableOpacity>
      </View>
      <View style={styles.mockChart}>
        <Text style={styles.mockChartText}>📈 Gráfico de Receita</Text>
        <Text style={styles.mockChartSubtext}>Jan: R$ 45k → Jun: R$ 67k (+15.2%)</Text>
      </View>
    </View>
  );

  const UserGrowthChart = () => (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>Crescimento de Usuários (7 dias)</Text>
      <View style={styles.mockChart}>
        <Text style={styles.mockChartText}>📊 Gráfico de Barras</Text>
        <Text style={styles.mockChartSubtext}>Seg: 120 → Dom: 134 usuários/dia</Text>
      </View>
    </View>
  );

  const RevenueDistribution = () => (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>Distribuição de Receita</Text>
      <View style={styles.mockChart}>
        <Text style={styles.mockChartText}>🥧 Gráfico Pizza</Text>
        <Text style={styles.mockChartSubtext}>Corridas: 65% • Aulas: 25% • Assinaturas: 10%</Text>
      </View>
    </View>
  );

  const QuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.sectionTitle}>Ações Rápidas</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionCard}>
          <Users size={24} color={colors.secondary} />
          <Text style={styles.actionTitle}>Gerenciar Usuários</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard}>
          <DollarSign size={24} color={colors.success} />
          <Text style={styles.actionTitle}>Ajustar Preços</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard}>
          <Download size={24} color={colors.info} />
          <Text style={styles.actionTitle}>Exportar Dados</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard}>
          <MapPin size={24} color={colors.warning} />
          <Text style={styles.actionTitle}>Mapa de Calor</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const LiveMetrics = () => (
    <View style={styles.liveMetricsContainer}>
      <Text style={styles.sectionTitle}>Métricas em Tempo Real</Text>
      <View style={styles.metricsGrid}>
        <View style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <Activity size={20} color={colors.success} />
            <Text style={styles.metricValue}>{dashboardData.rides.activeNow}</Text>
          </View>
          <Text style={styles.metricLabel}>Corridas Ativas</Text>
          <Text style={styles.metricChange}>+5 nos últimos 10min</Text>
        </View>
        
        <View style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <GraduationCap size={20} color={colors.warning} />
            <Text style={styles.metricValue}>{dashboardData.lessons.activeNow}</Text>
          </View>
          <Text style={styles.metricLabel}>Aulas Ativas</Text>
          <Text style={styles.metricChange}>+2 nos últimos 30min</Text>
        </View>
        
        <View style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <Eye size={20} color={colors.info} />
            <Text style={styles.metricValue}>{dashboardData.overview.activeUsers}</Text>
          </View>
          <Text style={styles.metricLabel}>Usuários Online</Text>
          <Text style={styles.metricChange}>78% do total</Text>
        </View>
        
        <View style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <Target size={20} color={colors.secondary} />
            <Text style={styles.metricValue}>4.75</Text>
          </View>
          <Text style={styles.metricLabel}>Avaliação Média</Text>
          <Text style={styles.metricChange}>+0.1 este mês</Text>
        </View>
      </View>
    </View>
  );

  const PerformanceIndicators = () => (
    <View style={styles.performanceContainer}>
      <Text style={styles.sectionTitle}>Indicadores de Performance</Text>
      
      <View style={styles.kpiGrid}>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiTitle}>Taxa de Conversão</Text>
          <Text style={styles.kpiValue}>94.2%</Text>
          <View style={styles.kpiBar}>
            <View style={[styles.kpiFill, { width: '94%', backgroundColor: colors.success }]} />
          </View>
          <Text style={styles.kpiSubtext}>Corridas aceitas vs solicitadas</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Text style={styles.kpiTitle}>Tempo Médio de Resposta</Text>
          <Text style={styles.kpiValue}>2.3min</Text>
          <View style={styles.kpiBar}>
            <View style={[styles.kpiFill, { width: '76%', backgroundColor: colors.warning }]} />
          </View>
          <Text style={styles.kpiSubtext}>Aceitação de corridas</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Text style={styles.kpiTitle}>Taxa de Cancelamento</Text>
          <Text style={styles.kpiValue}>5.8%</Text>
          <View style={styles.kpiBar}>
            <View style={[styles.kpiFill, { width: '6%', backgroundColor: colors.danger }]} />
          </View>
          <Text style={styles.kpiSubtext}>Abaixo da meta (&lt; 8%)</Text>
        </View>
      </View>
    </View>
  );

  const CityBreakdown = () => (
    <View style={styles.cityContainer}>
      <Text style={styles.sectionTitle}>Performance por Cidade</Text>
      
      <View style={styles.cityList}>
        {[
          { city: 'São Paulo', users: dashboardData.usersByRole.students, revenue: dashboardData.revenueByService.rides, growth: 15.2 },
          { city: 'Rio de Janeiro', users: Math.floor(dashboardData.usersByRole.students * 0.3), revenue: dashboardData.revenueByService.lessons, growth: 8.7 },
          { city: 'Belo Horizonte', users: Math.floor(dashboardData.usersByRole.students * 0.2), revenue: dashboardData.revenueByService.subscriptions, growth: 12.1 },
          { city: 'Brasília', users: Math.floor(dashboardData.usersByRole.students * 0.1), revenue: dashboardData.totalRevenue * 0.1, growth: 6.8 },
        ].map((city, index) => (
          <View key={index} style={styles.cityCard}>
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>{city.city}</Text>
              <Text style={styles.cityUsers}>{city.users.toLocaleString()} usuários</Text>
            </View>
            <View style={styles.cityMetrics}>
              <Text style={styles.cityRevenue}>
                R$ {(city.revenue / 1000).toFixed(0)}k
              </Text>
              <View style={styles.cityGrowth}>
                <TrendingUp size={12} color={colors.success} />
                <Text style={styles.cityGrowthText}>+{city.growth}%</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const FiltersModal = () => (
    <Modal
      visible={showFilters}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilters(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.filtersModalContent}>
          <Text style={styles.modalTitle}>Filtros Avançados</Text>
          
          <View style={styles.filterSection}>
            <Text style={styles.filterLabel}>Período</Text>
            <View style={styles.filterOptions}>
              {['Hoje', 'Esta Semana', 'Este Mês', 'Últimos 3 Meses'].map((period, index) => (
                <TouchableOpacity 
                  key={index}
                  style={[
                    styles.filterOption,
                    selectedPeriod === period.toLowerCase().replace(' ', '_') && styles.filterOptionSelected
                  ]}
                  onPress={() => setSelectedPeriod(period.toLowerCase().replace(' ', '_'))}>
                  <Text style={[
                    styles.filterOptionText,
                    selectedPeriod === period.toLowerCase().replace(' ', '_') && styles.filterOptionTextSelected
                  ]}>
                    {period}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.filterSection}>
            <Text style={styles.filterLabel}>Cidade</Text>
            <View style={styles.filterOptions}>
              {['Todas', 'São Paulo', 'Rio de Janeiro', 'Belo Horizonte'].map((city, index) => (
                <TouchableOpacity 
                  key={index}
                  style={[
                    styles.filterOption,
                    selectedCity === city.toLowerCase().replace(' ', '_') && styles.filterOptionSelected
                  ]}
                  onPress={() => setSelectedCity(city.toLowerCase().replace(' ', '_'))}>
                  <Text style={[
                    styles.filterOptionText,
                    selectedCity === city.toLowerCase().replace(' ', '_') && styles.filterOptionTextSelected
                  ]}>
                    {city}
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
              <Text style={styles.applyButtonText}>Aplicar Filtros</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const AlertsModal = () => (
    <Modal
      visible={showAlerts}
      transparent
      animationType="slide"
      onRequestClose={() => setShowAlerts(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.alertsModalContent}>
          <Text style={styles.modalTitle}>Todos os Alertas</Text>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            {alerts.map((alert) => (
              <View key={alert.id} style={styles.alertFullCard}>
                <View style={[
                  styles.alertFullIcon,
                  alert.severity === 'danger' ? styles.alertDanger :
                  alert.severity === 'warning' ? styles.alertWarning : styles.alertInfo
                ]}>
                  <AlertTriangle size={20} color={colors.white} />
                </View>
                <View style={styles.alertFullContent}>
                  <Text style={styles.alertFullTitle}>{alert.title}</Text>
                  <Text style={styles.alertFullDescription}>{alert.description}</Text>
                  <Text style={styles.alertFullTime}>{alert.time}</Text>
                </View>
                <TouchableOpacity style={styles.alertAction}>
                  <Text style={styles.alertActionText}>Resolver</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
          
          <TouchableOpacity 
            style={styles.closeModalButton}
            onPress={() => setShowAlerts(false)}>
            <Text style={styles.closeModalButtonText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  if (user?.role !== 'admin') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.unauthorizedContainer}>
          <Text style={styles.unauthorizedText}>Acesso negado</Text>
          <Text style={styles.unauthorizedSubtext}>Apenas administradores podem acessar esta área</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setShowFilters(true)}>
          <Filter size={20} color={colors.secondary} />
          <Text style={styles.filterButtonText}>Filtros</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.refreshButton}>
          <Activity size={20} color={colors.success} />
          <Text style={styles.refreshButtonText}>Ao Vivo</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <OverviewCards />
        <AlertsPanel />
        <LiveMetrics />
        <RevenueChart />
        <UserGrowthChart />
        <RevenueDistribution />
        <PerformanceIndicators />
        <CityBreakdown />
        <QuickActions />
      </ScrollView>

      <FiltersModal />
      <AlertsModal />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.gray,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
    marginLeft: 8,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  refreshButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    marginLeft: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  overviewContainer: {
    marginVertical: 16,
  },
  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  overviewNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  overviewLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
  },
  growthIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  growthText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.success,
    marginLeft: 4,
  },
  activeNow: {
    fontSize: 12,
    color: colors.info,
    marginTop: 4,
    fontWeight: '600',
  },
  alertsContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  alertsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.danger,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  alertsCount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
    marginLeft: 4,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  alertIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  alertDanger: {
    backgroundColor: colors.danger,
  },
  alertWarning: {
    backgroundColor: colors.warning,
  },
  alertInfo: {
    backgroundColor: colors.info,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 2,
  },
  alertDescription: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 2,
  },
  alertTime: {
    fontSize: 11,
    color: colors.darkGray,
    opacity: 0.7,
  },
  chartContainer: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  chartFilter: {
    padding: 8,
  },
  chart: {
    borderRadius: 16,
  },
  mockChart: {
    height: 180,
    backgroundColor: colors.gray,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  mockChartText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  mockChartSubtext: {
    fontSize: 14,
    color: colors.darkGray,
    textAlign: 'center',
  },
  liveMetricsContainer: {
    marginBottom: 24,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    width: '48%',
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
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  metricLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
  },
  metricChange: {
    fontSize: 11,
    color: colors.success,
    fontWeight: '600',
  },
  performanceContainer: {
    marginBottom: 24,
  },
  kpiGrid: {
    gap: 12,
  },
  kpiCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  kpiTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  kpiValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  kpiBar: {
    height: 6,
    backgroundColor: colors.gray,
    borderRadius: 3,
    marginBottom: 8,
  },
  kpiFill: {
    height: '100%',
    borderRadius: 3,
  },
  kpiSubtext: {
    fontSize: 12,
    color: colors.darkGray,
  },
  cityContainer: {
    marginBottom: 24,
  },
  cityList: {
    gap: 12,
  },
  cityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  cityUsers: {
    fontSize: 12,
    color: colors.darkGray,
  },
  cityMetrics: {
    alignItems: 'flex-end',
  },
  cityRevenue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: 4,
  },
  cityGrowth: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityGrowthText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.success,
    marginLeft: 4,
  },
  quickActionsContainer: {
    marginBottom: 32,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  filtersModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '70%',
  },
  alertsModalContent: {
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
  alertFullCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  alertFullIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  alertFullContent: {
    flex: 1,
  },
  alertFullTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  alertFullDescription: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 4,
  },
  alertFullTime: {
    fontSize: 12,
    color: colors.darkGray,
    opacity: 0.7,
  },
  alertAction: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  alertActionText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  closeModalButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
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
});