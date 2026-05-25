import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { appointmentAPI } from '../../services/api';

const MOCK_DATA = [
  { id: 1, patientName: 'Arjun Sharma',   doctor: 'Dr. Priya Patel', date: 'Today',     time: '09:00 AM', type: 'Consultation', status: 'CONFIRMED' },
  { id: 2, patientName: 'Sunita Devi',    doctor: 'Dr. Rohan Mehta', date: 'Today',     time: '09:30 AM', type: 'Follow-up',    status: 'WAITING' },
  { id: 3, patientName: 'Ramesh Gupta',   doctor: 'Dr. Anita Singh', date: 'Today',     time: '10:00 AM', type: 'Emergency',    status: 'IN_PROGRESS' },
  { id: 4, patientName: 'Kavita Reddy',   doctor: 'Dr. Priya Patel', date: 'Today',     time: '10:30 AM', type: 'Consultation', status: 'CONFIRMED' },
  { id: 5, patientName: 'Mohammed Ali',   doctor: 'Dr. Rohan Mehta', date: 'Today',     time: '11:00 AM', type: 'Consultation', status: 'PENDING' },
  { id: 6, patientName: 'Priya Singh',    doctor: 'Dr. Anita Singh', date: 'Tomorrow',  time: '09:00 AM', type: 'Follow-up',    status: 'CONFIRMED' },
  { id: 7, patientName: 'Vikram Joshi',   doctor: 'Dr. Priya Patel', date: 'Tomorrow',  time: '11:30 AM', type: 'Consultation', status: 'PENDING' },
];

const STATUS_META = {
  CONFIRMED:   { label: 'Confirmed',   color: '#10B981', bg: '#DCFCE7' },
  WAITING:     { label: 'Waiting',     color: '#F59E0B', bg: '#FEF9C3' },
  IN_PROGRESS: { label: 'In Progress', color: '#6366F1', bg: '#EEF2FF' },
  PENDING:     { label: 'Pending',     color: '#64748B', bg: '#F1F5F9' },
  COMPLETED:   { label: 'Completed',   color: '#0EA5E9', bg: '#E0F2FE' },
  CANCELLED:   { label: 'Cancelled',   color: '#EF4444', bg: '#FEE2E2' },
};

const FILTERS = ['All', 'Today', 'Confirmed', 'Waiting', 'Pending', 'Completed'];

export default function AppointmentsScreen({ navigation }) {
  const [data, setData] = useState(MOCK_DATA);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const res = await appointmentAPI.getAll();
      if (res.data?.length) setData(res.data);
    } catch { /* use mock */ }
  };

  useFocusEffect(useCallback(() => { fetchData(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await appointmentAPI.updateStatus(id, newStatus);
    } catch { }
    setData(prev =>
      prev.map(a => a.id === id ? { ...a, status: newStatus } : a)
    );
  };

  const filtered = data.filter(a => {
    const matchSearch = a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'Today') return matchSearch && a.date === 'Today';
    return matchSearch && a.status === filter.toUpperCase();
  });

  const renderItem = ({ item }) => {
    const meta = STATUS_META[item.status] ?? STATUS_META.PENDING;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('AppointmentDetails', { appointment: item })}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.patientName?.[0]}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.patientName}>{item.patientName}</Text>
            <Text style={styles.doctorName}>{item.doctor}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[styles.badgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>
        </View>

        <View style={styles.cardMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={14} color="#64748B" />
            <Text style={styles.metaText}>{item.date} · {item.time}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="medical-outline" size={14} color="#64748B" />
            <Text style={styles.metaText}>{item.type}</Text>
          </View>
        </View>

        {/* Action buttons for pending/confirmed */}
        {(item.status === 'PENDING' || item.status === 'CONFIRMED') && (
          <View style={styles.actions}>
            {item.status === 'PENDING' && (
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#DCFCE7', borderColor: '#10B981' }]}
                onPress={() => handleStatusUpdate(item.id, 'CONFIRMED')}
              >
                <Ionicons name="checkmark-outline" size={14} color="#10B981" />
                <Text style={[styles.actionText, { color: '#10B981' }]}>Confirm</Text>
              </TouchableOpacity>
            )}
            {item.status === 'CONFIRMED' && (
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#EEF2FF', borderColor: '#6366F1' }]}
                onPress={() => handleStatusUpdate(item.id, 'IN_PROGRESS')}
              >
                <Ionicons name="play-outline" size={14} color="#6366F1" />
                <Text style={[styles.actionText, { color: '#6366F1' }]}>Start</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: '#FEE2E2', borderColor: '#EF4444' }]}
              onPress={() =>
                Alert.alert('Cancel Appointment', 'Are you sure?', [
                  { text: 'No' },
                  { text: 'Yes', onPress: () => handleStatusUpdate(item.id, 'CANCELLED') },
                ])
              }
            >
              <Ionicons name="close-outline" size={14} color="#EF4444" />
              <Text style={[styles.actionText, { color: '#EF4444' }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
        {item.status === 'IN_PROGRESS' && (
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#E0F2FE', borderColor: '#0EA5E9', alignSelf: 'flex-start', margin: 0, marginTop: 8 }]}
            onPress={() => handleStatusUpdate(item.id, 'COMPLETED')}
          >
            <Ionicons name="checkmark-done-outline" size={14} color="#0EA5E9" />
            <Text style={[styles.actionText, { color: '#0EA5E9' }]}>Mark Complete</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search patient or doctor..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filters */}
      <FlatList
        horizontal
        data={FILTERS}
        keyExtractor={i => i}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.filterChip, filter === item && styles.filterChipActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6366F1']} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No appointments found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', margin: 16,
    backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, height: 48,
    borderWidth: 1, borderColor: '#E2E8F0', elevation: 1,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A' },
  filters: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E8F0',
  },
  filterChipActive: { backgroundColor: '#6366F1', borderColor: '#6366F1' },
  filterText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  filterTextActive: { color: '#fff' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#6366F1' },
  info: { flex: 1 },
  patientName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  doctorName: { fontSize: 12, color: '#64748B', marginTop: 2 },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  cardMeta: { flexDirection: 'row', gap: 16, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: '#64748B' },
  actions: { flexDirection: 'row', gap: 8, marginTop: 10 },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1,
  },
  actionText: { fontSize: 12, fontWeight: '600' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
});
