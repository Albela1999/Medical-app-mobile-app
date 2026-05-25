import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const STATUS_META = {
  CONFIRMED:   { label: 'Confirmed',   color: '#10B981', bg: '#DCFCE7' },
  WAITING:     { label: 'Waiting',     color: '#F59E0B', bg: '#FEF9C3' },
  IN_PROGRESS: { label: 'In Progress', color: '#6366F1', bg: '#EEF2FF' },
  PENDING:     { label: 'Pending',     color: '#64748B', bg: '#F1F5F9' },
  COMPLETED:   { label: 'Completed',   color: '#0EA5E9', bg: '#E0F2FE' },
  CANCELLED:   { label: 'Cancelled',   color: '#EF4444', bg: '#FEE2E2' },
};

export default function AppointmentDetailsScreen({ route, navigation }) {
  const { appointment } = route.params ?? {};

  if (!appointment) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backBtnPlain} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.noData}>Appointment not found</Text>
      </SafeAreaView>
    );
  }

  const meta = STATUS_META[appointment.status] ?? STATUS_META.PENDING;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.statusBanner, { backgroundColor: meta.bg }]}>
            <Text style={[styles.statusText, { color: meta.color }]}>{meta.label}</Text>
          </View>
          <Text style={styles.headerPatient}>{appointment.patientName ?? appointment.patient}</Text>
          {appointment.doctor && <Text style={styles.headerDoctor}>{appointment.doctor}</Text>}
        </View>

        {/* Info Card */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Appointment Details</Text>

          {[
            { icon: 'calendar-outline',   label: 'Date',   value: appointment.date },
            { icon: 'time-outline',        label: 'Time',   value: appointment.time },
            { icon: 'medical-outline',     label: 'Type',   value: appointment.type },
            { icon: 'chatbubble-ellipses-outline', label: 'Reason', value: appointment.reason },
            { icon: 'person-outline',      label: 'Doctor', value: appointment.doctor },
          ].filter(r => r.value).map((row, i, arr) => (
            <View key={i} style={[styles.row, i < arr.length - 1 && styles.rowBorder]}>
              <View style={styles.rowIcon}>
                <Ionicons name={row.icon} size={16} color="#6366F1" />
              </View>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={styles.rowValue}>{row.value}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        {(appointment.status === 'CONFIRMED' || appointment.status === 'PENDING') && (
          <View style={styles.actionsCard}>
            <Text style={styles.sectionLabel}>Actions</Text>
            <View style={styles.actionRow}>
              {appointment.status === 'CONFIRMED' && (
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: '#EEF2FF' }]}
                  onPress={() => { Alert.alert('Started', 'Appointment set to In Progress'); navigation.goBack(); }}
                >
                  <Ionicons name="play-circle-outline" size={20} color="#6366F1" />
                  <Text style={[styles.actionText, { color: '#6366F1' }]}>Start</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#DCFCE7' }]}
                onPress={() => { Alert.alert('Done', 'Marked as completed'); navigation.goBack(); }}
              >
                <Ionicons name="checkmark-circle-outline" size={20} color="#10B981" />
                <Text style={[styles.actionText, { color: '#10B981' }]}>Complete</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#FEE2E2' }]}
                onPress={() =>
                  Alert.alert('Cancel Appointment', 'Are you sure?', [
                    { text: 'No' },
                    { text: 'Yes, Cancel', style: 'destructive', onPress: () => navigation.goBack() },
                  ])
                }
              >
                <Ionicons name="close-circle-outline" size={20} color="#EF4444" />
                <Text style={[styles.actionText, { color: '#EF4444' }]}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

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
  backBtnPlain: { padding: 16 },
  noData: { textAlign: 'center', marginTop: 60, color: '#94A3B8', fontSize: 16 },
  header: {
    backgroundColor: '#0F172A',
    paddingTop: 60, paddingBottom: 32, paddingHorizontal: 24, alignItems: 'center',
  },
  statusBanner: {
    paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginBottom: 12,
  },
  statusText: { fontSize: 13, fontWeight: '700' },
  headerPatient: { fontSize: 26, fontWeight: '800', color: '#fff', textAlign: 'center' },
  headerDoctor: { fontSize: 14, color: '#94A3B8', marginTop: 6 },
  card: {
    margin: 16, backgroundColor: '#fff', borderRadius: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, overflow: 'hidden',
  },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#94A3B8', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  rowIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rowLabel: { flex: 1, fontSize: 14, color: '#64748B' },
  rowValue: { fontSize: 14, fontWeight: '700', color: '#0F172A', maxWidth: '55%', textAlign: 'right' },
  actionsCard: {
    marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, paddingBottom: 16,
  },
  actionRow: { flexDirection: 'row', paddingHorizontal: 12, gap: 8 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12, borderRadius: 12 },
  actionText: { fontSize: 13, fontWeight: '700' },
});
