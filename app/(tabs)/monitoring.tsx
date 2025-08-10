import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Clock, Database, MapPin, Wifi, HardDrive, Smartphone, TrendingUp, TrendingDown, Zap, Shield, Bug, Settings, RefreshCw, Download, Eye, Target } from 'lucide-react-native';
import ErrorAnalysisService, { ErrorReport, ConflictReport, SystemHealth } from '@/services/ErrorAnalysisService';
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

export default function MonitoringScreen() {
  const [errors, setErrors] = useState<ErrorReport[]>([]);
  const [conflicts, setConflicts] = useState<ConflictReport[]>([]);
  const [systemHealth, setSystemHealth] = useState<SystemHealth | null>(null);
  const [selectedError, setSelectedError] = useState<ErrorReport | null>(null);
  const [selectedConflict, setSelectedConflict] = useState<ConflictReport | null>(null);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('health');
  
  const { user } = useAuth();

  useEffect(() => {
    initializeMonitoring();
  }, []);

  const initializeMonitoring = async () => {
    try {
      await ErrorAnalysisService.initializeErrorTracking();
      await loadMonitoringData();
    } catch (error) {
      console.error('Erro ao inicializar monitoramento:', error);
    }
  };

  const loadMonitoringData = async () => {
    try {
      const health = await ErrorAnalysisService.performHealthCheck();
      const errorReports = ErrorAnalysisService.getErrors();
      const conflictReports = ErrorAnalysisService.getConflicts();
      
      setSystemHealth(health);
      setErrors(errorReports);
      setConflicts(conflictReports);
    } catch (error) {
      console.error('Erro ao carregar dados de monitoramento:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMonitoringData();
    setRefreshing(false);
  };

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Monitoramento e Análise</Text>
    </View>
  );

  const TabSelector = () => (
    <View style={styles.tabContainer}>
      {[
        { key: 'health', label: 'Saúde', icon: Activity },
        { key: 'errors', label: 'Erros', icon: Bug },
        { key: 'conflicts', label: 'Conflitos', icon: AlertTriangle },
        { key: 'performance', label: 'Performance', icon: TrendingUp },
      ].map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[
            styles.tabButton,
            activeTab === tab.key && styles.tabButtonActive
          ]}
          onPress={() => setActiveTab(tab.key)}>
          <tab.icon 
            size={18} 
            color={activeTab === tab.key ? colors.secondary : colors.darkGray} 
          />
          <Text style={[
            styles.tabText,
            activeTab === tab.key && styles.tabTextActive
          ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const HealthOverview = () => {
    if (!systemHealth) return null;

    const getStatusColor = (status: string) => {
      switch (status) {
        case 'connected':
        case 'available':
        case 'enabled':
        case 'online':
        case 'normal':
          return colors.success;
        case 'disconnected':
        case 'denied':
        case 'disabled':
        case 'slow':
          return colors.warning;
        case 'error':
        case 'offline':
        case 'unavailable':
          return colors.danger;
        default:
          return colors.darkGray;
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case 'connected':
        case 'available':
        case 'enabled':
        case 'online':
        case 'normal':
          return CheckCircle;
        case 'disconnected':
        case 'denied':
        case 'disabled':
        case 'slow':
          return AlertTriangle;
        case 'error':
        case 'offline':
        case 'unavailable':
          return AlertTriangle;
        default:
          return Clock;
      }
    };

    return (
      <View style={styles.healthContainer}>
        <View style={[
          styles.overallHealthCard,
          systemHealth.overall === 'healthy' ? styles.healthyCard :
          systemHealth.overall === 'warning' ? styles.warningCard : styles.criticalCard
        ]}>
          <View style={styles.overallHealthHeader}>
            <Text style={styles.overallHealthTitle}>Status Geral do Sistema</Text>
            <View style={[
              styles.healthIndicator,
              { backgroundColor: 
                systemHealth.overall === 'healthy' ? colors.success :
                systemHealth.overall === 'warning' ? colors.warning : colors.danger
              }
            ]} />
          </View>
          <Text style={styles.overallHealthStatus}>
            {systemHealth.overall === 'healthy' ? '✅ Sistema Saudável' :
             systemHealth.overall === 'warning' ? '⚠️ Atenção Necessária' : '🚨 Problemas Críticos'}
          </Text>
        </View>

        <View style={styles.componentsGrid}>
          {Object.entries(systemHealth.components).map(([component, status]) => {
            const StatusIcon = getStatusIcon(status);
            const statusColor = getStatusColor(status);
            
            return (
              <View key={component} style={styles.componentCard}>
                <StatusIcon size={24} color={statusColor} />
                <Text style={styles.componentName}>
                  {component === 'database' ? 'Banco' :
                   component === 'location' ? 'Localização' :
                   component === 'notifications' ? 'Notificações' :
                   component === 'network' ? 'Rede' :
                   component === 'storage' ? 'Armazenamento' :
                   component === 'rendering' ? 'Renderização' : component}
                </Text>
                <Text style={[styles.componentStatus, { color: statusColor }]}>
                  {status === 'connected' ? 'Conectado' :
                   status === 'available' ? 'Disponível' :
                   status === 'enabled' ? 'Habilitado' :
                   status === 'online' ? 'Online' :
                   status === 'normal' ? 'Normal' :
                   status === 'disconnected' ? 'Desconectado' :
                   status === 'denied' ? 'Negado' :
                   status === 'disabled' ? 'Desabilitado' :
                   status === 'slow' ? 'Lento' :
                   status === 'offline' ? 'Offline' :
                   status === 'error' ? 'Erro' : status}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={styles.performanceMetrics}>
          <Text style={styles.metricsTitle}>Métricas de Performance</Text>
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>{systemHealth.performance.memoryUsage.toFixed(1)}MB</Text>
              <Text style={styles.metricLabel}>Memória</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>{systemHealth.performance.renderTime.toFixed(1)}ms</Text>
              <Text style={styles.metricLabel}>Render</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>{systemHealth.performance.networkLatency}ms</Text>
              <Text style={styles.metricLabel}>Latência</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>{systemHealth.performance.crashRate}</Text>
              <Text style={styles.metricLabel}>Crashes/24h</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const ErrorsList = () => (
    <View style={styles.errorsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Erros Detectados ({errors.length})</Text>
        <TouchableOpacity style={styles.clearButton} onPress={() => setErrors([])}>
          <Text style={styles.clearButtonText}>Limpar</Text>
        </TouchableOpacity>
      </View>
      
      {errors.length === 0 ? (
        <View style={styles.emptyState}>
          <CheckCircle size={48} color={colors.success} />
          <Text style={styles.emptyStateText}>Nenhum erro detectado!</Text>
        </View>
      ) : (
        errors.slice(0, 10).map((error) => (
          <TouchableOpacity 
            key={error.id} 
            style={styles.errorCard}
            onPress={() => {
              setSelectedError(error);
              setShowErrorModal(true);
            }}>
            <View style={styles.errorHeader}>
              <View style={[
                styles.severityIndicator,
                error.severity === 'critical' ? styles.severityCritical :
                error.severity === 'high' ? styles.severityHigh :
                error.severity === 'medium' ? styles.severityMedium : styles.severityLow
              ]}>
                <Text style={styles.severityText}>
                  {error.severity === 'critical' ? '🚨' :
                   error.severity === 'high' ? '⚠️' :
                   error.severity === 'medium' ? '⚡' : 'ℹ️'}
                </Text>
              </View>
              <View style={styles.errorInfo}>
                <Text style={styles.errorType}>{error.type.toUpperCase()}</Text>
                <Text style={styles.errorTime}>
                  {new Date(error.timestamp).toLocaleTimeString('pt-BR')}
                </Text>
              </View>
              {error.resolved && (
                <CheckCircle size={20} color={colors.success} />
              )}
            </View>
            <Text style={styles.errorMessage} numberOfLines={2}>
              {error.message}
            </Text>
            <Text style={styles.errorContext}>
              {error.context.screen} • {error.context.platform}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );

  const ConflictsList = () => (
    <View style={styles.conflictsContainer}>
      <Text style={styles.sectionTitle}>Conflitos Detectados ({conflicts.length})</Text>
      
      {conflicts.length === 0 ? (
        <View style={styles.emptyState}>
          <Shield size={48} color={colors.success} />
          <Text style={styles.emptyStateText}>Nenhum conflito detectado!</Text>
        </View>
      ) : (
        conflicts.map((conflict) => (
          <TouchableOpacity 
            key={conflict.id} 
            style={styles.conflictCard}
            onPress={() => {
              setSelectedConflict(conflict);
              setShowConflictModal(true);
            }}>
            <View style={styles.conflictHeader}>
              <View style={[
                styles.impactIndicator,
                conflict.impact === 'high' ? styles.impactHigh :
                conflict.impact === 'medium' ? styles.impactMedium : styles.impactLow
              ]}>
                <Text style={styles.impactText}>
                  {conflict.impact === 'high' ? 'ALTO' :
                   conflict.impact === 'medium' ? 'MÉDIO' : 'BAIXO'}
                </Text>
              </View>
              <Text style={styles.conflictType}>{conflict.type.toUpperCase()}</Text>
              <View style={[
                styles.statusBadge,
                conflict.status === 'resolved' ? styles.statusResolved :
                conflict.status === 'fixing' ? styles.statusFixing : styles.statusDetected
              ]}>
                <Text style={styles.statusText}>
                  {conflict.status === 'resolved' ? 'Resolvido' :
                   conflict.status === 'fixing' ? 'Corrigindo' : 'Detectado'}
                </Text>
              </View>
            </View>
            <Text style={styles.conflictDescription} numberOfLines={2}>
              {conflict.description}
            </Text>
            <Text style={styles.conflictRecommendation} numberOfLines={1}>
              💡 {conflict.recommendation}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );

  const PerformanceMetrics = () => {
    if (!systemHealth) return null;

    return (
      <View style={styles.performanceContainer}>
        <Text style={styles.sectionTitle}>Métricas de Performance</Text>
        
        <View style={styles.performanceGrid}>
          <View style={styles.performanceCard}>
            <View style={styles.performanceHeader}>
              <HardDrive size={20} color={colors.info} />
              <Text style={styles.performanceValue}>
                {systemHealth.performance.memoryUsage.toFixed(1)}MB
              </Text>
            </View>
            <Text style={styles.performanceLabel}>Uso de Memória</Text>
            <View style={styles.performanceBar}>
              <View style={[
                styles.performanceFill,
                { 
                  width: `${Math.min((systemHealth.performance.memoryUsage / 512) * 100, 100)}%`,
                  backgroundColor: systemHealth.performance.memoryUsage > 256 ? colors.warning : colors.success
                }
              ]} />
            </View>
          </View>

          <View style={styles.performanceCard}>
            <View style={styles.performanceHeader}>
              <Zap size={20} color={colors.warning} />
              <Text style={styles.performanceValue}>
                {systemHealth.performance.renderTime.toFixed(1)}ms
              </Text>
            </View>
            <Text style={styles.performanceLabel}>Tempo de Render</Text>
            <View style={styles.performanceBar}>
              <View style={[
                styles.performanceFill,
                { 
                  width: `${Math.min((systemHealth.performance.renderTime / 100) * 100, 100)}%`,
                  backgroundColor: systemHealth.performance.renderTime > 50 ? colors.warning : colors.success
                }
              ]} />
            </View>
          </View>

          <View style={styles.performanceCard}>
            <View style={styles.performanceHeader}>
              <Wifi size={20} color={colors.success} />
              <Text style={styles.performanceValue}>
                {systemHealth.performance.networkLatency}ms
              </Text>
            </View>
            <Text style={styles.performanceLabel}>Latência de Rede</Text>
            <View style={styles.performanceBar}>
              <View style={[
                styles.performanceFill,
                { 
                  width: `${Math.min((systemHealth.performance.networkLatency / 1000) * 100, 100)}%`,
                  backgroundColor: systemHealth.performance.networkLatency > 500 ? colors.danger : colors.success
                }
              ]} />
            </View>
          </View>

          <View style={styles.performanceCard}>
            <View style={styles.performanceHeader}>
              <Bug size={20} color={colors.danger} />
              <Text style={styles.performanceValue}>
                {systemHealth.performance.crashRate}
              </Text>
            </View>
            <Text style={styles.performanceLabel}>Crashes/24h</Text>
            <View style={styles.performanceBar}>
              <View style={[
                styles.performanceFill,
                { 
                  width: `${Math.min((systemHealth.performance.crashRate / 10) * 100, 100)}%`,
                  backgroundColor: systemHealth.performance.crashRate > 5 ? colors.danger : colors.success
                }
              ]} />
            </View>
          </View>
        </View>

        <View style={styles.androidSpecific}>
          <Text style={styles.androidTitle}>📱 Específico do Android</Text>
          <View style={styles.androidMetrics}>
            <View style={styles.androidMetric}>
              <Text style={styles.androidMetricLabel}>API Level:</Text>
              <Text style={styles.androidMetricValue}>{systemHealth.androidSpecific.apiLevel}</Text>
            </View>
            <View style={styles.androidMetric}>
              <Text style={styles.androidMetricLabel}>Permissões:</Text>
              <Text style={styles.androidMetricValue}>{systemHealth.androidSpecific.permissions.length}</Text>
            </View>
            <View style={styles.androidMetric}>
              <Text style={styles.androidMetricLabel}>Background:</Text>
              <Text style={[
                styles.androidMetricValue,
                { color: systemHealth.androidSpecific.backgroundRestrictions ? colors.danger : colors.success }
              ]}>
                {systemHealth.androidSpecific.backgroundRestrictions ? 'Restrito' : 'Livre'}
              </Text>
            </View>
            <View style={styles.androidMetric}>
              <Text style={styles.androidMetricLabel}>Bateria:</Text>
              <Text style={[
                styles.androidMetricValue,
                { color: systemHealth.androidSpecific.batteryOptimization ? colors.warning : colors.success }
              ]}>
                {systemHealth.androidSpecific.batteryOptimization ? 'Otimizada' : 'Normal'}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const QuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.sectionTitle}>Ações Rápidas</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity 
          style={styles.actionCard}
          onPress={onRefresh}>
          <RefreshCw size={24} color={colors.info} />
          <Text style={styles.actionTitle}>Atualizar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionCard}
          onPress={async () => {
            const report = await ErrorAnalysisService.generateReport();
            Alert.alert('Relatório', report.summary);
          }}>
          <Download size={24} color={colors.secondary} />
          <Text style={styles.actionTitle}>Relatório</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard}>
          <Settings size={24} color={colors.warning} />
          <Text style={styles.actionTitle}>Configurar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard}>
          <Target size={24} color={colors.success} />
          <Text style={styles.actionTitle}>Otimizar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'health':
        return <HealthOverview />;
      case 'errors':
        return <ErrorsList />;
      case 'conflicts':
        return <ConflictsList />;
      case 'performance':
        return <PerformanceMetrics />;
      default:
        return <HealthOverview />;
    }
  };

  // Verificar se usuário tem acesso
  if (user?.role !== 'admin') {
    return (
      <SafeAreaView style={styles.container}>
        <Logo />
        <View style={styles.unauthorizedContainer}>
          <Eye size={64} color={colors.darkGray} />
          <Text style={styles.unauthorizedText}>Monitoramento</Text>
          <Text style={styles.unauthorizedSubtext}>
            Esta aba mostra o status do sistema e análise de erros.
            Acesso completo disponível para administradores.
          </Text>
          
          {systemHealth && (
            <View style={styles.publicHealthInfo}>
              <Text style={styles.publicHealthTitle}>Status Público</Text>
              <View style={[
                styles.publicHealthStatus,
                { backgroundColor: 
                  systemHealth.overall === 'healthy' ? colors.success :
                  systemHealth.overall === 'warning' ? colors.warning : colors.danger
                }
              ]}>
                <Text style={styles.publicHealthText}>
                  {systemHealth.overall === 'healthy' ? '✅ Sistema Operacional' :
                   systemHealth.overall === 'warning' ? '⚠️ Manutenção Programada' : '🚨 Instabilidade Detectada'}
                </Text>
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      <TabSelector />
      
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {renderTabContent()}
        <QuickActions />
      </ScrollView>

      {/* Error Detail Modal */}
      {selectedError && (
        <Modal
          visible={showErrorModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowErrorModal(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.errorModalContent}>
              <Text style={styles.modalTitle}>Detalhes do Erro</Text>
              
              <View style={styles.errorDetails}>
                <Text style={styles.errorDetailTitle}>Tipo: {selectedError.type}</Text>
                <Text style={styles.errorDetailTitle}>Severidade: {selectedError.severity}</Text>
                <Text style={styles.errorDetailTitle}>Timestamp: {new Date(selectedError.timestamp).toLocaleString('pt-BR')}</Text>
                
                <Text style={styles.errorDetailMessage}>{selectedError.message}</Text>
                
                {selectedError.stack && (
                  <View style={styles.stackTrace}>
                    <Text style={styles.stackTraceTitle}>Stack Trace:</Text>
                    <Text style={styles.stackTraceText}>{selectedError.stack}</Text>
                  </View>
                )}
                
                <View style={styles.contextInfo}>
                  <Text style={styles.contextTitle}>Contexto:</Text>
                  <Text style={styles.contextText}>Tela: {selectedError.context.screen}</Text>
                  <Text style={styles.contextText}>Plataforma: {selectedError.context.platform}</Text>
                  <Text style={styles.contextText}>Versão: {selectedError.context.appVersion}</Text>
                </View>
              </View>
              
              <TouchableOpacity 
                style={styles.closeModalButton}
                onPress={() => setShowErrorModal(false)}>
                <Text style={styles.closeModalButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}

      {/* Conflict Detail Modal */}
      {selectedConflict && (
        <Modal
          visible={showConflictModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowConflictModal(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.conflictModalContent}>
              <Text style={styles.modalTitle}>Detalhes do Conflito</Text>
              
              <View style={styles.conflictDetails}>
                <Text style={styles.conflictDetailTitle}>Tipo: {selectedConflict.type}</Text>
                <Text style={styles.conflictDetailTitle}>Impacto: {selectedConflict.impact}</Text>
                
                <Text style={styles.conflictDetailDescription}>{selectedConflict.description}</Text>
                
                <View style={styles.recommendationBox}>
                  <Text style={styles.recommendationTitle}>💡 Recomendação:</Text>
                  <Text style={styles.recommendationText}>{selectedConflict.recommendation}</Text>
                </View>
                
                {selectedConflict.autoFixable && (
                  <TouchableOpacity 
                    style={styles.autoFixButton}
                    onPress={async () => {
                      await ErrorAnalysisService.resolveConflict(selectedConflict.id, 'Auto-resolvido');
                      await loadMonitoringData();
                      setShowConflictModal(false);
                    }}>
                    <Text style={styles.autoFixButtonText}>Resolver Automaticamente</Text>
                  </TouchableOpacity>
                )}
              </View>
              
              <TouchableOpacity 
                style={styles.closeModalButton}
                onPress={() => setShowConflictModal(false)}>
                <Text style={styles.closeModalButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 2,
  },
  tabButtonActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.darkGray,
    marginLeft: 4,
  },
  tabTextActive: {
    color: colors.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  healthContainer: {
    paddingVertical: 16,
  },
  overallHealthCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  healthyCard: {
    backgroundColor: '#e8f5e8',
  },
  warningCard: {
    backgroundColor: '#fff8e1',
  },
  criticalCard: {
    backgroundColor: '#ffebee',
  },
  overallHealthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  overallHealthTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  healthIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  overallHealthStatus: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  componentsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  componentCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  componentName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
    textAlign: 'center',
  },
  componentStatus: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  performanceMetrics: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  metricsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricCard: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  metricLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
  },
  performanceContainer: {
    paddingVertical: 16,
  },
  performanceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  performanceCard: {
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
  performanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  performanceValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  performanceLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 8,
  },
  performanceBar: {
    height: 4,
    backgroundColor: colors.gray,
    borderRadius: 2,
  },
  performanceFill: {
    height: '100%',
    borderRadius: 2,
  },
  androidSpecific: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  androidTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  androidMetrics: {
    gap: 8,
  },
  androidMetric: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  androidMetricLabel: {
    fontSize: 14,
    color: colors.darkGray,
  },
  androidMetricValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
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
  clearButton: {
    backgroundColor: colors.danger,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  errorsContainer: {
    paddingVertical: 16,
  },
  conflictsContainer: {
    paddingVertical: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: colors.gray,
    borderRadius: 12,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.darkGray,
    marginTop: 12,
    fontWeight: '600',
  },
  errorCard: {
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
  errorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  severityIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  severityCritical: {
    backgroundColor: colors.danger,
  },
  severityHigh: {
    backgroundColor: colors.warning,
  },
  severityMedium: {
    backgroundColor: colors.info,
  },
  severityLow: {
    backgroundColor: colors.darkGray,
  },
  severityText: {
    fontSize: 16,
  },
  errorInfo: {
    flex: 1,
  },
  errorType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  errorTime: {
    fontSize: 11,
    color: colors.darkGray,
  },
  errorMessage: {
    fontSize: 14,
    color: colors.secondary,
    marginBottom: 4,
  },
  errorContext: {
    fontSize: 12,
    color: colors.darkGray,
  },
  conflictCard: {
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
  conflictHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  impactIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  impactHigh: {
    backgroundColor: colors.danger,
  },
  impactMedium: {
    backgroundColor: colors.warning,
  },
  impactLow: {
    backgroundColor: colors.info,
  },
  impactText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.white,
  },
  conflictType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusResolved: {
    backgroundColor: colors.success,
  },
  statusFixing: {
    backgroundColor: colors.warning,
  },
  statusDetected: {
    backgroundColor: colors.danger,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.white,
  },
  conflictDescription: {
    fontSize: 14,
    color: colors.secondary,
    marginBottom: 8,
  },
  conflictRecommendation: {
    fontSize: 12,
    color: colors.darkGray,
    fontStyle: 'italic',
  },
  quickActionsContainer: {
    marginVertical: 24,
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
    color: colors.secondary,
    marginTop: 16,
    marginBottom: 8,
  },
  unauthorizedSubtext: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 24,
  },
  publicHealthInfo: {
    marginTop: 32,
    alignItems: 'center',
  },
  publicHealthTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  publicHealthStatus: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  publicHealthText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  errorModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  conflictModalContent: {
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
  errorDetails: {
    marginBottom: 24,
  },
  errorDetailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  errorDetailMessage: {
    fontSize: 14,
    color: colors.secondary,
    marginVertical: 12,
    padding: 12,
    backgroundColor: colors.gray,
    borderRadius: 8,
  },
  stackTrace: {
    marginVertical: 12,
  },
  stackTraceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  stackTraceText: {
    fontSize: 12,
    color: colors.darkGray,
    backgroundColor: colors.gray,
    padding: 12,
    borderRadius: 8,
    fontFamily: 'monospace',
  },
  contextInfo: {
    marginTop: 12,
  },
  contextTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  contextText: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
  },
  conflictDetails: {
    marginBottom: 24,
  },
  conflictDetailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  conflictDetailDescription: {
    fontSize: 14,
    color: colors.secondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  recommendationBox: {
    backgroundColor: '#e8f4fd',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  recommendationText: {
    fontSize: 14,
    color: colors.secondary,
    lineHeight: 20,
  },
  autoFixButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  autoFixButtonText: {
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
});