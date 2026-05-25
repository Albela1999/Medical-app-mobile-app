import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const FEATURES = [
  {
    icon: 'calendar-outline',
    title: 'Easy Appointment Booking',
    description: 'Book appointments with qualified doctors in a few taps',
  },
  {
    icon: 'search-outline',
    title: 'Find Specialists',
    description: 'Browse doctors by specialty, location and availability',
  },
  {
    icon: 'notifications-outline',
    title: 'Real-time Updates',
    description: 'Get live queue position and appointment reminders',
  },
  {
    icon: 'shield-checkmark-outline',
    title: 'ABDM Compliant',
    description: 'Your health data is secured and privacy-protected',
  },
];

export default function LandingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.logoWrap}>
            <Ionicons name="heart-circle" size={64} color="#0EA5E9" />
          </View>
          <Text style={styles.appName}>MedMeeasy</Text>
          <Text style={styles.tagline}>Your Health, Our Priority</Text>
          <Text style={styles.subtitle}>
            Book appointments, track your health journey, and connect with
            qualified healthcare professionals — all in one place.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureCard}>
              <View style={styles.featureIconWrap}>
                <Ionicons name={f.icon} size={26} color="#0EA5E9" />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* CTA */}
        <View style={styles.cta}>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.85}
          >
            <Ionicons name="person-add-outline" size={20} color="#fff" />
            <Text style={styles.btnPrimaryText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnSecondary}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.85}
          >
            <Text style={styles.btnSecondaryText}>Already have an account? Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF' },
  scroll: { paddingBottom: 36 },
  hero: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 36, paddingBottom: 20 },
  logoWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#0EA5E9',
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  appName: { fontSize: 36, fontWeight: '800', color: '#0C1A2E', letterSpacing: 0.5 },
  tagline: { fontSize: 16, fontWeight: '600', color: '#0EA5E9', marginTop: 4 },
  subtitle: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    paddingHorizontal: 8,
  },
  features: { paddingHorizontal: 20, marginTop: 8 },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#0EA5E9',
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  featureIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 15, fontWeight: '700', color: '#0C1A2E' },
  featureDesc: { fontSize: 13, color: '#64748B', marginTop: 3, lineHeight: 19 },
  cta: { paddingHorizontal: 20, marginTop: 20 },
  btnPrimary: {
    flexDirection: 'row',
    backgroundColor: '#0EA5E9',
    paddingVertical: 16,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: '#0EA5E9',
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  btnSecondary: {
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: '#0EA5E9',
  },
  btnSecondaryText: { color: '#0EA5E9', fontSize: 15, fontWeight: '600' },
});
