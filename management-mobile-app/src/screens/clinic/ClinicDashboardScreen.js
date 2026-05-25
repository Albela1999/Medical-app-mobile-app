import React, { useState, useContext, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import { dashboardAPI, appointmentAPI } from '../../services/api';

const MOCK_STATS = [
  { label: "Today's Appts",  value: '24', icon: 'calendar-outline',   color: '#6366F1', bg: '#EEF2FF' },
  { label: 'Total Patients', value: '312', icon: 'people-outline',    color: '#0EA5E9', bg: '#E0F2FE' },
  { label: 'Pending Tests',  value: '8',   icon: 'flask-outline',      color: '#F59E0B', bg: '#FEF9C3' },
  { label: "Revenue (₹k)",   value: '1.4', icon: 'cash-outline',       color: '#10B981', bg: '#DCFCE7' },
];

const MOCK_APPOINTMENTS = [
  { id: 1, patientName: 'Arjun Sharma',    doctor: 'Dr. Priya Patel', time: '09:00 AM', type: 'Consultation', status: 'CONFIRMED' },
  { id: 2, patientName: 'Sunita Devi',     doctor: 'Dr. Rohan Mehta', time: '09:30 AM', type: 'Follow-up',    status: 'WAITING' },
  { id: 3, patientName: 'Ramesh Gupta',    doctor: 'Dr. Anita Singh', time: '10:00 AM', type: 'Emergency',    status: 'IN_PROGRESS' },
  { id: 4, patientName: 'Kavita Reddy',    doctor: 'Dr. Priya Patel', time: '10:30 AM', type: 'Consultation', status: 'CONFIRMED' },
  { id: 5, patientName: 'Mohammed Ali',    doctor: 'Dr. Rohan Mehta', time: '11:00 AM', type: 'Consultation', status: 'PENDING' },
];

const STATUS_META = {
  CONFIRMED:   { label: 'Confirmed',  color: '#10B981', bg: '#DCFCE7' },
  WAITING:     { label: 'Waiting',    color: '#F59E0B', bg: '#FEF9C3' },
  IN_PROGRESS: { label: 'In Progress',color: '#6366F1', bg: '#EEF2FF' },
  PENDING:     { label: 'Pending',    color: '#64748B', bg: '#F1F5F9' },
  COMPLETED:   { label: 'Completed',  color: '#0EA5E9', bg: '#E0F2FE' },
  CANCELLED:   { label: 'Cancelled',  color: '#EF4444', bg: '#FEE2E2' },
};

const QUICK_ACTIONS = [
  { label: 'Schedule',   icon: 'calendar-outline',    screen: 'Appointments', color: '#6366F1' },
  { label: 'Patients',   icon: 'people-outline',      screen: 'Patients',     color: '#0EA5E9' },
  { label: 'Pharmacy',   icon: 'medkit-outline',      screen: 'Pharmacy',     color: '#10B981' },
  { label: 'Billing',    icon: 'receipt-outline',     screen: 'Billing',      color: '#F59E0B' },
  { label: 'Lab',        icon: 'flask-outline',       screen: 'Lab',          color: '#EC4899' },
  { label: 'More',       icon: 'grid-outline',        screen: 'More',         color: '#64748B' },
];

export default function ClinicDashboardScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(MOCK_STATS);
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const [statsRes, apptRes] = await Promise.all([
        dashboardAPI.getClinicStats(),
        appointmentAPI.getToday(),
      ]);
      if (statsRes.data) setStats(statsRes.data);
      if (apptRes.data) setAppointments(apptRes.data.slice(0, 5));
    } catch {
      // use mock data
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6366F1']} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting()},</Text>
            <Text style={styles.userName}>{user?.name || 'Admin'}</Text>
            {user?.facilityName && (
              <Text style={styles.facility}>
                <Ionicons name="business-outline" size={12} color="#A5B4FC" /> {user.facilityName}
              </Text>
            )}
          </View>
          <TouchableOpacity style={styles.notifBtn} onPress={() => Alert.alert('Notifications', 'No new notifications')}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: s.bg }]}>
                <Ionicons name={s.icon} size={22} color={s.color} />
              </View>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {QUICK_ACTIONS.map((a) => (
              <TouchableOpacity
                key={a.label}
                style={styles.actionBtn}
                onPress={() => navigation.navigate(a.screen)}
                activeOpacity={0.8}
              >
                <View style={[styles.actionIcon, { backgroundColor: a.color + '15' }]}>
                  <Ionicons name={a.icon} size={22} color={a.color} />
                </View>
                <Text style={styles.actionLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Appointments */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Appointments')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {appointments.map((appt) => {
            const meta = STATUS_META[appt.status] ?? STATUS_META.PENDING;
            return (
              <TouchableOpacity
                key={appt.id}
                style={styles.apptCard}
                onPress={() => navigation.navigate('AppointmentDetails', { appointment: appt })}
                activeOpacity={0.85}
              >
                <View style={styles.apptAvatar}>
                  <Text style={styles.apptAvatarText}>{appt.patientName?.[0] ?? 'P'}</Text>
                </View>
                <View style={styles.apptInfo}>
                  <Text style={styles.apptPatient}>{appt.patientName}</Text>
                  <Text style={styles.apptDoctor}>{appt.doctor} · {appt.type}</Text>
                </View>
                <View style={styles.apptRight}>
                  <Text style={styles.apptTime}>{appt.time}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: meta.bg }]}>
                    <Text style={[styles.statusText, { color: meta.color }]}>{meta.label}</Text>
                  </View>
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
    backgroundColor: '#6366F1', paddingHorizontal: 20, paddingTop: 16,
    paddingBottom: 28, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
  },
  greeting: { color: '#C7D2FE', fontSize: 14 },
  userName: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 2 },
  facility: { color: '#A5B4FC', fontSize: 12, marginTop: 4 },
  notifBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)', padding: 8,
    borderRadius: 12, marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 12, paddingTop: 16, gap: 8,
  },
  statCard: {
    width: '47%', backgroundColor: '#fff', borderRadius: 14,
    padding: 14, alignItems: 'flex-start',
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  statIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statValue: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  statLabel: { fontSize: 12, color: '#64748B', marginTop: 2 },
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  viewAll: { color: '#6366F1', fontSize: 13, fontWeight: '600' },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  actionBtn: { width: '30%', alignItems: 'center', paddingVertical: 12 },
  actionIcon: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  actionLabel: { fontSize: 12, color: '#374151', fontWeight: '600' },
  apptCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 8,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4,
  },
  apptAvatar: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: '#EEF2FF',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  apptAvatarText: { fontSize: 16, fontWeight: '700', color: '#6366F1' },
  apptInfo: { flex: 1 },
  apptPatient: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  apptDoctor: { fontSize: 12, color: '#64748B', marginTop: 2 },
  apptRight: { alignItems: 'flex-end' },
  apptTime: { fontSize: 13, fontWeight: '600', color: '#0F172A', marginBottom: 4 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '700' },
});
