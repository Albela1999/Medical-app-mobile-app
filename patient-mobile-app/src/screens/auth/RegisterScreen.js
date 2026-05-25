import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function RegisterScreen({ navigation }) {
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    address: '',
    emergencyContact: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const update = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const validateStep1 = () => {
    if (!form.fullName.trim()) return 'Full name is required';
    if (!form.email.trim() || !form.email.includes('@')) return 'Valid email is required';
    if (!form.mobile.trim() || form.mobile.length !== 10) return 'Valid 10-digit mobile is required';
    if (form.password.length < 6) return 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    return null;
  };

  const handleNext = () => {
    const err = validateStep1();
    if (err) { Alert.alert('Validation', err); return; }
    setStep(2);
  };

  const mapBloodGroup = (bg) => {
  const map = {
    'A+': 'A_POSITIVE',
    'A-': 'A_NEGATIVE',
    'B+': 'B_POSITIVE',
    'B-': 'B_NEGATIVE',
    'AB+': 'AB_POSITIVE',
    'AB-': 'AB_NEGATIVE',
    'O+': 'O_POSITIVE',
    'O-': 'O_NEGATIVE',
  };
  return map[bg] || null;
};

 const handleRegister = async () => {
  if (!form.gender) {
    Alert.alert('Validation', 'Please select gender');
    return;
  }

  try {
    setLoading(true);

    // 🔥 split full name
    const names = form.fullName.trim().split(' ');

    const payload = {
      firstName: names[0] || '',
      lastName: names.slice(1).join(' ') || '',
      email: form.email.trim(),
      phone: form.mobile.trim(), // ✅ FIXED
      password: form.password,

      gender: form.gender.toUpperCase(), // ✅ FIXED
      bloodGroup: mapBloodGroup(form.bloodGroup), // ✅ FIXED

      dateOfBirth: form.dateOfBirth,
      address: form.address,
      emergencyContact: form.emergencyContact,
    };

    console.log('PAYLOAD:', payload);

    const res = await authAPI.register(payload);

    console.log('RESPONSE:', res);

    // ✅ backend returns ApiResponse
    const patient = res.data;

    // no token yet (auth not implemented)
    await login(null, patient);

    Alert.alert('Success', 'Account created successfully');

  } catch (err) {
    console.log('REGISTER ERROR:', err);

    Alert.alert(
      'Registration Failed',
      err?.message || 'Something went wrong. Please try again.'
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Back */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => (step === 2 ? setStep(1) : navigation.goBack())}
        >
          <Ionicons name="arrow-back" size={24} color="#0C1A2E" />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Step {step} of 2</Text>

          {/* Progress Bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressBar, { width: step === 1 ? '50%' : '100%' }]} />
          </View>
        </View>

        {step === 1 ? (
          <View style={styles.form}>
            <Text style={styles.sectionTitle}>Account Details</Text>

            {[
              { key: 'fullName', label: 'Full Name', icon: 'person-outline', placeholder: 'Your full name' },
              { key: 'email', label: 'Email', icon: 'mail-outline', placeholder: 'email@example.com', keyboard: 'email-address' },
              { key: 'mobile', label: 'Mobile Number', icon: 'call-outline', placeholder: '10-digit mobile', keyboard: 'number-pad', maxLen: 10 },
            ].map((f) => (
              <View key={f.key}>
                <Text style={styles.label}>{f.label}</Text>
                <View style={styles.inputWrap}>
                  <Ionicons name={f.icon} size={20} color="#94A3B8" />
                  <TextInput
                    style={styles.input}
                    placeholder={f.placeholder}
                    placeholderTextColor="#94A3B8"
                    keyboardType={f.keyboard || 'default'}
                    autoCapitalize={f.keyboard === 'email-address' ? 'none' : 'words'}
                    maxLength={f.maxLen}
                    value={form[f.key]}
                    onChangeText={(v) => update(f.key, v)}
                  />
                </View>
              </View>
            ))}

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrap}>
              <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" />
              <TextInput
                style={styles.input}
                placeholder="At least 6 characters"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                value={form.password}
                onChangeText={(v) => update('password', v)}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#94A3B8" />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputWrap}>
              <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" />
              <TextInput
                style={styles.input}
                placeholder="Re-enter password"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                value={form.confirmPassword}
                onChangeText={(v) => update('confirmPassword', v)}
              />
            </View>

            <TouchableOpacity style={styles.btnPrimary} onPress={handleNext} activeOpacity={0.85}>
              <Text style={styles.btnText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.form}>
            <Text style={styles.sectionTitle}>Health Profile</Text>

            <Text style={styles.label}>Date of Birth</Text>
            <View style={styles.inputWrap}>
              <Ionicons name="calendar-outline" size={20} color="#94A3B8" />
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#94A3B8"
                value={form.dateOfBirth}
                onChangeText={(v) => update('dateOfBirth', v)}
              />
            </View>

            <Text style={styles.label}>Gender</Text>
            <View style={styles.chipRow}>
              {['Male', 'Female', 'Other'].map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[styles.chip, form.gender === g && styles.chipActive]}
                  onPress={() => update('gender', g)}
                >
                  <Text style={[styles.chipText, form.gender === g && styles.chipTextActive]}>
                    {g}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Blood Group</Text>
            <View style={styles.chipRow}>
              {BLOOD_GROUPS.map((bg) => (
                <TouchableOpacity
                  key={bg}
                  style={[styles.chip, form.bloodGroup === bg && styles.chipActive]}
                  onPress={() => update('bloodGroup', bg)}
                >
                  <Text style={[styles.chipText, form.bloodGroup === bg && styles.chipTextActive]}>
                    {bg}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Address</Text>
            <View style={styles.inputWrap}>
              <Ionicons name="location-outline" size={20} color="#94A3B8" />
              <TextInput
                style={styles.input}
                placeholder="Your address"
                placeholderTextColor="#94A3B8"
                value={form.address}
                onChangeText={(v) => update('address', v)}
              />
            </View>

            <Text style={styles.label}>Emergency Contact Number</Text>
            <View style={styles.inputWrap}>
              <Ionicons name="call-outline" size={20} color="#94A3B8" />
              <TextInput
                style={styles.input}
                placeholder="Emergency contact mobile"
                placeholderTextColor="#94A3B8"
                keyboardType="number-pad"
                maxLength={10}
                value={form.emergencyContact}
                onChangeText={(v) => update('emergencyContact', v)}
              />
            </View>

            <TouchableOpacity
              style={[styles.btnPrimary, loading && styles.btnDisabled]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
                  <Text style={styles.btnText}>Create Account</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Login Link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.footerLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF' },
  scroll: { paddingHorizontal: 24, paddingBottom: 40 },
  backBtn: { marginTop: 12, marginBottom: 8, alignSelf: 'flex-start' },
  header: { marginBottom: 28 },
  title: { fontSize: 30, fontWeight: '800', color: '#0C1A2E' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 4, marginBottom: 12 },
  progressTrack: { height: 6, backgroundColor: '#E0F2FE', borderRadius: 3 },
  progressBar: { height: 6, backgroundColor: '#0EA5E9', borderRadius: 3 },
  form: { gap: 4 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0C1A2E', marginBottom: 8 },
  label: { fontSize: 13, fontWeight: '600', color: '#0C1A2E', marginBottom: 6, marginTop: 14 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderWidth: 1.5,
    borderColor: '#E0F2FE', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, gap: 10,
  },
  input: { flex: 1, fontSize: 15, color: '#0C1A2E' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1.5, borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  chipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  chipText: { color: '#64748B', fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: '#fff' },
  btnPrimary: {
    flexDirection: 'row', backgroundColor: '#0EA5E9',
    paddingVertical: 16, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
    gap: 10, marginTop: 28,
    elevation: 4, shadowColor: '#0EA5E9',
    shadowOpacity: 0.35, shadowRadius: 8,
  },
  btnDisabled: { opacity: 0.65 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 22 },
  footerText: { color: '#64748B', fontSize: 14 },
  footerLink: { color: '#0EA5E9', fontSize: 14, fontWeight: '700' },
});
