import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, BookOpen, Award, Target, TrendingUp, MapPin, Star, User, Plus } from 'lucide-react-native';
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

const mockData = {
  progress: {
    totalLessons: 12,
    completedLessons: 8,
    practicalHours: 24,
    theoreticalScore: 85,
    nextExam: '15 dias',
    approvalProbability: 78,
  },
  upcomingLessons: [
    {
      id: 1,
      instructor: 'Carlos Silva',
      date: 'Hoje',
      time: '15:00',
      type: 'Baliza',
      address: 'Centro, SP',
      status: 'confirmada',
      price: 80,
    },
    {
      id: 2,
      instructor: 'Ana Santos',
      date: 'Amanhã',
      time: '09:00',
      type: 'Direção Defensiva',
      address: 'Vila Madalena, SP',
      status: 'pendente',
      price: 75,
    }
  ],
  instructors: [
    {
      id: 1,
      name: 'Carlos Silva',
      rating: 4.9,
      lessons: 150,
      price: 80,
      address: 'Centro, São Paulo',
      carType: 'Sedan',
      specialties: ['Primeira Habilitação', 'Direção Defensiva'],
      available: true,
      nextSlot: '15:00',
    },
    {
      id: 2,
      name: 'Ana Santos',
      rating: 4.8,
      lessons: 89,
      price: 75,
      address: 'Vila Madalena, São Paulo',
      carType: 'Hatch',
      specialties: ['Baliza', 'Estacionamento'],
      available: false,
      nextSlot: 'Amanhã 09:00',
    },
  ],
};

