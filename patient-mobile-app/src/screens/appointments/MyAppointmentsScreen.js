import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { appointmentAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

const STATUS_CONFIG = {
  confirmed:  { label: 'Confirmed',  color: '#16A34A', bg: '#DCFCE7', icon: 'checkmark-circle' },
  pending:    { label: 'Pending',    color: '#CA8A04', bg: '#FEF9C3', icon: 'time' },
  completed:  { label: 'Completed', color: '#64748B', bg: '#F1F5F9', icon: 'checkmark-done' },
  cancelled:  { label: 'Cancelled', color: '#DC2626', bg: '#FEE2E2', icon: 'close-circle' },
};

// Fallback mock data
const MOCK_APPOINTMENTS = [
  {
    id: 1, doctorName: 'Dr. Rajesh Kumar', specialty: 'Cardiology',
    hospitalName: 'City General Hospital', date: '2026-03-20', time: '10:00 AM',
    status: 'confirmed', queuePosition: 3, fees: 500, location: 'Mumbai, Maharashtra',
  },
  {
    id: 2, doctorName: 'Dr. Priya Sharma', specialty: 'Pediatrics',
    hospitalName: 'Apollo Health Center', date: '2026-03-22', time: '2:30 PM',
    status: 'pending', fees: 400, location: 'Delhi, Delhi',
  },
  {
    id: 3, doctorName: 'Dr. Amit Patel', specialty: 'General Medicine',
    hospitalName: 'Max Super Specialty', date: '2026-03-10', time: '11:00 AM',
    status: 'completed', fees: 350, location: 'Bangalore, Karnataka',
  },
];

function AppointmentCard({ apt, theme, onCancel }) {
const cfg =
  STATUS_CONFIG[(apt.status || '').toLowerCase()] ||
  STATUS_CONFIG.pending;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
      <View style={styles.cardTop}>
        <View style={styles.docRow}>
          <Ionicons name="person-circle" size={44} color="#0EA5E9" />
          <View style={{ marginLeft: 10, flex: 1 }}>
           <Text style={[styles.docName, { color: theme.colors.text }]}>
  Dr. {apt.doctor?.firstName || ''} {apt.doctor?.lastName || ''}
</Text>
            <Text style={{ color: '#0EA5E9', fontSize: 12, fontWeight: '600' }}>{apt.doctor?.specialization || apt.specialty || 'General'}</Text>
            <Text style={{ color: theme.colors.subText, fontSize: 12 }}>{apt.facility?.facilityName || 'Hospital'}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
            <Ionicons name={cfg.icon} size={12} color={cfg.color} />
            <Text style={{ fontSize: 11, color: cfg.color, fontWeight: '700', marginLeft: 3 }}>
              {cfg.label}
            </Text>
          </View>
        </View>

        <View style={[styles.divider, { borderColor: theme.colors.border }]} />

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={15} color={theme.colors.subText} />
            <Text style={{ color: theme.colors.subText, fontSize: 13, marginLeft: 6 }}>{apt.appointmentDate}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="time-outline" size={15} color={theme.colors.subText} />
            <Text style={{ color: theme.colors.subText, fontSize: 13, marginLeft: 6 }}>{apt.appointmentTime}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="cash-outline" size={15} color="#10B981" />
            <Text style={{ color: '#10B981', fontSize: 13, fontWeight: '600', marginLeft: 6 }}>₹{apt.consultationFee || apt.fees || 0}</Text>
          </View>
        </View>

        {apt.status === 'confirmed' && apt.queuePosition && (
          <View style={styles.queueBanner}>
            <Ionicons name="people-outline" size={16} color="#0EA5E9" />
            <Text style={{ color: '#0EA5E9', fontSize: 13, fontWeight: '600', marginLeft: 8 }}>
              Queue Position: #{apt.queuePosition}
            </Text>
          </View>
        )}

        <View style={styles.cardActions}>
          <View style={styles.detailItem}>
            <Ionicons name="location-outline" size={14} color={theme.colors.subText} />
            <Text style={{ color: theme.colors.subText, fontSize: 12, marginLeft: 4 }}>{apt.location}</Text>
          </View>
          {(apt.status === 'confirmed' || apt.status === 'pending') && (
            <TouchableOpacity onPress={() => onCancel(apt.id)} style={styles.cancelBtn}>
              <Text style={{ color: '#DC2626', fontSize: 13, fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

export default function MyAppointmentsScreen({ navigation }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
const fetchAppointments = async () => {
  try {
    setLoading(true);

    if (!user?.patientId) {
  console.log("❌ USER PATIENT ID MISSING:", user);
  return;
}
    const res = await appointmentAPI.getMyAppointments(user.patientId);
    // ✅ HANDLE ALL CASES (pagination / normal / nested)
    const list =
      Array.isArray(res.data)
        ? res.data
        : res.data?.content ||
          res.data?.data?.content ||
          res.data?.data ||
          [];

    if (list.length > 0) {
      setAppointments(list);
    } else {
      setAppointments([]);
    }

  } catch (err) {
    console.log('FETCH APPOINTMENTS ERROR:', err);
  } finally {
    setLoading(false);
  }
};

  useFocusEffect(
    useCallback(() => {
      fetchAppointments();
    }, []),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAppointments();
    setRefreshing(false);
  };

  const handleCancel = (id) => {
    Alert.alert('Cancel Appointment', 'Are you sure you want to cancel this appointment?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          try {
            await appointmentAPI.cancel(id);
            setAppointments((prev) =>
              prev.map((a) => (a.id === id ? { ...a, status: 'cancelled' } : a)),
            );
          } catch {
            Alert.alert('Error', 'Could not cancel appointment');
          }
        },
      },
    ]);
  };

 const filtered = appointments.filter((a) => {

  const status = (a.status || '').toLowerCase();

  if (filter === 'All') {
    return true;
  }

  if (filter === 'Upcoming') {
    return (
      status === 'pending' ||
      status === 'confirmed' ||
      status === 'scheduled'
    );
  }

  if (filter === 'Completed') {
    return status === 'completed';
  }

  if (filter === 'Cancelled') {
    return status === 'cancelled';
  }

  return true;
});

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>My Appointments</Text>
        <Text style={{ color: theme.colors.subText, fontSize: 13 }}>
          {appointments.length} total
        </Text>
      </View>

      {/* Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      >
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && { color: '#fff' }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      {loading ? (
        <ActivityIndicator color="#0EA5E9" style={{ marginTop: 40 }} size="large" />
      ) : (
        <ScrollView
          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#0EA5E9" />}
        >
          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="calendar-outline" size={56} color="#94A3B8" />
              <Text style={{ color: '#94A3B8', marginTop: 12, fontSize: 15 }}>
                No {filter.toLowerCase()} appointments
              </Text>
              <TouchableOpacity
                style={styles.bookBtn}
                onPress={() => navigation.navigate('BookAppointment')}
              >
                <Text style={{ color: '#fff', fontWeight: '700' }}>Book Appointment</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filtered.map((apt, index) => (
              <AppointmentCard
  key={apt.appointmentId || index} apt={apt} theme={theme} onCancel={handleCancel} />
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20,
    paddingTop: 16, paddingBottom: 8,
  },
  title: { fontSize: 24, fontWeight: '800' },
  filterRow: { maxHeight: 50, marginBottom: 4 },
  filterChip: {
    paddingHorizontal: 16, paddingVertical: 9,
    borderRadius: 20, backgroundColor: '#fff',
    borderWidth: 1.5, borderColor: '#CBD5E1',
  },
  filterChipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  filterText: { color: '#64748B', fontWeight: '600', fontSize: 13 },
  card: {
    borderRadius: 16, padding: 16, marginBottom: 12,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  cardTop: { gap: 8 },
  docRow: { flexDirection: 'row', alignItems: 'center' },
  docName: { fontSize: 15, fontWeight: '700' },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, marginLeft: 'auto',
  },
  divider: { borderTopWidth: 1, marginVertical: 4 },
  detailsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  detailItem: { flexDirection: 'row', alignItems: 'center' },
  queueBanner: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#E0F2FE', borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 8,
  },
  cardActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cancelBtn: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 8, borderWidth: 1, borderColor: '#DC2626',
  },
  empty: { alignItems: 'center', paddingTop: 60 },
  bookBtn: {
    marginTop: 16, backgroundColor: '#0EA5E9',
    paddingHorizontal: 28, paddingVertical: 12, borderRadius: 20,
  },
});
