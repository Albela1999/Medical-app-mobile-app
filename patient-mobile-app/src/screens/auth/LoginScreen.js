import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

const handleLogin = async () => {
  if (!form.email.trim() || !form.password.trim()) {
    Alert.alert('Validation Error', 'Please fill in all fields');
    return;
  }

  try {
    setLoading(true);

    const res = await authAPI.login({
      email: form.email.trim(),
      password: form.password,
    });

    console.log("LOGIN RESPONSE:", res.data);

    // ✅ FIXED: correct backend response parsing
    const responseData = res.data?.data;

    if (!res.data?.success || !responseData?.accessToken) {
      throw new Error("Invalid login response");
    }

    const token = responseData.accessToken;

    // ✅ Create user object manually
    const user = {
      email: responseData.email,
      patientId: responseData.patientId,
      role: responseData.role,
    };

    await login(token, user);

    // navigation.replace("PatientTabs");

  } catch (err) {
    console.log("LOGIN ERROR:", err?.response?.data || err.message);

    Alert.alert(
      'Login Failed',
      err?.response?.data?.message || 'Invalid credentials. Please try again.'
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Back */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0C1A2E" />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconWrap}>
            <Ionicons name="heart-circle" size={48} color="#0EA5E9" />
          </View>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue your health journey</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="mail-outline" size={20} color="#94A3B8" />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={form.email}
              onChangeText={(v) => setForm((p) => ({ ...p, email: v }))}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              value={form.password}
              onChangeText={(v) => setForm((p) => ({ ...p, password: v }))}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#94A3B8"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.btnPrimary, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="log-in-outline" size={20} color="#fff" />
                <Text style={styles.btnText}>Sign In</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Register Link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.footerLink}>Register</Text>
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
  header: { alignItems: 'center', marginTop: 16, marginBottom: 32 },
  iconWrap: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: '#E0F2FE', justifyContent: 'center',
    alignItems: 'center', marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '800', color: '#0C1A2E' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 6 },
  form: { gap: 4 },
  label: { fontSize: 13, fontWeight: '600', color: '#0C1A2E', marginBottom: 6, marginTop: 14 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderWidth: 1.5,
    borderColor: '#E0F2FE', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12,
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, color: '#0C1A2E' },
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
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { color: '#64748B', fontSize: 14 },
  footerLink: { color: '#0EA5E9', fontSize: 14, fontWeight: '700' },
});
