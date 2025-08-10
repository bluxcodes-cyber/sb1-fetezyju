import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Download, 
  FileText, 
  Calendar, 
  Mail, 
  Share, 
  TrendingUp, 
  DollarSign,
  Users,
  Car,
  GraduationCap,
  MapPin,
  Clock,
  Target,
  Zap,
  Percent,
  Star
} from 'lucide-react-native';
import { Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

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

const chartConfig = {
  backgroundColor: colors.white,
  backgroundGradientFrom: colors.white,
  backgroundGradientTo: colors.white,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(16, 40, 71, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(108, 117, 125, ${opacity})`,
  style: {
    borderRadius: 16,
  },
};

const reportsData = {
  financial: {
    totalRevenue: 2456789.50,
    ridesRevenue: 1456789.30,
    lessonsRevenue: 999999.20,
    platformFees: 456789.10,
    payouts: 1999999.40,
    netProfit: 456790.10,
    monthlyGrowth: 15.2,
  },
  operational: {
    totalRides: 89234,
    completedRides: 84567,
    cancelledRides: 4667,
    totalLessons: 5678,
    completedLessons: 5234,
    cancelledLessons: 444,
    averageRideTime: 18.5,
    averageLessonDuration: 65,
  },
  users: {
    totalUsers: 15847,
    activeUsers: 12456,
    newUsersThisMonth: 1234,
    retentionRate: 78.5,
    averageRating: 4.7,
  },
  geographic: [
    { city: 'São Paulo', revenue: 1234567, rides: 45678, lessons: 2345 },
    { city: 'Rio de Janeiro', revenue: 987654, rides: 34567, lessons: 1876 },
    { city: 'Belo Horizonte', revenue: 654321, rides: 23456, lessons: 1234 },
    { city: 'Brasília', revenue: 543210, rides: 19876, lessons: 987 },
  ],
};

const ridesVsLessonsData = {
  labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
  datasets: [
    {
      data: [120, 145, 167, 189, 234, 278, 198],
      color: (opacity = 1) => `rgba(16, 40, 71, ${opacity})`,
      strokeWidth: 2,
    },
    {
      data: [45, 56, 67, 78, 89, 98, 76],
      color: (opacity = 1) => `rgba(255, 222, 89, ${opacity})`,
      strokeWidth: 2,
    },
  ],
};

const mockChart = {
  mockChart: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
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
};

export default function AdminReports() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState('financial');

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Relatórios e Analytics</Text>
    </View>
  );

  const ReportSelector = () => (
    <View style={styles.reportSelector}>
      {[
        { key: 'financial', label: 'Financeiro', icon: DollarSign },
        { key: 'operational', label: 'Operacional', icon: Target },
        { key: 'users', label: 'Usuários', icon: Users },
        { key: 'geographic', label: 'Geográfico', icon: MapPin },
      ].map((report) => (
        <TouchableOpacity
          key={report.key}
          style={[
            styles.reportButton,
            selectedReport === report.key && styles.reportButtonActive
          ]}
          onPress={() => setSelectedReport(report.key)}>
          <report.icon 
            size={20} 
            color={selectedReport === report.key ? colors.secondary : colors.darkGray} 
          />
          <Text style={[
            styles.reportButtonText,
            selectedReport === report.key && styles.reportButtonTextActive
          ]}>
            {report.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const FinancialReport = () => (
    <View style={styles.reportContent}>
      <View style={styles.kpiGrid}>
        <View style={styles.kpiCard}>
          <DollarSign size={24} color={colors.success} />
          <Text style={styles.kpiValue}>
            R$ {(reportsData.financial.totalRevenue / 1000000).toFixed(1)}M
          </Text>
          <Text style={styles.kpiLabel}>Receita Total</Text>
          <View style={styles.kpiGrowth}>
            <TrendingUp size={12} color={colors.success} />
            <Text style={styles.kpiGrowthText}>+{reportsData.financial.monthlyGrowth}%</Text>
          </View>
        </View>
        
        <View style={styles.kpiCard}>
          <Target size={24} color={colors.info} />
          <Text style={styles.kpiValue}>
            R$ {(reportsData.financial.netProfit / 1000).toFixed(0)}k
          </Text>
          <Text style={styles.kpiLabel}>Lucro Líquido</Text>
          <Text style={styles.kpiSubtext}>Este mês</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Percent size={24} color={colors.warning} />
          <Text style={styles.kpiValue}>
            {((reportsData.financial.platformFees / reportsData.financial.totalRevenue) * 100).toFixed(1)}%
          </Text>
          <Text style={styles.kpiLabel}>Taxa Plataforma</Text>
          <Text style={styles.kpiSubtext}>Média</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Zap size={24} color={colors.secondary} />
          <Text style={styles.kpiValue}>
            R$ {(reportsData.financial.payouts / 1000000).toFixed(1)}M
          </Text>
          <Text style={styles.kpiLabel}>Pagamentos</Text>
          <Text style={styles.kpiSubtext}>Para parceiros</Text>
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Receita Mensal (Últimos 6 meses)</Text>
        <View style={mockChart.mockChart}>
          <Text style={mockChart.mockChartText}>📊 Gráfico de Receita</Text>
          <Text style={mockChart.mockChartSubtext}>Jan: R$ 180k → Jun: R$ 255k (+15.2%)</Text>
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Distribuição de Receita</Text>
        <View style={mockChart.mockChart}>
          <Text style={mockChart.mockChartText}>🥧 Gráfico Pizza</Text>
          <Text style={mockChart.mockChartSubtext}>Corridas: 65% • Aulas: 35%</Text>
        </View>
      </View>
    </View>
  );

  const OperationalReport = () => (
    <View style={styles.reportContent}>
      <View style={styles.kpiGrid}>
        <View style={styles.kpiCard}>
          <Car size={24} color={colors.secondary} />
          <Text style={styles.kpiValue}>
            {(reportsData.operational.totalRides / 1000).toFixed(0)}k
          </Text>
          <Text style={styles.kpiLabel}>Total Corridas</Text>
          <Text style={styles.kpiSubtext}>
            {((reportsData.operational.completedRides / reportsData.operational.totalRides) * 100).toFixed(1)}% concluídas
          </Text>
        </View>
        
        <View style={styles.kpiCard}>
          <GraduationCap size={24} color={colors.warning} />
          <Text style={styles.kpiValue}>
            {(reportsData.operational.totalLessons / 1000).toFixed(1)}k
          </Text>
          <Text style={styles.kpiLabel}>Total Aulas</Text>
          <Text style={styles.kpiSubtext}>
            {((reportsData.operational.completedLessons / reportsData.operational.totalLessons) * 100).toFixed(1)}% concluídas
          </Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Clock size={24} color={colors.info} />
          <Text style={styles.kpiValue}>{reportsData.operational.averageRideTime}min</Text>
          <Text style={styles.kpiLabel}>Tempo Médio</Text>
          <Text style={styles.kpiSubtext}>Por corrida</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Target size={24} color={colors.success} />
          <Text style={styles.kpiValue}>{reportsData.operational.averageLessonDuration}min</Text>
          <Text style={styles.kpiLabel}>Duração Aula</Text>
          <Text style={styles.kpiSubtext}>Média</Text>
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Corridas vs Aulas (7 dias)</Text>
        <LineChart
          data={ridesVsLessonsData}
          width={width - 48}
          height={200}
          chartConfig={chartConfig}
          style={styles.chart}
        />
      </View>
    </View>
  );

  const UsersReport = () => (
    <View style={styles.reportContent}>
      <View style={styles.kpiGrid}>
        <View style={styles.kpiCard}>
          <Users size={24} color={colors.secondary} />
          <Text style={styles.kpiValue}>
            {(reportsData.users.totalUsers / 1000).toFixed(1)}k
          </Text>
          <Text style={styles.kpiLabel}>Total Usuários</Text>
          <Text style={styles.kpiSubtext}>
            {((reportsData.users.activeUsers / reportsData.users.totalUsers) * 100).toFixed(1)}% ativos
          </Text>
        </View>
        
        <View style={styles.kpiCard}>
          <TrendingUp size={24} color={colors.success} />
          <Text style={styles.kpiValue}>+{reportsData.users.newUsersThisMonth}</Text>
          <Text style={styles.kpiLabel}>Novos Usuários</Text>
          <Text style={styles.kpiSubtext}>Este mês</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Target size={24} color={colors.info} />
          <Text style={styles.kpiValue}>{reportsData.users.retentionRate}%</Text>
          <Text style={styles.kpiLabel}>Retenção</Text>
          <Text style={styles.kpiSubtext}>30 dias</Text>
        </View>
        
        <View style={styles.kpiCard}>
          <Star size={24} color={colors.warning} />
          <Text style={styles.kpiValue}>{reportsData.users.averageRating}</Text>
          <Text style={styles.kpiLabel}>Avaliação Média</Text>
          <Text style={styles.kpiSubtext}>Geral</Text>
        </View>
      </View>
    </View>
  );

  const GeographicReport = () => (
    <View style={styles.reportContent}>
      <Text style={styles.sectionTitle}>Performance por Cidade</Text>
      
      {reportsData.geographic.map((city, index) => (
        <View key={index} style={styles.cityReportCard}>
          <View style={styles.cityReportHeader}>
            <Text style={styles.cityReportName}>{city.city}</Text>
            <Text style={styles.cityReportRevenue}>
              R$ {(city.revenue / 1000).toFixed(0)}k
            </Text>
          </View>
          
          <View style={styles.cityReportStats}>
            <View style={styles.cityReportStat}>
              <Car size={16} color={colors.secondary} />
              <Text style={styles.cityReportStatText}>{city.rides} corridas</Text>
            </View>
            <View style={styles.cityReportStat}>
              <GraduationCap size={16} color={colors.warning} />
              <Text style={styles.cityReportStatText}>{city.lessons} aulas</Text>
            </View>
          </View>
          
          <View style={styles.cityReportBar}>
            <View style={[
              styles.cityReportFill,
              { width: `${(city.revenue / 1234567) * 100}%` }
            ]} />
          </View>
        </View>
      ))}
    </View>
  );

  const ExportModal = () => (
    <Modal
      visible={showExportModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowExportModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.exportModalContent}>
          <Text style={styles.modalTitle}>Exportar Relatório</Text>
          
          <View style={styles.exportOptions}>
            <TouchableOpacity 
              style={styles.exportOption}
              onPress={() => {
                Alert.alert('Sucesso', 'Relatório PDF gerado com sucesso!');
                setShowExportModal(false);
              }}>
              <FileText size={24} color={colors.danger} />
              <Text style={styles.exportOptionTitle}>Exportar PDF</Text>
              <Text style={styles.exportOptionSubtitle}>Relatório completo formatado</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.exportOption}
              onPress={() => {
                Alert.alert('Sucesso', 'Dados Excel exportados com sucesso!');
                setShowExportModal(false);
              }}>
              <Download size={24} color={colors.success} />
              <Text style={styles.exportOptionTitle}>Exportar Excel</Text>
              <Text style={styles.exportOptionSubtitle}>Dados brutos para análise</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.exportOption}
              onPress={() => {
                Alert.alert('Sucesso', 'Relatório agendado para envio!');
                setShowExportModal(false);
              }}>
              <Mail size={24} color={colors.info} />
              <Text style={styles.exportOptionTitle}>Enviar por E-mail</Text>
              <Text style={styles.exportOptionSubtitle}>Agendar envio automático</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.exportOption}
              onPress={() => {
                Alert.alert('Sucesso', 'Link de compartilhamento gerado!');
                setShowExportModal(false);
              }}>
              <Share size={24} color={colors.warning} />
              <Text style={styles.exportOptionTitle}>Compartilhar</Text>
              <Text style={styles.exportOptionSubtitle}>Gerar link público</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={styles.closeModalButton}
            onPress={() => setShowExportModal(false)}>
            <Text style={styles.closeModalButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'financial':
        return <FinancialReport />;
      case 'operational':
        return <OperationalReport />;
      case 'users':
        return <UsersReport />;
      case 'geographic':
        return <GeographicReport />;
      default:
        return <FinancialReport />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <View style={styles.header}>
        <View style={styles.periodSelector}>
          {[
            { key: 'day', label: 'Hoje' },
            { key: 'week', label: 'Semana' },
            { key: 'month', label: 'Mês' },
            { key: 'year', label: 'Ano' },
          ].map((period) => (
            <TouchableOpacity
              key={period.key}
              style={[
                styles.periodButton,
                selectedPeriod === period.key && styles.periodButtonActive
              ]}
              onPress={() => setSelectedPeriod(period.key)}>
              <Text style={[
                styles.periodButtonText,
                selectedPeriod === period.key && styles.periodButtonTextActive
              ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <TouchableOpacity 
          style={styles.exportButton}
          onPress={() => setShowExportModal(true)}>
          <Download size={20} color={colors.white} />
          <Text style={styles.exportButtonText}>Exportar</Text>
        </TouchableOpacity>
      </View>
      
      <ReportSelector />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderReportContent()}
      </ScrollView>

      <ExportModal />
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
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: colors.primary,
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
  },
  periodButtonTextActive: {
    color: colors.secondary,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  exportButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
    marginLeft: 8,
  },
  reportSelector: {
    flexDirection: 'row',
    backgroundColor: colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  reportButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 2,
  },
  reportButtonActive: {
    backgroundColor: colors.primary,
  },
  reportButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.darkGray,
    marginLeft: 4,
  },
  reportButtonTextActive: {
    color: colors.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  reportContent: {
    paddingVertical: 16,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  kpiCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  kpiValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  kpiLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
    textAlign: 'center',
  },
  kpiSubtext: {
    fontSize: 10,
    color: colors.darkGray,
    marginTop: 2,
    opacity: 0.7,
  },
  kpiGrowth: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  kpiGrowthText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.success,
    marginLeft: 4,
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
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  chart: {
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  cityReportCard: {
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
  cityReportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cityReportName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  cityReportRevenue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
  },
  cityReportStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cityReportStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityReportStatText: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 8,
  },
  cityReportBar: {
    height: 6,
    backgroundColor: colors.gray,
    borderRadius: 3,
  },
  cityReportFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  exportModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  exportOptions: {
    gap: 16,
    marginBottom: 24,
  },
  exportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 20,
  },
  exportOptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 16,
    flex: 1,
  },
  exportOptionSubtitle: {
    fontSize: 12,
    color: colors.darkGray,
    marginLeft: 16,
    flex: 1,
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
});