import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { appointmentAPI } from '../../services/api';

const APPOINTMENT_TYPES = ['Consultation', 'Follow-up', 'Emergency'];
const PAYMENT_METHODS = [
  { id: 'hospital', label: 'Pay at Hospital', icon: 'business-outline' },
  { id: 'online', label: 'Pay Online', icon: 'card-outline' },
];

export default function BookAppointmentScreen({ navigation, route }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { doctor, slot, date } = route.params || {};

  const [form, setForm] = useState({
    appointmentType: 'Consultation',
    reason: '',
    symptoms: '',
    paymentMethod: 'hospital',
  });
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [appointmentId, setAppointmentId] = useState(null);

  const update = (key, val) => setForm((p) => ({ ...p, [key]: val }));

 const handleBook = async () => {
  if (!form.reason.trim()) {
    Alert.alert('Required', 'Please provide a reason for visit');
    return;
  }

  try {
    setLoading(true);

    // ✅ IMPORTANT FIXES
    if (!user?.id) {
      Alert.alert('Error', 'User not logged in');
      return;
    }

    if (!doctor?.id || !date || !slot) {
      Alert.alert('Error', 'Missing appointment details');
      return;
    }

    const payload = {
  patientId: user.id,
  doctorId: doctor.id,

  // 🔥 STRICT VALIDATION
  facilityId: doctor.facilityId,

  date: date,
  time: slot,
  appointmentType: form.appointmentType,
  reason: form.reason,
};

    const res = await appointmentAPI.book(payload);

    const id =
      res?.data?.data?.id ||
      res?.data?.id ||
      `APT-${Date.now()}`;

    setAppointmentId(id);
    setConfirmed(true);

  } catch (err) {
    console.log('BOOK ERROR:', err);
    Alert.alert(
      'Booking Failed',
      err?.response?.data?.message || 'Try again'
    );
  } finally {
    setLoading(false);
  }
};
  if (confirmed) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.successCenter}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={80} color="#10B981" />
          </View>
          <Text style={[styles.successTitle, { color: theme.colors.text }]}>Appointment Confirmed!</Text>
          <Text style={{ color: theme.colors.subText, fontSize: 14, textAlign: 'center', marginTop: 8 }}>
            Your appointment has been successfully booked.
          </Text>

          <View style={[styles.confCard, { backgroundColor: theme.colors.card }]}>
            {[
              { label: 'Doctor', value: doctor?.name },
              { label: 'Date', value: date },
              { label: 'Time', value: slot },
              { label: 'Hospital', value: doctor?.hospital },
              { label: 'Appointment ID', value: String(appointmentId) },
              { label: 'Payment', value: form.paymentMethod === 'hospital' ? 'Pay at Hospital' : 'Online' },
            ].map((item) => (
              <View key={item.label} style={styles.confRow}>
                <Text style={{ color: theme.colors.subText, fontSize: 13 }}>{item.label}</Text>
                <Text style={{ color: theme.colors.text, fontSize: 13, fontWeight: '600' }}>{item.value}</Text>
              </View>
            ))}
          </View>

         <TouchableOpacity
  style={styles.doneBtnPrimary}
  onPress={() =>
    navigation.navigate('PatientTabs', {
      screen: 'Appointments',
    })
  }
>
  <Text style={styles.doneBtnText}>
    View My Appointments
  </Text>
