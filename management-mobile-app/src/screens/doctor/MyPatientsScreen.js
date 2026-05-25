import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { patientAPI } from '../../services/api';

const MOCK_PATIENTS = [
  { id: 1, name: 'Arjun Sharma',  age: 34, gender: 'Male',   lastVisit: 'Today',        condition: 'Hypertension', visits: 8,  bloodGroup: 'A+' },
  { id: 2, name: 'Sunita Devi',   age: 28, gender: 'Female', lastVisit: 'Today',         condition: 'Diabetes',     visits: 12, bloodGroup: 'O+' },
  { id: 3, name: 'Ramesh Gupta',  age: 55, gender: 'Male',   lastVisit: '2 days ago',   condition: 'Cardiac',      visits: 5,  bloodGroup: 'B+' },
  { id: 4, name: 'Kavita Reddy',  age: 42, gender: 'Female', lastVisit: '1 week ago',   condition: 'Thyroid',      visits: 20, bloodGroup: 'AB+' },
  { id: 5, name: 'Mohammed Ali',  age: 61, gender: 'Male',   lastVisit: '3 days ago',   condition: 'Arthritis',    visits: 3,  bloodGroup: 'O-' },
  { id: 6, name: 'Priya Singh',   age: 25, gender: 'Female', lastVisit: '1 month ago',  condition: 'Migraine',     visits: 6,  bloodGroup: 'A-' },
];

export default function MyPatientsScreen({ navigation }) {
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('All');

  const fetchPatients = async () => {
    try {
      const res = await patientAPI.getAll();
      if (res.data?.length) setPatients(res.data);
    } catch { }
  };

  useFocusEffect(useCallback(() => { fetchPatients(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPatients();
    setRefreshing(false);
  };

  const filtered = patients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition?.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'Recent') return matchSearch && (p.lastVisit === 'Today' || p.lastVisit?.includes('days'));
    if (filter === 'Male') return matchSearch && p.gender === 'Male';
    if (filter === 'Female') return matchSearch && p.gender === 'Female';
    return matchSearch;
  });

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('PatientDetails', { patient: item })}
      activeOpacity={0.85}
    >
      <View style={[styles.avatar, { backgroundColor: item.gender === 'Male' ? '#E0F2FE' : '#FCE7F3' }]}>
        <Text style={[styles.avatarText, { color: item.gender === 'Male' ? '#0EA5E9' : '#EC4899' }]}>
          {item.name?.[0]}
        </Text>
      </View>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.bloodTag}>
            <Text style={styles.bloodText}>{item.bloodGroup}</Text>
          </View>
        </View>
        <Text style={styles.meta}>{item.age} yrs · {item.gender} · {item.condition}</Text>
        <View style={styles.bottomRow}>
          <View style={styles.metItem}>
            <Ionicons name="time-outline" size={12} color="#94A3B8" />
            <Text style={styles.metText}>{item.lastVisit}</Text>
          </View>
          <View style={styles.metItem}>
            <Ionicons name="repeat-outline" size={12} color="#94A3B8" />
            <Text style={styles.metText}>{item.visits} visits</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={styles.prescribeBtn}
        onPress={() => navigation.navigate('Prescriptions', { patient: item })}
      >
        <Ionicons name="document-text-outline" size={16} color="#0EA5E9" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search patients or condition..."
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
        data={['All', 'Recent', 'Male', 'Female']}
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
            <Ionicons name="people-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No patients found</Text>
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
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 8,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { fontSize: 18, fontWeight: '800' },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  bloodTag: { backgroundColor: '#FEE2E2', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  bloodText: { fontSize: 11, fontWeight: '700', color: '#EF4444' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 3 },
  bottomRow: { flexDirection: 'row', gap: 14, marginTop: 5 },
  metItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metText: { fontSize: 11, color: '#94A3B8' },
  prescribeBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#E0F2FE', justifyContent: 'center', alignItems: 'center',
  },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
});
