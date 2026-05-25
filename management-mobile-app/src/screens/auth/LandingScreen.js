import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const FEATURES = [
  { icon: 'calendar-outline', title: 'Appointment Management', desc: 'Schedule and track OPD/IPD appointments' },
  { icon: 'people-outline', title: 'Patient Records', desc: 'Comprehensive EMR and patient history' },
  { icon: 'flask-outline', title: 'Lab & Diagnostics', desc: 'Test requests, reports and results' },
  { icon: 'medical-outline', title: 'Pharmacy', desc: 'Inventory, dispensing and prescriptions' },
  { icon: 'receipt-outline', title: 'Billing & Invoicing', desc: 'Insurance claims and payment tracking' },
  { icon: 'videocam-outline', title: 'Teleconsultation', desc: 'Remote consultations and follow-ups' },
];

export default function LandingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.logoWrap}>
            <Ionicons name="pulse" size={60} color="#6366F1" />
          </View>
          <Text style={styles.appName}>MedMeeasy</Text>
          <Text style={styles.tagline}>Management Suite</Text>
          <Text style={styles.subtitle}>
            Comprehensive hospital & clinic management platform — NABH, FHIR,
            ABDM & DPDP Act Compliant.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <Text style={styles.sectionTitle}>Platform Capabilities</Text>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureCard}>
              <View style={styles.featureIconWrap}>
                <Ionicons name={f.icon} size={24} color="#6366F1" />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* CTA */}
        <View style={styles.cta}>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => navigation.navigate('RoleSelection')}
            activeOpacity={0.85}
          >
            <Ionicons name="log-in-outline" size={20} color="#fff" />
            <Text style={styles.btnPrimaryText}>Select Role & Login</Text>
          </TouchableOpacity>
          <Text style={styles.complianceNote}>
            NABH • FHIR R4 • ABDM • NHP • DPDP Act 2023 Compliant
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scroll: { paddingBottom: 36 },
  hero: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 32, paddingBottom: 20 },
  logoWrap: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: '#EEF2FF', justifyContent: 'center',
    alignItems: 'center', marginBottom: 16,
    elevation: 4, shadowColor: '#6366F1',
    shadowOpacity: 0.2, shadowRadius: 8,
  },
  appName: { fontSize: 34, fontWeight: '800', color: '#0F172A', letterSpacing: 0.5 },
  tagline: { fontSize: 16, fontWeight: '700', color: '#6366F1', marginTop: 4 },
  subtitle: { textAlign: 'center', color: '#64748B', fontSize: 13, lineHeight: 21, marginTop: 12 },
  features: { paddingHorizontal: 20, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  featureCard: {
    flexDirection: 'row', backgroundColor: '#FFFFFF',
    padding: 14, borderRadius: 12, marginBottom: 10,
    alignItems: 'center', elevation: 1,
    shadowColor: '#6366F1', shadowOpacity: 0.06, shadowRadius: 4,
  },
  featureIconWrap: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: '#EEF2FF', justifyContent: 'center',
    alignItems: 'center', marginRight: 14,
  },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  featureDesc: { fontSize: 12, color: '#64748B', marginTop: 2, lineHeight: 18 },
  cta: { paddingHorizontal: 20, marginTop: 16 },
  btnPrimary: {
    flexDirection: 'row', backgroundColor: '#6366F1',
    paddingVertical: 16, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', gap: 10,
    elevation: 4, shadowColor: '#6366F1',
    shadowOpacity: 0.4, shadowRadius: 8,
  },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  complianceNote: {
    textAlign: 'center', color: '#94A3B8',
    fontSize: 11, marginTop: 14, lineHeight: 18,
  },
});