</TouchableOpacity>
          <TouchableOpacity
            style={styles.doneBtnSecondary}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={{ color: '#0EA5E9', fontWeight: '600' }}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={[styles.pageTitle, { color: theme.colors.text }]}>Book Appointment</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Doctor Summary */}
        <View style={[styles.docSummary, { backgroundColor: theme.colors.primary }]}>
          <Ionicons name="person-circle" size={50} color="rgba(255,255,255,0.9)" />
          <View style={{ marginLeft: 12 }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>{doctor?.name}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>{doctor?.specialty}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>
              {date} · {slot}
            </Text>
          </View>
          <View style={styles.feeBadge}>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>₹{doctor?.fees}</Text>
          </View>
        </View>

        {/* Form */}
        <View style={{ padding: 16, gap: 16 }}>
          {/* Appointment Type */}
          <View>
            <Text style={[styles.label, { color: theme.colors.text }]}>Appointment Type</Text>
            <View style={styles.chipRow}>
              {APPOINTMENT_TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.chip, form.appointmentType === t && styles.chipActive]}
                  onPress={() => update('appointmentType', t)}
                >
                  <Text style={[styles.chipText, form.appointmentType === t && { color: '#fff' }]}>
                    {t}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Reason */}
          <View>
            <Text style={[styles.label, { color: theme.colors.text }]}>Reason for Visit *</Text>
            <View style={[styles.textArea, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <TextInput
                placeholder="Describe the reason for your visit..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={3}
                style={{ color: theme.colors.text, fontSize: 14, textAlignVertical: 'top' }}
                value={form.reason}
                onChangeText={(v) => update('reason', v)}
              />
            </View>
          </View>

          {/* Symptoms */}
          <View>
            <Text style={[styles.label, { color: theme.colors.text }]}>Symptoms (Optional)</Text>
            <View style={[styles.textArea, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <TextInput
                placeholder="List any symptoms you're experiencing..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={3}
                style={{ color: theme.colors.text, fontSize: 14, textAlignVertical: 'top' }}
                value={form.symptoms}
                onChangeText={(v) => update('symptoms', v)}
              />
            </View>
          </View>

          {/* Payment Method */}
          <View>
            <Text style={[styles.label, { color: theme.colors.text }]}>Payment Method</Text>
            {PAYMENT_METHODS.map((pm) => (
              <TouchableOpacity
                key={pm.id}
                style={[styles.paymentOption, { backgroundColor: theme.colors.card },
                  form.paymentMethod === pm.id && styles.paymentOptionActive,
                ]}
                onPress={() => update('paymentMethod', pm.id)}
              >
                <Ionicons name={pm.icon} size={24} color={form.paymentMethod === pm.id ? '#0EA5E9' : '#94A3B8'} />
                <Text style={[{ marginLeft: 12, fontSize: 15, fontWeight: '600' }, { color: form.paymentMethod === pm.id ? '#0EA5E9' : theme.colors.text }]}>
                  {pm.label}
                </Text>
                {form.paymentMethod === pm.id && (
                  <Ionicons name="checkmark-circle" size={22} color="#0EA5E9" style={{ marginLeft: 'auto' }} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Confirm Button */}
      <View style={[styles.footer, { backgroundColor: theme.colors.background }]}>
        <TouchableOpacity
          style={[styles.confirmBtn, loading && styles.btnDisabled]}
          onPress={handleBook}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="checkmark-circle-outline" size={22} color="#fff" />
              <Text style={styles.confirmBtnText}>Confirm Booking · ₹{doctor?.fees}</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pageTitle: { fontSize: 18, fontWeight: '700' },
  docSummary: {
    flexDirection: 'row', alignItems: 'center',
    margin: 16, borderRadius: 16, padding: 16,
  },
  feeBadge: {
    marginLeft: 'auto', backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12,
  },
  label: { fontSize: 14, fontWeight: '700', marginBottom: 10 },
  chipRow: { flexDirection: 'row', gap: 10 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 9,
    borderRadius: 20, borderWidth: 1.5, borderColor: '#CBD5E1',
    backgroundColor: '#fff',
  },
  chipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  chipText: { color: '#64748B', fontWeight: '600', fontSize: 13 },
  textArea: {
    borderWidth: 1.5, borderRadius: 12, padding: 12, minHeight: 80,
  },
  paymentOption: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  paymentOptionActive: { borderColor: '#0EA5E9', backgroundColor: '#F0F9FF' },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 16, borderTopWidth: 1, borderTopColor: '#E0F2FE',
  },
  confirmBtn: {
    flexDirection: 'row', backgroundColor: '#0EA5E9',
    paddingVertical: 16, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', gap: 10,
    elevation: 4, shadowColor: '#0EA5E9', shadowOpacity: 0.35, shadowRadius: 8,
  },
  btnDisabled: { opacity: 0.65 },
  confirmBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  successCenter: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  successIcon: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#DCFCE7', justifyContent: 'center', alignItems: 'center',
    marginBottom: 20,
  },
  successTitle: { fontSize: 26, fontWeight: '800', textAlign: 'center' },
  confCard: {
    width: '100%', borderRadius: 16, padding: 16,
    marginTop: 20, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  confRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  doneBtnPrimary: {
    width: '100%', backgroundColor: '#0EA5E9',
    paddingVertical: 16, borderRadius: 14,
    alignItems: 'center', marginTop: 20,
  },
  doneBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  doneBtnSecondary: { marginTop: 14, paddingVertical: 10 },
});
