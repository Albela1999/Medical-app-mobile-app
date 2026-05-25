import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { appointmentAPI } from '../../services/api';

const MOCK = [
  { id: 1, patient: 'Arjun Sharma',  age: 34, time: '09:00 AM', date: 'Today',    type: 'Consultation', status: 'COMPLETED',   reason: 'Hypertension check' },
  { id: 2, patient: 'Sunita Devi',   age: 28, time: '09:30 AM', date: 'Today',    type: 'Follow-up',    status: 'COMPLETED',   reason: 'Diabetes management' },
  { id: 3, patient: 'Ramesh Gupta',  age: 55, time: '10:00 AM', date: 'Today',    type: 'Emergency',    status: 'IN_PROGRESS', reason: 'Chest pain' },
  { id: 4, patient: 'Kavita Reddy',  age: 42, time: '10:30 AM', date: 'Today',    type: 'Consultation', status: 'CONFIRMED',   reason: 'Thyroid follow-up' },
  { id: 5, patient: 'Mohammed Ali',  age: 61, time: '11:00 AM', date: 'Today',    type: 'Consultation', status: 'PENDING',     reason: 'Joint pain' },
  { id: 6, patient: 'Priya Singh',   age: 25, time: '02:00 PM', date: 'Today',    type: 'Follow-up',    status: 'PENDING',     reason: 'Migraine' },
  { id: 7, patient: 'Vikram Joshi',  age: 38, time: '09:00 AM', date: 'Tomorrow', type: 'Consultation', status: 'CONFIRMED',   reason: 'Back pain' },
];

const STATUS_META = {
  COMPLETED:   { label: 'Completed',   color: '#10B981', bg: '#DCFCE7' },
  IN_PROGRESS: { label: 'In Progress', color: '#6366F1', bg: '#EEF2FF' },
  CONFIRMED:   { label: 'Confirmed',   color: '#0EA5E9', bg: '#E0F2FE' },
  PENDING:     { label: 'Pending',     color: '#F59E0B', bg: '#FEF9C3' },
  CANCELLED:   { label: 'Cancelled',   color: '#EF4444', bg: '#FEE2E2' },
};

const FILTERS = ['All', 'Today', 'Pending', 'Confirmed', 'Completed'];

export default function DoctorAppointmentsScreen({ navigation }) {
  const [data, setData] = useState(MOCK);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const res = await appointmentAPI.getAll();
      if (res.data?.length) setData(res.data);
    } catch { }
  };

  useFocusEffect(useCallback(() => { fetchData(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const filtered = data.filter(a => {
    const matchSearch = a.patient.toLowerCase().includes(search.toLowerCase()) ||
      a.reason?.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'Today') return matchSearch && a.date === 'Today';
    return matchSearch && a.status === filter.toUpperCase();
  });

  const updateStatus = (id, status) => {
    setData(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const renderItem = ({ item }) => {
    const meta = STATUS_META[item.status] ?? STATUS_META.PENDING;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('AppointmentDetails', { appointment: item })}
        activeOpacity={0.85}
      >
        <View style={styles.cardTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.patient?.[0]}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.patientName}>{item.patient}</Text>
            <Text style={styles.meta}>{item.age} yrs · {item.type}</Text>
          </View>
          <View>
            <Text style={styles.time}>{item.time}</Text>
            <Text style={styles.dateLabel}>{item.date}</Text>
          </View>
        </View>

        <View style={styles.reasonRow}>
          <Ionicons name="chatbubble-ellipses-outline" size={13} color="#94A3B8" />
          <Text style={styles.reasonText}>{item.reason}</Text>
        </View>

        <View style={styles.cardBottom}>
          <View style={[styles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[styles.badgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>
          <View style={styles.actions}>
            {item.status === 'CONFIRMED' && (
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#E0F2FE' }]}
                onPress={() => updateStatus(item.id, 'IN_PROGRESS')}
              >
                <Text style={[styles.actionText, { color: '#0EA5E9' }]}>Start</Text>
              </TouchableOpacity>
            )}
            {item.status === 'IN_PROGRESS' && (
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#DCFCE7' }]}
                onPress={() => updateStatus(item.id, 'COMPLETED')}
              >
                <Text style={[styles.actionText, { color: '#10B981' }]}>Complete</Text>
              </TouchableOpacity>
            )}
            {(item.status === 'CONFIRMED' || item.status === 'PENDING') && (
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#EEF2FF' }]}
                onPress={() => navigation.navigate('Prescriptions')}
              >
                <Ionicons name="document-text-outline" size={13} color="#6366F1" />
                <Text style={[styles.actionText, { color: '#6366F1' }]}>Prescribe</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search patients..."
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

      <FlatList
        horizontal
        data={FILTERS}
        keyExtractor={i => i}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.chip, filter === item && styles.chipActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.chipText, filter === item && styles.chipTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0EA5E9']} />}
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
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E8F0' },
  chipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  chipText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#E0F2FE', justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  avatarText: { fontSize: 16, fontWeight: '800', color: '#0EA5E9' },
  info: { flex: 1 },
  patientName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  time: { fontSize: 13, fontWeight: '700', color: '#0F172A', textAlign: 'right' },
  dateLabel: { fontSize: 11, color: '#94A3B8', textAlign: 'right', marginTop: 2 },
  reasonRow: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  reasonText: { fontSize: 12, color: '#64748B', flex: 1 },
  cardBottom: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  actionText: { fontSize: 12, fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
});
