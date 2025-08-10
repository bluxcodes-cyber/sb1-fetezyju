import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, BookOpen, Award, Target, TrendingUp, MapPin, Star, User, DollarSign, GraduationCap, Users, CircleCheck as CheckCircle, CircleAlert as AlertCircle } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import LessonService from '@/services/LessonService';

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

export default function InstructorDashboard() {
  const [lessons, setLessons] = useState<any[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [loading, setLoading] = useState(true);
  
  const { user, isDriverMode } = useAuth();

  useEffect(() => {
    if (user && !isDriverMode) {
      loadInstructorLessons();
    }
  }, [user, isDriverMode]);

  const loadInstructorLessons = async () => {
    try {
      if (!user) return;
      
      const instructorLessons = await LessonService.getUserLessons(user.id, 'instructor');
      setLessons(instructorLessons);
    } catch (error) {
      console.error('Erro ao carregar aulas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLessonAction = async (lessonId: string, action: string) => {
    try {
      let newStatus;
      switch (action) {
        case 'confirm':
          newStatus = 'confirmed';
          break;
        case 'start':
          newStatus = 'in_progress';
          break;
        case 'complete':
          newStatus = 'completed';
          break;
        case 'cancel':
          newStatus = 'cancelled';
          break;
        default:
          return;
      }

      await LessonService.updateLessonStatus(lessonId, newStatus as any);
      await loadInstructorLessons();
      setShowLessonModal(false);
    } catch (error) {
      console.error('Erro ao atualizar aula:', error);
    }
  };

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Dashboard do Instrutor</Text>
    </View>
  );

  const InstructorStats = () => {
    const todayLessons = lessons.filter(lesson => {
      const lessonDate = new Date(lesson.scheduled_date);
      const today = new Date();
      return lessonDate.toDateString() === today.toDateString();
    });

    const completedLessons = lessons.filter(lesson => lesson.status === 'completed');
    const totalEarnings = completedLessons.reduce((sum, lesson) => sum + (lesson.price || 0), 0);
    const averageRating = user?.rating || 0;

    return (
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Calendar size={24} color={colors.secondary} />
          <Text style={styles.statNumber}>{todayLessons.length}</Text>
          <Text style={styles.statLabel}>Hoje</Text>
        </View>
        <View style={styles.statCard}>
          <BookOpen size={24} color={colors.warning} />
          <Text style={styles.statNumber}>{completedLessons.length}</Text>
          <Text style={styles.statLabel}>Concluídas</Text>
        </View>
        <View style={styles.statCard}>
          <DollarSign size={24} color={colors.success} />
          <Text style={styles.statNumber}>R$ {totalEarnings.toFixed(0)}</Text>
          <Text style={styles.statLabel}>Ganhos</Text>
        </View>
        <View style={styles.statCard}>
          <Star size={24} color={colors.primary} />
          <Text style={styles.statNumber}>{averageRating.toFixed(1)}</Text>
          <Text style={styles.statLabel}>Avaliação</Text>
        </View>
      </View>
    );
  };

  const AvailabilityToggle = () => (
    <View style={styles.availabilityContainer}>
      <View style={styles.availabilityInfo}>
        <Text style={styles.availabilityTitle}>Status de Disponibilidade</Text>
        <Text style={styles.availabilitySubtitle}>
          {isAvailable ? 'Você está disponível para novas aulas' : 'Você está indisponível'}
        </Text>
      </View>
      <Switch
        value={isAvailable}
        onValueChange={setIsAvailable}
        trackColor={{ false: colors.gray, true: colors.primary }}
        thumbColor={colors.white}
      />
    </View>
  );

  const TodaySchedule = () => {
    const todayLessons = lessons.filter(lesson => {
      const lessonDate = new Date(lesson.scheduled_date);
      const today = new Date();
      return lessonDate.toDateString() === today.toDateString();
    }).sort((a, b) => new Date(a.scheduled_date).getTime() - new Date(b.scheduled_date).getTime());

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agenda de Hoje</Text>
        
        {todayLessons.length === 0 ? (
          <View style={styles.emptyState}>
            <Calendar size={48} color={colors.darkGray} />
            <Text style={styles.emptyStateText}>Nenhuma aula agendada para hoje</Text>
          </View>
        ) : (
          todayLessons.map((lesson) => (
            <TouchableOpacity 
              key={lesson.id} 
              style={styles.lessonCard}
              onPress={() => {
                setSelectedLesson(lesson);
                setShowLessonModal(true);
              }}>
              <View style={styles.lessonHeader}>
                <View style={styles.lessonTime}>
                  <Clock size={16} color={colors.secondary} />
                  <Text style={styles.lessonTimeText}>
                    {new Date(lesson.scheduled_date).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Text>
                </View>
                <View style={[
                  styles.lessonStatus,
                  lesson.status === 'confirmed' ? styles.statusConfirmed :
                  lesson.status === 'completed' ? styles.statusCompleted :
                  lesson.status === 'cancelled' ? styles.statusCancelled : styles.statusPending
                ]}>
                  <Text style={styles.lessonStatusText}>
                    {lesson.status === 'confirmed' ? 'Confirmada' :
                     lesson.status === 'completed' ? 'Concluída' :
                     lesson.status === 'cancelled' ? 'Cancelada' : 'Agendada'}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.lessonStudent}>
                {lesson.student?.name || 'Aluno não encontrado'}
              </Text>
              <Text style={styles.lessonType}>
                {lesson.lesson_type} • {lesson.duration_minutes}min
              </Text>
              
              <View style={styles.lessonFooter}>
                <View style={styles.lessonLocation}>
                  <MapPin size={14} color={colors.darkGray} />
                  <Text style={styles.lessonLocationText}>
                    {lesson.location_address || 'Local a definir'}
                  </Text>
                </View>
                <Text style={styles.lessonPrice}>R$ {lesson.price?.toFixed(2) || '0.00'}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    );
  };

  const UpcomingLessons = () => {
    const upcomingLessons = lessons.filter(lesson => {
      const lessonDate = new Date(lesson.scheduled_date);
      const today = new Date();
      return lessonDate > today;
    }).slice(0, 5);

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Próximas Aulas</Text>
        
        {upcomingLessons.map((lesson) => (
          <View key={lesson.id} style={styles.upcomingLessonCard}>
            <View style={styles.upcomingLessonHeader}>
              <Text style={styles.upcomingLessonDate}>
                {new Date(lesson.scheduled_date).toLocaleDateString('pt-BR')}
              </Text>
              <Text style={styles.upcomingLessonTime}>
                {new Date(lesson.scheduled_date).toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Text>
            </View>
            <Text style={styles.upcomingLessonStudent}>
              {lesson.student?.name || 'Aluno não encontrado'}
            </Text>
            <Text style={styles.upcomingLessonType}>{lesson.lesson_type}</Text>
          </View>
        ))}
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Logo />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando dashboard...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Logo />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <InstructorStats />
        <AvailabilityToggle />
        <TodaySchedule />
        <UpcomingLessons />
      </ScrollView>

      {/* Lesson Detail Modal */}
      {selectedLesson && (
        <Modal
          visible={showLessonModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowLessonModal(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.lessonModalContent}>
              <Text style={styles.modalTitle}>Detalhes da Aula</Text>
              
              <View style={styles.lessonDetails}>
                <Text style={styles.lessonDetailTitle}>
                  Aluno: {selectedLesson.student?.name || 'Não encontrado'}
                </Text>
                <Text style={styles.lessonDetailText}>
                  Tipo: {selectedLesson.lesson_type}
                </Text>
                <Text style={styles.lessonDetailText}>
                  Data: {new Date(selectedLesson.scheduled_date).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={styles.lessonDetailText}>
                  Horário: {new Date(selectedLesson.scheduled_date).toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Text>
                <Text style={styles.lessonDetailText}>
                  Duração: {selectedLesson.duration_minutes}min
                </Text>
                <Text style={styles.lessonDetailText}>
                  Local: {selectedLesson.location_address || 'A definir'}
                </Text>
                <Text style={styles.lessonDetailText}>
                  Valor: R$ {selectedLesson.price?.toFixed(2) || '0.00'}
                </Text>
                {selectedLesson.notes && (
                  <Text style={styles.lessonDetailText}>
                    Observações: {selectedLesson.notes}
                  </Text>
                )}
              </View>
              
              <View style={styles.lessonActions}>
                {selectedLesson.status === 'scheduled' && (
                  <TouchableOpacity 
                    style={styles.confirmButton}
                    onPress={() => handleLessonAction(selectedLesson.id, 'confirm')}>
                    <Text style={styles.confirmButtonText}>Confirmar</Text>
                  </TouchableOpacity>
                )}
                
                {selectedLesson.status === 'confirmed' && (
                  <TouchableOpacity 
                    style={styles.startButton}
                    onPress={() => handleLessonAction(selectedLesson.id, 'start')}>
                    <Text style={styles.startButtonText}>Iniciar Aula</Text>
                  </TouchableOpacity>
                )}
                
                {selectedLesson.status === 'in_progress' && (
                  <TouchableOpacity 
                    style={styles.completeButton}
                    onPress={() => handleLessonAction(selectedLesson.id, 'complete')}>
                    <Text style={styles.completeButtonText}>Concluir</Text>
                  </TouchableOpacity>
                )}
                
                <TouchableOpacity 
                  style={styles.cancelLessonButton}
                  onPress={() => handleLessonAction(selectedLesson.id, 'cancel')}>
                  <Text style={styles.cancelLessonText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowLessonModal(false)}>
                <Text style={styles.closeButtonText}>Fechar</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: 20,
    marginHorizontal: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: colors.darkGray,
    marginTop: 4,
    textAlign: 'center',
  },
  availabilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  availabilityInfo: {
    flex: 1,
  },
  availabilityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  availabilitySubtitle: {
    fontSize: 14,
    color: colors.darkGray,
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
  },
  lessonCard: {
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
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lessonTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonTimeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
  lessonStatus: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusConfirmed: {
    backgroundColor: colors.success,
  },
  statusCompleted: {
    backgroundColor: colors.info,
  },
  statusCancelled: {
    backgroundColor: colors.danger,
  },
  statusPending: {
    backgroundColor: colors.warning,
  },
  lessonStatusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  lessonStudent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  lessonType: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 8,
  },
  lessonFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lessonLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  lessonLocationText: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  lessonPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
  },
  upcomingLessonCard: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  upcomingLessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  upcomingLessonDate: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  upcomingLessonTime: {
    fontSize: 14,
    color: colors.darkGray,
  },
  upcomingLessonStudent: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  upcomingLessonType: {
    fontSize: 14,
    color: colors.darkGray,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  lessonModalContent: {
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
  lessonDetails: {
    marginBottom: 24,
  },
  lessonDetailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  lessonDetailText: {
    fontSize: 16,
    color: colors.darkGray,
    marginBottom: 8,
  },
  lessonActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.success,
    minWidth: 100,
  },
  confirmButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
  },
  startButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.primary,
    minWidth: 100,
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  completeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.info,
    minWidth: 100,
  },
  completeButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
  },
  cancelLessonButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.danger,
    minWidth: 100,
  },
  cancelLessonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
  },
  closeButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
});