export default function StudentDashboard() {
  const { user } = useAuth();

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Bem-vindo ao DRIROAD</Text>
    </View>
  );

  const QuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <TouchableOpacity style={styles.actionCard}>
        <BookOpen size={32} color={colors.secondary} />
        <Text style={styles.actionTitle}>Agendar Aula</Text>
        <Text style={styles.actionSubtitle}>Nova aula de direção</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionCard}>
        <Car size={32} color={colors.info} />
        <Text style={styles.actionTitle}>Solicitar Corrida</Text>
        <Text style={styles.actionSubtitle}>Transporte rápido</Text>
      </TouchableOpacity>
    </View>
  );

  const ProgressOverview = () => (
    <View style={styles.progressContainer}>
      <Text style={styles.sectionTitle}>Seu Progresso na CNH</Text>
      
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Formação Completa</Text>
          <Text style={styles.progressPercentage}>
            {Math.round((mockData.progress.completedLessons / mockData.progress.totalLessons) * 100)}%
          </Text>
        </View>
        
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill, 
            { width: `${(mockData.progress.completedLessons / mockData.progress.totalLessons) * 100}%` }
          ]} />
        </View>
        
        <View style={styles.progressStats}>
          <View style={styles.progressStat}>
            <BookOpen size={16} color={colors.secondary} />
            <Text style={styles.progressStatText}>
              {mockData.progress.completedLessons}/{mockData.progress.totalLessons} aulas
            </Text>
          </View>
          <View style={styles.progressStat}>
            <Clock size={16} color={colors.secondary} />
            <Text style={styles.progressStatText}>
              {mockData.progress.practicalHours}h práticas
            </Text>
          </View>
          <View style={styles.progressStat}>
            <Target size={16} color={colors.success} />
            <Text style={styles.progressStatText}>
              {mockData.progress.approvalProbability}% aprovação
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const QuickStats = () => (
    <View style={styles.quickStatsContainer}>
      <View style={styles.statCard}>
        <BookOpen size={24} color={colors.secondary} />
        <Text style={styles.statNumber}>{mockData.progress.completedLessons}</Text>
        <Text style={styles.statLabel}>Aulas Feitas</Text>
      </View>
      <View style={styles.statCard}>
        <Award size={24} color={colors.warning} />
        <Text style={styles.statNumber}>{mockData.progress.theoreticalScore}%</Text>
        <Text style={styles.statLabel}>Nota Teórica</Text>
      </View>
      <View style={styles.statCard}>
        <Clock size={24} color={colors.success} />
        <Text style={styles.statNumber}>{mockData.progress.practicalHours}h</Text>
        <Text style={styles.statLabel}>Prática</Text>
      </View>
      <View style={styles.statCard}>
        <TrendingUp size={24} color={colors.info} />
        <Text style={styles.statNumber}>{mockData.progress.approvalProbability}%</Text>
        <Text style={styles.statLabel}>Aprovação</Text>
      </View>
    </View>
  );

  const UpcomingLessons = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Próximas Aulas</Text>
      
      {mockData.upcomingLessons.map((lesson) => (
        <View key={lesson.id} style={styles.lessonCard}>
          <View style={styles.lessonHeader}>
            <View style={styles.lessonTimeContainer}>
              <Text style={styles.lessonDate}>{lesson.date}</Text>
              <Text style={styles.lessonTime}>{lesson.time}</Text>
            </View>
            <View style={[
              styles.statusBadge,
              lesson.status === 'confirmada' ? styles.statusConfirmed : styles.statusPending
            ]}>
              <Text style={styles.statusText}>
                {lesson.status === 'confirmada' ? 'Confirmada' : 'Pendente'}
              </Text>
            </View>
          </View>
          
          <Text style={styles.lessonInstructor}>{lesson.instructor}</Text>
          <Text style={styles.lessonType}>{lesson.type}</Text>
          
          <View style={styles.lessonFooter}>
            <View style={styles.locationContainer}>
              <MapPin size={14} color={colors.darkGray} />
              <Text style={styles.lessonLocation}>{lesson.address}</Text>
            </View>
            <Text style={styles.lessonPrice}>R$ {lesson.price}</Text>
          </View>
        </View>
      ))}
    </View>
  );

  const InstructorsList = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Instrutores Próximos</Text>
      
      {mockData.instructors.map((instructor) => (
        <View key={instructor.id} style={styles.instructorCard}>
          <View style={styles.instructorHeader}>
            <View style={styles.instructorAvatar}>
              <Text style={styles.instructorInitial}>
                {instructor.name.split(' ').map(n => n[0]).join('')}
              </Text>
              {instructor.available && <View style={styles.availableIndicator} />}
            </View>
            <View style={styles.instructorInfo}>
              <Text style={styles.instructorName}>{instructor.name}</Text>
              <View style={styles.ratingContainer}>
                <Star size={16} color={colors.primary} fill={colors.primary} />
                <Text style={styles.rating}>{instructor.rating}</Text>
                <Text style={styles.lessons}>({instructor.lessons} aulas)</Text>
              </View>
              <View style={styles.locationContainer}>
                <MapPin size={14} color={colors.darkGray} />
                <Text style={styles.location}>{instructor.address}</Text>
              </View>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>R$ {instructor.price}</Text>
              <Text style={styles.priceUnit}>/aula</Text>
            </View>
          </View>
          
          <View style={styles.instructorDetails}>
            <Text style={styles.carType}>{instructor.carType}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {instructor.specialties.map((specialty, index) => (
                <View key={index} style={styles.specialtyTag}>
                  <Text style={styles.specialtyText}>{specialty}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
          
          <TouchableOpacity style={styles.scheduleButton}>
            <Text style={styles.scheduleButtonText}>Agendar Aula</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <QuickActions />
        <ProgressOverview />
        <QuickStats />
        <UpcomingLessons />
        <InstructorsList />
      </ScrollView>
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  progressContainer: {
    marginVertical: 16,
  },
  progressCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.success,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.gray,
    borderRadius: 4,
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressStatText: {
    fontSize: 12,
    color: colors.secondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  quickStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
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
  lessonTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginRight: 8,
  },
  lessonTime: {
    fontSize: 14,
    color: colors.darkGray,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusConfirmed: {
    backgroundColor: colors.success,
  },
  statusPending: {
    backgroundColor: colors.warning,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  lessonInstructor: {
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
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  lessonLocation: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  lessonPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
  },
  instructorCard: {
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
  instructorHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    position: 'relative',
  },
  instructorInitial: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  availableIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.success,
    borderWidth: 3,
    borderColor: colors.white,
  },
  instructorInfo: {
    flex: 1,
  },
  instructorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
    marginLeft: 4,
  },
  lessons: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  location: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.success,
  },
  priceUnit: {
    fontSize: 12,
    color: colors.darkGray,
  },
  instructorDetails: {
    marginBottom: 16,
  },
  carType: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
    marginBottom: 8,
  },
  specialtyTag: {
    backgroundColor: colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  specialtyText: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '500',
  },
  scheduleButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  scheduleButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
});