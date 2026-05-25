import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { labAPI } from '../../services/api';

const MOCK_TESTS = [
  { id: 1,  patient: 'Arjun Sharma',   test: 'Complete Blood Count',      category: 'Haematology',   time: '09:00 AM', priority: 'ROUTINE',  status: 'PENDING',    cost: 350  },
  { id: 2,  patient: 'Sunita Devi',    test: 'Blood Glucose Fasting',     category: 'Biochemistry',  time: '09:30 AM', priority: 'URGENT',   status: 'IN_PROGRESS',cost: 120  },
  { id: 3,  patient: 'Ramesh Gupta',   test: 'Thyroid Panel (TSH/T3/T4)', category: 'Biochemistry',  time: '10:00 AM', priority: 'ROUTINE',  status: 'COMPLETED',  cost: 650  },
  { id: 4,  patient: 'Kavita Reddy',   test: 'Urine Routine Exam',        category: 'Routine',       time: '10:30 AM', priority: 'ROUTINE',  status: 'PENDING',    cost: 80   },
  { id: 5,  patient: 'Mohammed Ali',   test: 'Lipid Profile',             category: 'Biochemistry',  time: '11:00 AM', priority: 'ROUTINE',  status: 'PENDING',    cost: 480  },
  { id: 6,  patient: 'Priya Singh',    test: 'Chest X-Ray',               category: 'Radiology',     time: '11:30 AM', priority: 'URGENT',   status: 'IN_PROGRESS',cost: 900  },
  { id: 7,  patient: 'Vikram Joshi',   test: 'Ultrasound Abdomen',        category: 'Radiology',     time: '02:00 PM', priority: 'ROUTINE',  status: 'PENDING',    cost: 1200 },
];

const STATUS_META = {
  PENDING:     { label: 'Pending',     color: '#F59E0B', bg: '#FEF9C3', next: 'IN_PROGRESS', nextLabel: 'Start'    },
  IN_PROGRESS: { label: 'Processing',  color: '#6366F1', bg: '#EEF2FF', next: 'COMPLETED',   nextLabel: 'Complete' },
  COMPLETED:   { label: 'Completed',   color: '#10B981', bg: '#DCFCE7', next: null,          nextLabel: null       },
};

const PRIORITY_META = {
  URGENT:  { label: 'Urgent',  color: '#EF4444' },
  ROUTINE: { label: 'Routine', color: '#64748B' },
};

const FILTERS = ['All', 'Pending', 'In Progress', 'Completed'];

export default function LabScreen() {
  const [tests, setTests] = useState(MOCK_TESTS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchTests = async () => {
    try {
      const res = await labAPI.getTests();
      if (res.data?.length) setTests(res.data);
    } catch { /* use mock */ }
  };

  useFocusEffect(useCallback(() => { fetchTests(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTests();
    setRefreshing(false);
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await labAPI.updateTest(id, { status: newStatus });
    } catch { }
    setTests(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const filtered = tests.filter(t => {
    const matchSearch = t.patient.toLowerCase().includes(search.toLowerCase()) ||
      t.test.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'In Progress') return matchSearch && t.status === 'IN_PROGRESS';
    return matchSearch && t.status === filter.toUpperCase();
  });

  const stats = {
    pending: tests.filter(t => t.status === 'PENDING').length,
    inProgress: tests.filter(t => t.status === 'IN_PROGRESS').length,
    completed: tests.filter(t => t.status === 'COMPLETED').length,
  };

  const renderItem = ({ item }) => {
    const meta = STATUS_META[item.status];
    const priority = PRIORITY_META[item.priority];
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.testIcon}>
            <Ionicons name="flask-outline" size={20} color="#6366F1" />
          </View>
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.testName}>{item.test}</Text>
              <Text style={[styles.priority, { color: priority.color }]}>● {priority.label}</Text>
            </View>
            <Text style={styles.patient}>{item.patient} · {item.category}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[styles.badgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={13} color="#94A3B8" />
            <Text style={styles.metaText}>{item.time}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="cash-outline" size={13} color="#94A3B8" />
            <Text style={styles.metaText}>₹{item.cost}</Text>
          </View>

          {meta.next && (
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: meta.bg, borderColor: meta.color }]}
              onPress={() => handleStatusUpdate(item.id, meta.next)}
            >
              <Text style={[styles.actionBtnText, { color: meta.color }]}>{meta.nextLabel}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.stat, { backgroundColor: '#FEF9C3' }]}>
          <Text style={[styles.statVal, { color: '#F59E0B' }]}>{stats.pending}</Text>
          <Text style={styles.statLbl}>Pending</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#EEF2FF' }]}>
          <Text style={[styles.statVal, { color: '#6366F1' }]}>{stats.inProgress}</Text>
          <Text style={styles.statLbl}>Processing</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#DCFCE7' }]}>
          <Text style={[styles.statVal, { color: '#10B981' }]}>{stats.completed}</Text>
          <Text style={styles.statLbl}>Completed</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search patient or test..."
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
            style={[styles.chip, filter === item && styles.chipActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.chipText, filter === item && styles.chipTextActive]}>{item}</Text>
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
            <Ionicons name="flask-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No lab tests found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  statsRow: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  stat: { flex: 1, borderRadius: 12, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 22, fontWeight: '800' },
  statLbl: { fontSize: 10, color: '#374151', marginTop: 2 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 10,
    backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, height: 48,
    borderWidth: 1, borderColor: '#E2E8F0', elevation: 1,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A' },
  filters: { paddingHorizontal: 16, paddingBottom: 10, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E8F0' },
  chipActive: { backgroundColor: '#6366F1', borderColor: '#6366F1' },
  chipText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 8,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  testIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testName: { flex: 1, fontSize: 14, fontWeight: '700', color: '#0F172A' },
  priority: { fontSize: 11, fontWeight: '700' },
  patient: { fontSize: 12, color: '#64748B', marginTop: 2 },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: '#64748B' },
  actionBtn: { marginLeft: 'auto', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  actionBtnText: { fontSize: 12, fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
});
