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
  { id: 1,  name: 'Arjun Sharma',    age: 34, gender: 'Male',   mobile: '98765 43210', lastVisit: '2 days ago',   condition: 'Hypertension',   bloodGroup: 'A+' },
  { id: 2,  name: 'Sunita Devi',     age: 28, gender: 'Female', mobile: '87654 32109', lastVisit: 'Today',         condition: 'Diabetes',        bloodGroup: 'O+' },
  { id: 3,  name: 'Ramesh Gupta',    age: 55, gender: 'Male',   mobile: '76543 21098', lastVisit: 'Yesterday',    condition: 'Cardiac',         bloodGroup: 'B+' },
  { id: 4,  name: 'Kavita Reddy',    age: 42, gender: 'Female', mobile: '65432 10987', lastVisit: '1 week ago',   condition: 'Thyroid',         bloodGroup: 'AB+' },
  { id: 5,  name: 'Mohammed Ali',    age: 61, gender: 'Male',   mobile: '54321 09876', lastVisit: '3 days ago',   condition: 'Arthritis',       bloodGroup: 'O-' },
  { id: 6,  name: 'Priya Singh',     age: 25, gender: 'Female', mobile: '43210 98765', lastVisit: 'Today',         condition: 'Migraine',        bloodGroup: 'A-' },
  { id: 7,  name: 'Vikram Joshi',    age: 38, gender: 'Male',   mobile: '32109 87654', lastVisit: '5 days ago',   condition: 'Back Pain',       bloodGroup: 'B-' },
  { id: 8,  name: 'Anjali Mehta',    age: 30, gender: 'Female', mobile: '21098 76543', lastVisit: '2 weeks ago',  condition: 'Allergy',         bloodGroup: 'O+' },
];

const GENDER_COLORS = { Male: '#0EA5E9', Female: '#EC4899', Other: '#F59E0B' };

export default function PatientsScreen({ navigation }) {
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchPatients = async () => {
    try {
      const res = await patientAPI.getAll();
      if (res.data?.length) setPatients(res.data);
    } catch { /* use mock */ }
  };

  useFocusEffect(useCallback(() => { fetchPatients(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPatients();
    setRefreshing(false);
  };

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.mobile.includes(search) ||
    p.condition?.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }) => {
    const genderColor = GENDER_COLORS[item.gender] ?? '#6366F1';
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('PatientDetails', { patient: item })}
        activeOpacity={0.85}
      >
        <View style={[styles.avatar, { backgroundColor: genderColor + '20' }]}>
          <Text style={[styles.avatarText, { color: genderColor }]}>{item.name?.[0]}</Text>
        </View>

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{item.name}</Text>
            <View style={[styles.bloodBadge, { backgroundColor: '#FEE2E2' }]}>
              <Text style={styles.bloodText}>{item.bloodGroup}</Text>
            </View>
          </View>
          <Text style={styles.meta}>
            {item.age} yrs · {item.gender} · {item.condition}
          </Text>
          <View style={styles.bottomRow}>
            <View style={styles.metaItem}>
              <Ionicons name="phone-portrait-outline" size={12} color="#94A3B8" />
              <Text style={styles.metaText}>{item.mobile}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={12} color="#94A3B8" />
              <Text style={styles.metaText}>{item.lastVisit}</Text>
            </View>
          </View>
        </View>

        <Ionicons name="chevron-forward-outline" size={18} color="#CBD5E1" />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.topBar}>
        <Text style={styles.count}>{filtered.length} patients</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => Alert.alert('Add Patient', 'Patient registration form coming soon.')}>
          <Ionicons name="person-add-outline" size={18} color="#fff" />
          <Text style={styles.addText}>Add Patient</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, phone or condition..."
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
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8,
  },
  count: { fontSize: 14, color: '#64748B', fontWeight: '600' },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#6366F1', paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, elevation: 3,
  },
  addText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, height: 48,
    borderWidth: 1, borderColor: '#E2E8F0', elevation: 1,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 8,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  avatar: {
    width: 48, height: 48, borderRadius: 24,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  avatarText: { fontSize: 18, fontWeight: '800' },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  bloodBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  bloodText: { fontSize: 11, fontWeight: '700', color: '#EF4444' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 3 },
  bottomRow: { flexDirection: 'row', gap: 14, marginTop: 6 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, color: '#94A3B8' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
});
