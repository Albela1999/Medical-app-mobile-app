import React, { useState, useContext } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { authAPI } from '../../services/api';

const ROLE_META = {
  ROLE_CLINIC_ADMIN:   { label: 'Clinic Admin',       icon: 'business-outline', color: '#6366F1' },
  ROLE_DOCTOR:         { label: 'Doctor',              icon: 'stethoscope',      color: '#0EA5E9' },
  ROLE_HOSPITAL_ADMIN: { label: 'Hospital Admin',      icon: 'medkit-outline',   color: '#10B981' },
  ROLE_DIAGNOSTIC:     { label: 'Diagnostic Center',   icon: 'flask-outline',    color: '#F59E0B' },
};

export default function LoginScreen({ route, navigation }) {
  const role = route?.params?.role ?? 'ROLE_CLINIC_ADMIN';
  const meta = ROLE_META[role] ?? ROLE_META.ROLE_CLINIC_ADMIN;

  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Validation', 'Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await authAPI.login({ email: email.trim().toLowerCase(), password, role });
      await login(res.data.token || res.data.accessToken, res.data.user || res.data);
    } catch (err) {
      // --- demo / mock login ---------------------------------------------------
      const mockUsers = {
        ROLE_CLINIC_ADMIN:   { id: 1, name: 'Admin User',      email, role: 'ROLE_CLINIC_ADMIN',   facilityName: 'City Clinic' },
        ROLE_DOCTOR:         { id: 2, name: 'Dr. Rajesh Kumar', email, role: 'ROLE_DOCTOR',         specialization: 'General Medicine' },
        ROLE_HOSPITAL_ADMIN: { id: 3, name: 'Hospital Admin',  email, role: 'ROLE_HOSPITAL_ADMIN', facilityName: 'Metro Hospital' },
        ROLE_DIAGNOSTIC:     { id: 4, name: 'Lab Manager',     email, role: 'ROLE_DIAGNOSTIC',     facilityName: 'MedLab Diagnostics' },
      };
      if (email && password.length >= 4) {
        await login('demo-token-' + role, mockUsers[role]);
      } else {
        Alert.alert('Login Failed', 'Invalid credentials. (For demo, use any email and password ≥ 4 chars)');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* Back */}
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#0F172A" />
          </TouchableOpacity>

          {/* Role badge */}
          <View style={[styles.roleBadge, { backgroundColor: meta.color + '15', borderColor: meta.color + '30' }]}>
            <Ionicons name={meta.icon} size={18} color={meta.color} />
            <Text style={[styles.roleBadgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your {meta.label} account</Text>

          {/* Email */}
          <View style={styles.labelRow}>
            <Text style={styles.label}>Email Address</Text>
          </View>
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="you@medmeeasy.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password */}
          <View style={styles.labelRow}>
            <Text style={styles.label}>Password</Text>
          </View>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: meta.color }, loading && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.loginBtnText}>Sign In</Text>
                <Ionicons name="log-in-outline" size={20} color="#fff" />
              </>
            )}
          </TouchableOpacity>

          {/* Change role */}
          <TouchableOpacity style={styles.switchRole} onPress={() => navigation.navigate('RoleSelection')}>
            <Text style={styles.switchRoleText}>Login with a different role</Text>
          </TouchableOpacity>

          <Text style={styles.demoNote}>Demo: any valid email + password ≥ 4 chars</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scroll: { paddingHorizontal: 24, paddingBottom: 48 },
  backBtn: { paddingVertical: 14, alignSelf: 'flex-start' },
  roleBadge: {
    flexDirection: 'row', alignItems: 'center',
    alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, gap: 6, marginBottom: 16,
  },
  roleBadgeText: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 4, marginBottom: 28 },
  labelRow: { marginBottom: 6 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151' },
  inputBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12, borderWidth: 1,
    borderColor: '#E2E8F0', paddingHorizontal: 14, height: 52, marginBottom: 16,
    elevation: 1,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: '#0F172A' },
  loginBtn: {
    flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', paddingVertical: 16,
    borderRadius: 14, gap: 10, marginTop: 8,
    elevation: 4, shadowOpacity: 0.3, shadowRadius: 8,
  },
  loginBtnDisabled: { opacity: 0.6 },
  loginBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  switchRole: { marginTop: 20, alignItems: 'center' },
  switchRoleText: { color: '#6366F1', fontSize: 14, fontWeight: '600' },
  demoNote: { textAlign: 'center', color: '#94A3B8', fontSize: 12, marginTop: 24 },
});
