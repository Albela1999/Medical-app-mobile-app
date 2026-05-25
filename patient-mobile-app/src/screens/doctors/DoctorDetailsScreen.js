import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { doctorAPI } from '../../services/api';

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
];

function InfoRow({ icon, label, value, theme }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={18} color="#0EA5E9" />
      </View>
      <View>
        <Text style={{ color: theme.colors.subText, fontSize: 12 }}>{label}</Text>
        <Text style={{ color: theme.colors.text, fontSize: 14, fontWeight: '600' }}>{value}</Text>
      </View>
    </View>
  );
}

export default function DoctorDetailsScreen({ navigation, route }) {
  const { theme } = useTheme();
  const doctor = route.params?.doctor || {};
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [availability, setAvailability] = useState(doctor.slots || TIME_SLOTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const res = await doctorAPI.getAvailability(doctor.id, selectedDate);
        const slots = res.data?.data || res.data || [];
        if (slots.length > 0) setAvailability(slots);
      } catch {
        // Use default slots
      }
    };
    if (doctor.id) fetchAvailability();
  }, [selectedDate, doctor.id]);

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }),
      value: d.toISOString().split('T')[0],
    };
  });

  const handleBookNow = () => {
    if (!selectedSlot) {
      Alert.alert('Select Slot', 'Please select an appointment slot');
      return;
    }
    navigation.navigate('BookAppointment', {
      doctor,
      slot: selectedSlot,
      date: selectedDate,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        {/* Doctor Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: theme.colors.card }]}>
          <View style={styles.avatarWrap}>
            <Ionicons name="person-circle" size={80} color="#0EA5E9" />
          </View>
          <Text style={[styles.docName, { color: theme.colors.text }]}>{doctor.name}</Text>
          <Text style={{ color: '#0EA5E9', fontWeight: '600', fontSize: 15 }}>{doctor.specialty}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#F59E0B" />
            <Text style={{ color: '#F59E0B', fontWeight: '700', fontSize: 14, marginLeft: 4 }}>
              {doctor.rating}
            </Text>
            <Text style={{ color: theme.colors.subText, fontSize: 13, marginLeft: 8 }}>
              • {doctor.experience} experience
            </Text>
          </View>
        </View>

        {/* Info */}
        <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Doctor Information</Text>
          <InfoRow icon="business-outline" label="Hospital" value={doctor.hospital || 'City General Hospital'} theme={theme} />
          <InfoRow icon="location-outline" label="Location" value={doctor.location || 'Mumbai, Maharashtra'} theme={theme} />
          <InfoRow icon="cash-outline" label="Consultation Fee" value={`₹${doctor.fees || 500} per visit`} theme={theme} />
          <InfoRow icon="time-outline" label="Available Slots" value={`${doctor.availableSlots || 0} slots today`} theme={theme} />
        </View>

        {/* Select Date */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {dates.map((d) => (
              <TouchableOpacity
                key={d.value}
                style={[styles.dateChip, selectedDate === d.value && styles.dateChipActive]}
                onPress={() => { setSelectedDate(d.value); setSelectedSlot(null); }}
              >
                <Text style={[styles.dateChipText, selectedDate === d.value && { color: '#fff' }]}>
                  {d.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Select Time Slot */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Select Time Slot</Text>
          <View style={styles.slotGrid}>
            {availability.map((slot) => (
              <TouchableOpacity
                key={slot}
                style={[styles.slotChip, selectedSlot === slot && styles.slotChipActive]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text style={[styles.slotText, selectedSlot === slot && { color: '#fff' }]}>
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Book Button */}
      <View style={[styles.bookBar, { backgroundColor: theme.colors.background }]}>
        {selectedSlot && (
          <View style={styles.selectedSlotInfo}>
            <Ionicons name="time-outline" size={16} color="#0EA5E9" />
            <Text style={{ color: '#0EA5E9', fontWeight: '600', fontSize: 13, marginLeft: 6 }}>
              {selectedDate} at {selectedSlot}
            </Text>
          </View>
        )}
        <TouchableOpacity
          style={[styles.bookBtn, !selectedSlot && styles.bookBtnDisabled]}
          onPress={handleBookNow}
          activeOpacity={0.85}
        >
          <Ionicons name="calendar-outline" size={20} color="#fff" />
          <Text style={styles.bookBtnText}>Book Appointment</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: { padding: 16, alignSelf: 'flex-start' },
  profileCard: {
    margin: 16, borderRadius: 16, padding: 24,
    alignItems: 'center', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  avatarWrap: { marginBottom: 8 },
  docName: { fontSize: 22, fontWeight: '800', marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  infoCard: {
    marginHorizontal: 16, borderRadius: 16, padding: 16, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', padding: 10, gap: 12 },
  infoIcon: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#E0F2FE', justifyContent: 'center', alignItems: 'center',
  },
  section: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  dateChip: {
    paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: 20, backgroundColor: '#fff',
    borderWidth: 1.5, borderColor: '#CBD5E1',
  },
  dateChipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  dateChipText: { color: '#64748B', fontWeight: '600', fontSize: 13 },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slotChip: {
    paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: 12, backgroundColor: '#fff',
    borderWidth: 1.5, borderColor: '#CBD5E1',
  },
  slotChipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  slotText: { color: '#64748B', fontWeight: '600', fontSize: 13 },
  bookBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 16, borderTopWidth: 1, borderTopColor: '#E0F2FE',
  },
  selectedSlotInfo: {
    flexDirection: 'row', alignItems: 'center',
    marginBottom: 10, paddingHorizontal: 4,
  },
  bookBtn: {
    flexDirection: 'row', backgroundColor: '#0EA5E9',
    paddingVertical: 16, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', gap: 10,
    elevation: 4, shadowColor: '#0EA5E9', shadowOpacity: 0.35, shadowRadius: 8,
  },
  bookBtnDisabled: { backgroundColor: '#94A3B8' },
  bookBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
