import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function PatientDetailsScreen({ route, navigation }) {
  const { patient } = route.params ?? {};

  if (!patient) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.noData}>Patient not found</Text>
      </SafeAreaView>
    );
  }

  const DETAIL_ROWS = [
    { icon: 'person-outline',          label: 'Age',          value: `${patient.age} years` },
    { icon: 'male-female-outline',     label: 'Gender',       value: patient.gender },
    { icon: 'water-outline',           label: 'Blood Group',  value: patient.bloodGroup },
    { icon: 'phone-portrait-outline',  label: 'Mobile',       value: patient.mobile },
    { icon: 'medical-outline',         label: 'Condition',    value: patient.condition },
    { icon: 'time-outline',            label: 'Last Visit',   value: patient.lastVisit },
    { icon: 'repeat-outline',          label: 'Total Visits', value: `${patient.visits ?? '-'} visits` },
  ].filter(r => r.value);

  const genderColor = patient.gender === 'Male' ? '#0EA5E9' : '#EC4899';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        {/* Header */}
        <View style={[styles.header, { backgroundColor: genderColor }]}>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>{patient.name?.[0]}</Text>
          </View>
          <Text style={styles.headerName}>{patient.name}</Text>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>{patient.bloodGroup}</Text>
          </View>
        </View>

        {/* Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Patient Information</Text>
          {DETAIL_ROWS.map((row, i) => (
            <View key={i} style={[styles.detailRow, i < DETAIL_ROWS.length - 1 && styles.detailBorder]}>
              <View style={[styles.detailIcon, { backgroundColor: genderColor + '15' }]}>
                <Ionicons name={row.icon} size={16} color={genderColor} />
              </View>
              <Text style={styles.detailLabel}>{row.label}</Text>
              <Text style={styles.detailValue}>{row.value}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => navigation.navigate('Appointments')}
              activeOpacity={0.8}
            >
              <Ionicons name="calendar-outline" size={22} color="#6366F1" />
              <Text style={styles.actionLabel}>Book Appt</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => navigation.navigate('Prescriptions', { patient })}
              activeOpacity={0.8}
            >
              <Ionicons name="document-text-outline" size={22} color="#0EA5E9" />
              <Text style={styles.actionLabel}>Prescribe</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => Alert.alert('Lab Test', 'Redirect to lab order screen')}
              activeOpacity={0.8}
            >
              <Ionicons name="flask-outline" size={22} color="#F59E0B" />
              <Text style={styles.actionLabel}>Lab Test</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => Alert.alert('Billing', 'Redirect to billing screen')}
              activeOpacity={0.8}
            >
              <Ionicons name="receipt-outline" size={22} color="#10B981" />
              <Text style={styles.actionLabel}>Billing</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  backBtn: {
    position: 'absolute', top: 16, left: 16, zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.25)', width: 38, height: 38,
    borderRadius: 19, justifyContent: 'center', alignItems: 'center',
  },
  noData: { textAlign: 'center', marginTop: 60, color: '#94A3B8', fontSize: 16 },
  header: {
    paddingTop: 60, paddingBottom: 32, alignItems: 'center',
    paddingHorizontal: 24,
  },
  headerAvatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center',
    marginBottom: 12,
  },
  headerAvatarText: { fontSize: 32, fontWeight: '900', color: '#fff' },
  headerName: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerBadge: {
    marginTop: 8, backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20,
  },
  headerBadgeText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  card: {
    margin: 16, backgroundColor: '#fff', borderRadius: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, overflow: 'hidden',
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#64748B', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  detailRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13 },
  detailBorder: { borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  detailIcon: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  detailLabel: { flex: 1, fontSize: 14, color: '#64748B' },
  detailValue: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  actionsCard: {
    marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, paddingBottom: 16,
  },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 },
  actionBtn: { width: '25%', alignItems: 'center', paddingVertical: 16, gap: 6 },
  actionLabel: { fontSize: 12, color: '#374151', fontWeight: '600', textAlign: 'center' },
});
