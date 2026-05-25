import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const ROLES = [
  {
    id: 'ROLE_CLINIC_ADMIN',
    title: 'Clinic Admin',
    subtitle: 'Manage clinic operations, appointments & staff',
    icon: 'business-outline',
    color: '#6366F1',
    bg: '#EEF2FF',
  },
  {
    id: 'ROLE_DOCTOR',
    title: 'Doctor',
    subtitle: 'Manage your schedule, patients & prescriptions',
    icon: 'stethoscope',
    color: '#0EA5E9',
    bg: '#E0F2FE',
  },
  {
    id: 'ROLE_HOSPITAL_ADMIN',
    title: 'Hospital Admin',
    subtitle: 'Oversee hospital-wide operations & departments',
    icon: 'medkit-outline',
    color: '#10B981',
    bg: '#DCFCE7',
  },
  {
    id: 'ROLE_DIAGNOSTIC',
    title: 'Diagnostic Center',
    subtitle: 'Manage lab tests, reports and sample collection',
    icon: 'flask-outline',
    color: '#F59E0B',
    bg: '#FEF9C3',
  },
];

export default function RoleSelectionScreen({ navigation }) {
  const [selected, setSelected] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#0F172A" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Select Your Role</Text>
        <Text style={styles.subtitle}>Choose the role that matches your position in the facility</Text>

        {ROLES.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[
              styles.roleCard,
              selected === role.id && styles.roleCardActive,
              selected === role.id && { borderColor: role.color },
            ]}
            onPress={() => setSelected(role.id)}
            activeOpacity={0.8}
          >
            <View style={[styles.roleIcon, { backgroundColor: role.bg }]}>
              <Ionicons name={role.icon} size={30} color={role.color} />
            </View>
            <View style={styles.roleText}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleSubtitle}>{role.subtitle}</Text>
            </View>
            {selected === role.id && (
              <Ionicons name="checkmark-circle" size={26} color={role.color} />
            )}
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.continueBtn, !selected && styles.continueBtnDisabled]}
          onPress={() => selected && navigation.navigate('Login', { role: selected })}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  backBtn: { paddingHorizontal: 16, paddingVertical: 14 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#64748B', marginBottom: 24, lineHeight: 21 },
  roleCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderRadius: 16,
    padding: 16, marginBottom: 12,
    borderWidth: 2, borderColor: '#E2E8F0',
    elevation: 2, shadowColor: '#000',
    shadowOpacity: 0.06, shadowRadius: 6,
  },
  roleCardActive: { backgroundColor: '#FAFBFF' },
  roleIcon: {
    width: 60, height: 60, borderRadius: 30,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  roleText: { flex: 1 },
  roleTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  roleSubtitle: { fontSize: 13, color: '#64748B', marginTop: 3, lineHeight: 18 },
  continueBtn: {
    flexDirection: 'row', backgroundColor: '#6366F1',
    paddingVertical: 16, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
    gap: 10, marginTop: 12,
    elevation: 4, shadowColor: '#6366F1',
    shadowOpacity: 0.35, shadowRadius: 8,
  },
  continueBtnDisabled: { backgroundColor: '#CBD5E1', elevation: 0 },
  continueBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
