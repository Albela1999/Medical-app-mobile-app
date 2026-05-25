import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, ActivityIndicator, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { doctorAPI } from '../../services/api';

const SPECIALTIES = [
  'All', 'General Medicine', 'Cardiology', 'Pediatrics',
  'Orthopedics', 'Dermatology', 'Neurology', 'Gynecology',
  'ENT', 'Ophthalmology',
];

function DoctorCard({ doctor, onPress, theme }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.card }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.cardHeader}>
        <View style={styles.avatarWrap}>
          <Ionicons name="person-circle" size={52} color="#0EA5E9" />
        </View>
        <View style={styles.cardInfo}>
          <Text style={[styles.docName, { color: theme.colors.text }]}>{doctor.name}</Text>
          <Text style={{ color: '#0EA5E9', fontWeight: '600', fontSize: 13 }}>{doctor.specialty}</Text>
          <Text style={{ color: theme.colors.subText, fontSize: 12, marginTop: 2 }}>
            {doctor.experience} experience
          </Text>
        </View>
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color="#F59E0B" />
          <Text style={{ fontSize: 12, fontWeight: '700', color: '#F59E0B', marginLeft: 2 }}>
            {doctor.rating}
          </Text>
        </View>
      </View>

      <View style={{ height: 1, backgroundColor: theme.colors.border, marginVertical: 10 }} />

      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <Ionicons name="business-outline" size={14} color={theme.colors.subText} />
          <Text style={{ color: theme.colors.subText, fontSize: 12, marginLeft: 4 }}>{doctor.hospital}</Text>
        </View>
        <View style={styles.footerItem}>
          <Ionicons name="location-outline" size={14} color={theme.colors.subText} />
          <Text style={{ color: theme.colors.subText, fontSize: 12, marginLeft: 4 }}>{doctor.location}</Text>
        </View>
      </View>

      <View style={styles.cardActions}>
        <View style={styles.feesBadge}>
          <Ionicons name="cash-outline" size={14} color="#10B981" />
          <Text style={{ color: '#10B981', fontWeight: '700', fontSize: 13, marginLeft: 4 }}>
            ₹{doctor.fees} / visit
          </Text>
        </View>
        <View style={styles.slotsBadge}>
          <Ionicons name="time-outline" size={14} color="#0EA5E9" />
          <Text style={{ color: '#0EA5E9', fontSize: 12, fontWeight: '600', marginLeft: 4 }}>
            {doctor.availableSlots || 0} slots available
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function DoctorListScreen({ navigation, route }) {
  const { theme } = useTheme();

  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(route?.params?.specialty || 'All');

  /* 🔥 FIXED API MAPPING */
  const fetchDoctors = async () => {
  try {
    setLoading(true);

    const res = await doctorAPI.getAll("9ee175fc-9741-40cb-ad29-35f1929e4cbf");

    console.log("FULL RESPONSE:", res.data);

    // ✅ FIX: extract doctors correctly
   const list =
  Array.isArray(res.data)
    ? res.data
    : res.data?.content || res.data?.data?.content || [];
    if (!list.length) {
      console.log("⚠️ No doctors from backend");
      setDoctors([]);
      return;
    }
const mapped = await Promise.all(
  list.map(async (doc) => {
    let slotsCount = 0;

    try {
      const today = new Date().toISOString().split('T')[0];

      const slots = await doctorAPI.getSlots(doc.doctor_uuid, today);

      // ✅ FIX HERE
      slotsCount = Array.isArray(slots) ? slots.length : 0;

    } catch (e) {
      console.log("❌ SLOT ERROR:", e);
    }

    return {
      id: doc.doctor_uuid,
      name: `Dr. ${doc.first_name || ''} ${doc.last_name || ''}`,
      specialty: doc.specialty || 'General',
      experience: `${doc.experience_years || 0} years`,
      rating: doc.rating || 4.5,
      fees: doc.consultation_fee || 500,
      hospital: doc.hospital_name || 'Hospital',
      location: doc.city || '',
      availableSlots: slotsCount, // ✅ now correct
      facilityId: doc.facility_id || doc.facilityId || null,
    };
  })
);
    console.log("MAPPED DOCTORS:", mapped);

    setDoctors(mapped);

  } catch (err) {
    console.log('❌ DOCTOR FETCH ERROR:', err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    let list = doctors;

    if (selectedSpecialty !== 'All') {
      list = list.filter((d) =>
        d.specialty?.toLowerCase().includes(selectedSpecialty.toLowerCase()),
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name?.toLowerCase().includes(q) ||
          d.specialty?.toLowerCase().includes(q) ||
          d.hospital?.toLowerCase().includes(q),
      );
    }

    setFiltered(list);
  }, [search, selectedSpecialty, doctors]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDoctors();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      
      {/* Search */}
      <View style={[styles.searchWrap, { backgroundColor: theme.colors.card }]}>
        <Ionicons name="search-outline" size={20} color="#94A3B8" />
        <TextInput
          style={[styles.searchInput, { color: theme.colors.text }]}
          placeholder="Search doctors, specialties..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
        {SPECIALTIES.map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.filterChip,
              selectedSpecialty === s && styles.filterChipActive,
            ]}
            onPress={() => setSelectedSpecialty(s)}
          >
            <Text style={[
              styles.filterChipText,
              selectedSpecialty === s && styles.filterChipTextActive,
            ]}>
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      {loading ? (
        <ActivityIndicator color="#0EA5E9" size="large" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {filtered.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              theme={theme}
              onPress={() =>
                navigation.navigate('DoctorDetails', {
                  doctor: doc, // 🔥 pass full doctor
                })
              }
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

/* SAME STYLES — NO CHANGE */
const styles = StyleSheet.create({
  container: { flex: 1 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', margin: 16, padding: 12, borderRadius: 14 },
  searchInput: { flex: 1 },
  filterRow: { maxHeight: 48 },
  filterChip: { padding: 10, borderRadius: 20, borderWidth: 1 },
  filterChipActive: { backgroundColor: '#0EA5E9' },
  filterChipText: { color: '#64748B' },
  filterChipTextActive: { color: '#fff' },
  card: { padding: 16, marginBottom: 12, borderRadius: 16 },
  cardHeader: { flexDirection: 'row' },
  avatarWrap: { marginRight: 10 },
  cardInfo: { flex: 1 },
  docName: { fontWeight: '700' },
  ratingBadge: { flexDirection: 'row' },
  cardFooter: {},
  footerItem: { flexDirection: 'row' },
  cardActions: { flexDirection: 'row', justifyContent: 'space-between' },
});