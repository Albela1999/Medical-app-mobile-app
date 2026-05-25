import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  RefreshControl, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { billingAPI } from '../../services/api';

const MOCK_INVOICES = [
  { id: 'INV-001', patient: 'Arjun Sharma',   date: 'Today, 09:15 AM',   amount: 850,    paid: 850,    status: 'PAID',    items: ['Consultation', 'ECG'] },
  { id: 'INV-002', patient: 'Sunita Devi',    date: 'Today, 10:00 AM',   amount: 1200,   paid: 0,      status: 'PENDING', items: ['Consultation', 'Blood Test', 'Medicines'] },
  { id: 'INV-003', patient: 'Ramesh Gupta',   date: 'Yesterday, 11:30 AM',amount: 2500,  paid: 1000,   status: 'PARTIAL', items: ['X-Ray', 'Consultation', 'Medicines'] },
  { id: 'INV-004', patient: 'Kavita Reddy',   date: 'Yesterday, 03:00 PM',amount: 600,   paid: 600,    status: 'PAID',    items: ['Consultation'] },
  { id: 'INV-005', patient: 'Mohammed Ali',   date: '2 days ago, 09:00 AM',amount: 3400, paid: 3400,   status: 'PAID',    items: ['Admission', 'Medicines', 'Lab Tests'] },
  { id: 'INV-006', patient: 'Priya Singh',    date: '2 days ago, 04:00 PM',amount: 900,  paid: 0,      status: 'PENDING', items: ['Consultation', 'USG'] },
];

const STATUS_META = {
  PAID:    { label: 'Paid',    color: '#10B981', bg: '#DCFCE7' },
  PENDING: { label: 'Pending', color: '#EF4444', bg: '#FEE2E2' },
  PARTIAL: { label: 'Partial', color: '#F59E0B', bg: '#FEF9C3' },
};

const FILTERS = ['All', 'Paid', 'Pending', 'Partial'];

export default function BillingScreen({ navigation }) {
  const [invoices, setInvoices] = useState(MOCK_INVOICES);
  const [filter, setFilter] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const fetchInvoices = async () => {
    try {
      const res = await billingAPI.getInvoices();
      if (res.data?.length) setInvoices(res.data);
    } catch { /* use mock */ }
  };

  useFocusEffect(useCallback(() => { fetchInvoices(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchInvoices();
    setRefreshing(false);
  };

  const totalRevenue = invoices.reduce((sum, i) => sum + i.paid, 0);
  const pendingAmount = invoices.reduce((sum, i) => sum + (i.amount - i.paid), 0);

  const filtered = filter === 'All' ? invoices : invoices.filter(i => i.status === filter.toUpperCase());

  const renderItem = ({ item }) => {
    const meta = STATUS_META[item.status];
    const due = item.amount - item.paid;
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.invoiceId}>{item.id}</Text>
            <Text style={styles.patientName}>{item.patient}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[styles.badgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>
        </View>

        <Text style={styles.date}>{item.date}</Text>

        <View style={styles.items}>
          {item.items.slice(0, 3).map((it, idx) => (
            <View key={idx} style={styles.itemTag}>
              <Text style={styles.itemTagText}>{it}</Text>
            </View>
          ))}
        </View>

        <View style={styles.amountRow}>
          <View>
            <Text style={styles.amountLabel}>Total Amount</Text>
            <Text style={styles.amount}>₹{item.amount.toLocaleString()}</Text>
          </View>
          <View>
            <Text style={styles.amountLabel}>Paid</Text>
            <Text style={[styles.amount, { color: '#10B981' }]}>₹{item.paid.toLocaleString()}</Text>
          </View>
          {due > 0 && (
            <View>
              <Text style={styles.amountLabel}>Due</Text>
              <Text style={[styles.amount, { color: '#EF4444' }]}>₹{due.toLocaleString()}</Text>
            </View>
          )}
          {item.status === 'PENDING' && (
            <TouchableOpacity
              style={styles.collectBtn}
              onPress={() => {
                setInvoices(prev =>
                  prev.map(inv => inv.id === item.id ? { ...inv, paid: inv.amount, status: 'PAID' } : inv)
                );
                Alert.alert('Payment Recorded', `₹${item.amount} collected from ${item.patient}`);
              }}
            >
              <Text style={styles.collectBtnText}>Collect</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Revenue Cards */}
      <View style={styles.statsRow}>
        <View style={[styles.stat, { backgroundColor: '#DCFCE7' }]}>
          <Ionicons name="cash-outline" size={20} color="#10B981" />
          <Text style={[styles.statVal, { color: '#10B981' }]}>₹{(totalRevenue / 1000).toFixed(1)}k</Text>
          <Text style={styles.statLbl}>Collected</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#FEE2E2' }]}>
          <Ionicons name="time-outline" size={20} color="#EF4444" />
          <Text style={[styles.statVal, { color: '#EF4444' }]}>₹{(pendingAmount / 1000).toFixed(1)}k</Text>
          <Text style={styles.statLbl}>Pending</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#EEF2FF' }]}>
          <Ionicons name="receipt-outline" size={20} color="#6366F1" />
          <Text style={[styles.statVal, { color: '#6366F1' }]}>{invoices.length}</Text>
          <Text style={styles.statLbl}>Invoices</Text>
        </View>
      </View>

      {/* Filters */}
      <FlatList
        horizontal
        data={FILTERS}
        keyExtractor={i => i}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.chip, filter === item && styles.chipActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.chipText, filter === item && styles.chipTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6366F1']} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No invoices found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  statsRow: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  stat: { flex: 1, borderRadius: 12, padding: 10, alignItems: 'center', gap: 2 },
  statVal: { fontSize: 17, fontWeight: '800' },
  statLbl: { fontSize: 10, color: '#374151', textAlign: 'center' },
  filters: { paddingHorizontal: 16, paddingBottom: 10, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E8F0' },
  chipActive: { backgroundColor: '#6366F1', borderColor: '#6366F1' },
  chipText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  invoiceId: { fontSize: 13, fontWeight: '700', color: '#6366F1' },
  patientName: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginTop: 2 },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  date: { fontSize: 12, color: '#94A3B8', marginTop: 6 },
  items: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: 10 },
  itemTag: { backgroundColor: '#F1F5F9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  itemTagText: { fontSize: 11, color: '#64748B' },
  amountRow: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 16,
    marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  amountLabel: { fontSize: 11, color: '#94A3B8' },
  amount: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  collectBtn: { marginLeft: 'auto', backgroundColor: '#6366F1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  collectBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
});
