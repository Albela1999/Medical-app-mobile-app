import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, ActivityIndicator, RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { appointmentAPI } from '../../services/api';

const QUICK_ACTIONS = [
  { icon: 'calendar-outline', label: 'Book\nAppointment', screen: 'BookAppointment', color: '#0EA5E9' },
  { icon: 'medical-outline', label: 'Find\nDoctors', screen: 'Doctors', color: '#10B981' },
  { icon: 'list-outline', label: 'My\nAppointments', screen: 'Appointments', color: '#F59E0B' },
  { icon: 'person-outline', label: 'My\nProfile', screen: 'Profile', color: '#8B5CF6' },
];

const SPECIALTIES = [
  { name: 'General Medicine', icon: 'medkit-outline' },
  { name: 'Cardiology', icon: 'heart-outline' },
  { name: 'Pediatrics', icon: 'happy-outline' },
  { name: 'Orthopedics', icon: 'body-outline' },
  { name: 'Dermatology', icon: 'color-palette-outline' },
  { name: 'Neurology', icon: 'git-network-outline' },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      if (!user?.patientId) return;

const res = await appointmentAPI.getMyAppointments(user.patientId);
      const all = res.data?.data || res.data || [];
      const upcoming = all.filter(
        (a) => a.status === 'confirmed' || a.status === 'pending',
      );
      setUpcomingAppointments(upcoming.slice(0, 3));
    } catch (e) {
      // Silently handle — not critical
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, []),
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
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#0EA5E9" />}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>{greeting()},</Text>
              <Text style={styles.userName}>{user?.name || 'Patient'}</Text>
            </View>
            <TouchableOpacity style={styles.notifBtn}>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.headerSub}>How are you feeling today?</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Quick Actions</Text>
          <View style={styles.quickGrid}>
            {QUICK_ACTIONS.map((action) => (
              <TouchableOpacity
                key={action.label}
                style={[styles.quickCard, { backgroundColor: theme.colors.card }]}
                onPress={() => navigation.navigate(action.screen)}
                activeOpacity={0.8}
              >
                <View style={[styles.quickIcon, { backgroundColor: action.color + '20' }]}>
                  <Ionicons name={action.icon} size={26} color={action.color} />
                </View>
                <Text style={[styles.quickLabel, { color: theme.colors.text }]}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Appointments */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Upcoming Appointments</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Appointments')}>
              <Text style={{ color: theme.colors.primary, fontWeight: '600', fontSize: 13 }}>View All</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator color="#0EA5E9" style={{ marginTop: 20 }} />
          ) : upcomingAppointments.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: theme.colors.card }]}>
              <Ionicons name="calendar-outline" size={40} color="#94A3B8" />
              <Text style={{ color: '#94A3B8', marginTop: 10, fontSize: 14 }}>
                No upcoming appointments
              </Text>
              <TouchableOpacity
                style={styles.bookNowBtn}
                onPress={() => navigation.navigate('BookAppointment')}
              >
                <Text style={styles.bookNowText}>Book Now</Text>
              </TouchableOpacity>
            </View>
          ) : (
            upcomingAppointments.map((apt) => (
              <View key={apt.id} style={[styles.aptCard, { backgroundColor: theme.colors.card }]}>
                <View style={styles.aptCardLeft}>
                  <View style={styles.aptAvatarWrap}>
                    <Ionicons name="person-circle" size={40} color="#0EA5E9" />
                  </View>
                  <View>
                    <Text style={[styles.aptDoctor, { color: theme.colors.text }]}>
                      {apt.doctorName}
                    </Text>
                    <Text style={{ color: '#64748B', fontSize: 12 }}>{apt.specialty}</Text>
                    <Text style={{ color: '#64748B', fontSize: 12 }}>{apt.hospitalName}</Text>
                  </View>
                </View>
                <View style={styles.aptCardRight}>
                  <Text style={{ fontSize: 12, color: '#64748B' }}>{apt.date}</Text>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#0EA5E9' }}>{apt.time}</Text>
                  <View style={[styles.aptBadge, {
                    backgroundColor: apt.status === 'confirmed' ? '#DCFCE7' : '#FEF9C3',
                  }]}>
                    <Text style={{
                      fontSize: 11, fontWeight: '600',
                      color: apt.status === 'confirmed' ? '#16A34A' : '#CA8A04',
                    }}>
                      {apt.status?.toUpperCase()}
                    </Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Browse by Specialty */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Browse by Specialty</Text>
          <View style={styles.specialtyGrid}>
            {SPECIALTIES.map((s) => (
              <TouchableOpacity
                key={s.name}
                style={[styles.specialtyCard, { backgroundColor: theme.colors.card }]}
                onPress={() => navigation.navigate('Doctors', { specialty: s.name })}
                activeOpacity={0.8}
              >
                <Ionicons name={s.icon} size={22} color="#0EA5E9" />
                <Text style={[styles.specialtyName, { color: theme.colors.text }]}>{s.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  greeting: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  userName: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 2 },
  notifBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 8 },
  section: { paddingHorizontal: 16, marginTop: 22 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 12 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quickCard: {
    width: '47%', padding: 16, borderRadius: 14,
    alignItems: 'center', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  quickIcon: { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  quickLabel: { fontSize: 13, fontWeight: '600', textAlign: 'center' },
  emptyCard: {
    padding: 32, borderRadius: 16,
    alignItems: 'center', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
  },
  bookNowBtn: {
    marginTop: 12, backgroundColor: '#0EA5E9',
    paddingHorizontal: 24, paddingVertical: 10, borderRadius: 20,
  },
  bookNowText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  aptCard: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: 14, borderRadius: 14,
    marginBottom: 10, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
  },
  aptCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  aptAvatarWrap: { marginRight: 2 },
  aptDoctor: { fontSize: 14, fontWeight: '700' },
  aptCardRight: { alignItems: 'flex-end', gap: 4 },
  aptBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  specialtyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  specialtyCard: {
    width: '30.5%', padding: 12, borderRadius: 12,
    alignItems: 'center', gap: 6, elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4,
  },
  specialtyName: { fontSize: 11, fontWeight: '600', textAlign: 'center' },
});
