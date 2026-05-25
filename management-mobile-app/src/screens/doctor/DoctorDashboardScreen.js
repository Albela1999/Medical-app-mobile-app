import React, { useState, useContext, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import { dashboardAPI, appointmentAPI } from '../../services/api';

const MOCK_STATS = [
  { label: "Today's Patients", value: '12',  icon: 'people-outline',   color: '#0EA5E9', bg: '#E0F2FE' },
  { label: 'Appointments',     value: '18',  icon: 'calendar-outline', color: '#6366F1', bg: '#EEF2FF' },
  { label: 'Completed',        value: '6',   icon: 'checkmark-circle-outline', color: '#10B981', bg: '#DCFCE7' },
  { label: 'Pending EMR',      value: '4',   icon: 'document-text-outline',    color: '#F59E0B', bg: '#FEF9C3' },
];

const MOCK_SCHEDULE = [
  { id: 1, patient: 'Arjun Sharma',  time: '09:00 AM', type: 'Consultation', status: 'COMPLETED' },
  { id: 2, patient: 'Sunita Devi',   time: '09:30 AM', type: 'Follow-up',    status: 'COMPLETED' },
  { id: 3, patient: 'Ramesh Gupta',  time: '10:00 AM', type: 'Emergency',    status: 'IN_PROGRESS' },
  { id: 4, patient: 'Kavita Reddy',  time: '10:30 AM', type: 'Consultation', status: 'CONFIRMED' },
  { id: 5, patient: 'Mohammed Ali',  time: '11:00 AM', type: 'Consultation', status: 'CONFIRMED' },
  { id: 6, patient: 'Priya Singh',   time: '02:00 PM', type: 'Follow-up',    status: 'PENDING' },
];

const STATUS_STYLE = {
  COMPLETED:   { color: '#10B981', bg: '#DCFCE7' },
  IN_PROGRESS: { color: '#6366F1', bg: '#EEF2FF' },
  CONFIRMED:   { color: '#0EA5E9', bg: '#E0F2FE' },
  PENDING:     { color: '#64748B', bg: '#F1F5F9' },
};

const QUICK = [
  { label: 'Appointments', icon: 'calendar-outline',  screen: 'Appointments', color: '#6366F1' },
  { label: 'Patients',     icon: 'people-outline',    screen: 'Patients',     color: '#0EA5E9' },
  { label: 'Prescriptions',icon: 'document-text-outline', screen: 'Prescriptions', color: '#10B981' },
  { label: 'More',         icon: 'grid-outline',      screen: 'More',         color: '#64748B' },
];

export default function DoctorDashboardScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(MOCK_STATS);
  const [schedule, setSchedule] = useState(MOCK_SCHEDULE);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const [statsRes, apptRes] = await Promise.all([
        dashboardAPI.getDoctorStats(),
        appointmentAPI.getToday(),
      ]);
      if (statsRes.data) setStats(statsRes.data);
      if (apptRes.data) setSchedule(apptRes.data.slice(0, 6));
    } catch { /* use mock */ }
  };

  useFocusEffect(useCallback(() => { fetchData(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });

  const currentAppt = schedule.find(a => a.status === 'IN_PROGRESS');
  const nextAppt = schedule.find(a => a.status === 'CONFIRMED' || a.status === 'PENDING');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0EA5E9']} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.time}>{timeStr}</Text>
            <Text style={styles.date}>{dateStr}</Text>
            <Text style={styles.docName}>Dr. {user?.name || 'Doctor'}</Text>
            {user?.specialization && (
              <Text style={styles.specialization}>{user.specialization}</Text>
            )}
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => navigation.navigate('More')}
            >
              <Ionicons name="menu-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Current / Next Patient Banner */}
        {currentAppt && (
          <View style={styles.currentPatientBanner}>
            <View style={styles.bannerLeft}>
              <View style={styles.liveDot} />
              <Text style={styles.bannerLabel}>Now Attending</Text>
            </View>
            <Text style={styles.bannerPatient}>{currentAppt.patient}</Text>
            <Text style={styles.bannerType}>{currentAppt.type}</Text>
          </View>
        )}

        {/* Stats */}
        <View style={styles.statsGrid}>
          {stats.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: s.bg }]}>
                <Ionicons name={s.icon} size={20} color={s.color} />
              </View>
              <Text style={styles.statVal}>{s.value}</Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickGrid}>
            {QUICK.map(q => (
              <TouchableOpacity
                key={q.label}
                style={styles.quickBtn}
                onPress={() => navigation.navigate(q.screen)}
                activeOpacity={0.8}
              >
                <View style={[styles.quickIcon, { backgroundColor: q.color + '15' }]}>
                  <Ionicons name={q.icon} size={22} color={q.color} />
                </View>
                <Text style={styles.quickLabel}>{q.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Schedule */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Appointments')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {schedule.map(appt => {
            const s = STATUS_STYLE[appt.status] ?? STATUS_STYLE.PENDING;
            return (
              <TouchableOpacity
                key={appt.id}
                style={styles.scheduleRow}
                onPress={() => navigation.navigate('AppointmentDetails', { appointment: appt })}
                activeOpacity={0.85}
              >
                <Text style={styles.scheduleTime}>{appt.time}</Text>
                <View style={styles.scheduleInfo}>
                  <Text style={styles.schedulePatient}>{appt.patient}</Text>
                  <Text style={styles.scheduleType}>{appt.type}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: s.bg }]}>
                  <Text style={[styles.badgeText, { color: s.color }]}>{appt.status.replace('_', ' ')}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    backgroundColor: '#0EA5E9', paddingHorizontal: 20, paddingTop: 16,
    paddingBottom: 26, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
  },
  time: { color: '#BAE6FD', fontSize: 28, fontWeight: '800' },
  date: { color: '#BAE6FD', fontSize: 12, marginTop: 2 },
  docName: { color: '#fff', fontSize: 17, fontWeight: '700', marginTop: 10 },
  specialization: { color: '#BAE6FD', fontSize: 12, marginTop: 2 },
  headerRight: { paddingTop: 4 },
  notifBtn: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 12 },
  currentPatientBanner: {
    backgroundColor: '#0F172A', marginHorizontal: 16, marginTop: 16,
    borderRadius: 14, padding: 14,
  },
  bannerLeft: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981' },
  bannerLabel: { color: '#94A3B8', fontSize: 12, fontWeight: '600' },
  bannerPatient: { color: '#fff', fontSize: 18, fontWeight: '800' },
  bannerType: { color: '#64748B', fontSize: 12, marginTop: 2 },
  statsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingTop: 16, gap: 8,
  },
  statCard: {
    width: '47%', backgroundColor: '#fff', borderRadius: 14, padding: 14,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  statIcon: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statVal: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  statLbl: { fontSize: 11, color: '#64748B', marginTop: 2 },
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  viewAll: { color: '#0EA5E9', fontSize: 13, fontWeight: '600' },
  quickGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  quickBtn: { alignItems: 'center', paddingVertical: 8 },
  quickIcon: { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  quickLabel: { fontSize: 12, color: '#374151', fontWeight: '600' },
  scheduleRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 8,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4,
  },
  scheduleTime: { fontSize: 12, fontWeight: '700', color: '#0EA5E9', width: 70 },
  scheduleInfo: { flex: 1 },
  schedulePatient: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  scheduleType: { fontSize: 12, color: '#64748B', marginTop: 2 },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 10, fontWeight: '700' },
});
