import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, RefreshControl, Alert, Modal, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { pharmacyAPI } from '../../services/api';

const MOCK_INVENTORY = [
  { id: 1,  name: 'Paracetamol 500mg',    category: 'Analgesic',    stock: 250, unit: 'tablets', price: 2.00,  expiry: '2026-03', status: 'IN_STOCK' },
  { id: 2,  name: 'Amoxicillin 250mg',    category: 'Antibiotic',   stock: 80,  unit: 'capsules',price: 12.50, expiry: '2025-12', status: 'IN_STOCK' },
  { id: 3,  name: 'Metformin 500mg',      category: 'Diabetes',     stock: 15,  unit: 'tablets', price: 5.00,  expiry: '2025-11', status: 'LOW_STOCK' },
  { id: 4,  name: 'Atorvastatin 10mg',    category: 'Cardiac',      stock: 0,   unit: 'tablets', price: 8.00,  expiry: '2026-06', status: 'OUT_OF_STOCK' },
  { id: 5,  name: 'Omeprazole 20mg',      category: 'Gastric',      stock: 120, unit: 'capsules',price: 6.00,  expiry: '2026-01', status: 'IN_STOCK' },
  { id: 6,  name: 'Amlodipine 5mg',       category: 'Cardiac',      stock: 8,   unit: 'tablets', price: 4.00,  expiry: '2025-10', status: 'LOW_STOCK' },
  { id: 7,  name: 'Cetirizine 10mg',      category: 'Antiallergic', stock: 60,  unit: 'tablets', price: 3.50,  expiry: '2026-03', status: 'IN_STOCK' },
  { id: 8,  name: 'Dextrose 5% 500ml',    category: 'IV Fluids',    stock: 30,  unit: 'bottles', price: 45.00, expiry: '2025-09', status: 'IN_STOCK' },
];

const STATUS_META = {
  IN_STOCK:     { label: 'In Stock',     color: '#10B981', bg: '#DCFCE7' },
  LOW_STOCK:    { label: 'Low Stock',    color: '#F59E0B', bg: '#FEF9C3' },
  OUT_OF_STOCK: { label: 'Out of Stock', color: '#EF4444', bg: '#FEE2E2' },
};

export default function PharmacyScreen() {
  const [inventory, setInventory] = useState(MOCK_INVENTORY);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [dispenseModal, setDispenseModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [qty, setQty] = useState('1');

  const fetchInventory = async () => {
    try {
      const res = await pharmacyAPI.getInventory();
      if (res.data?.length) setInventory(res.data);
    } catch { /* use mock */ }
  };

  useFocusEffect(useCallback(() => { fetchInventory(); }, []));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchInventory();
    setRefreshing(false);
  };

  const handleDispense = async () => {
    const q = parseInt(qty);
    if (!q || q <= 0) { Alert.alert('Error', 'Enter a valid quantity'); return; }
    if (q > selectedItem.stock) { Alert.alert('Error', `Only ${selectedItem.stock} units available`); return; }

    try {
      await pharmacyAPI.dispenseMedicine(selectedItem.id, { quantity: q });
    } catch { }

    setInventory(prev =>
      prev.map(m => {
        if (m.id !== selectedItem.id) return m;
        const newStock = m.stock - q;
        return { ...m, stock: newStock, status: newStock === 0 ? 'OUT_OF_STOCK' : newStock <= 10 ? 'LOW_STOCK' : 'IN_STOCK' };
      })
    );
    setDispenseModal(false);
    setQty('1');
    Alert.alert('Success', `${q} units of ${selectedItem.name} dispensed.`);
  };

  const filtered = inventory.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.category.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: inventory.length,
    low: inventory.filter(m => m.status === 'LOW_STOCK').length,
    out: inventory.filter(m => m.status === 'OUT_OF_STOCK').length,
  };

  const renderItem = ({ item }) => {
    const meta = STATUS_META[item.status];
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.medIcon}>
            <Ionicons name="medkit-outline" size={20} color="#6366F1" />
          </View>
          <View style={styles.medInfo}>
            <Text style={styles.medName}>{item.name}</Text>
            <Text style={styles.medCategory}>{item.category}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[styles.badgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.stockRow}>
            <Ionicons name="cube-outline" size={14} color="#64748B" />
            <Text style={styles.stockText}>{item.stock} {item.unit}</Text>
          </View>
          <View style={styles.stockRow}>
            <Ionicons name="pricetag-outline" size={14} color="#64748B" />
            <Text style={styles.stockText}>₹{item.price.toFixed(2)}</Text>
          </View>
          <View style={styles.stockRow}>
            <Ionicons name="calendar-outline" size={14} color="#64748B" />
            <Text style={styles.stockText}>Exp: {item.expiry}</Text>
          </View>
          {item.status !== 'OUT_OF_STOCK' && (
            <TouchableOpacity
              style={styles.dispenseBtn}
              onPress={() => { setSelectedItem(item); setQty('1'); setDispenseModal(true); }}
            >
              <Text style={styles.dispenseBtnText}>Dispense</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.stat, { backgroundColor: '#DCFCE7' }]}>
          <Text style={[styles.statVal, { color: '#10B981' }]}>{stats.total}</Text>
          <Text style={styles.statLbl}>Total Medicines</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#FEF9C3' }]}>
          <Text style={[styles.statVal, { color: '#F59E0B' }]}>{stats.low}</Text>
          <Text style={styles.statLbl}>Low Stock</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#FEE2E2' }]}>
          <Text style={[styles.statVal, { color: '#EF4444' }]}>{stats.out}</Text>
          <Text style={styles.statLbl}>Out of Stock</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search medicines..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6366F1']} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="medkit-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No medicines found</Text>
          </View>
        }
      />

      {/* Dispense Modal */}
      <Modal visible={dispenseModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Dispense Medicine</Text>
            <Text style={styles.modalSub}>{selectedItem?.name}</Text>
            <Text style={styles.modalMeta}>Available: {selectedItem?.stock} {selectedItem?.unit}</Text>
            <TextInput
              style={styles.qtyInput}
              placeholder="Enter quantity"
              keyboardType="number-pad"
              value={qty}
              onChangeText={setQty}
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setDispenseModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirm} onPress={handleDispense}>
                <Text style={styles.modalConfirmText}>Dispense</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  statsRow: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  stat: { flex: 1, borderRadius: 12, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 20, fontWeight: '800' },
  statLbl: { fontSize: 10, color: '#374151', marginTop: 2, textAlign: 'center' },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 10,
    backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, height: 48,
    borderWidth: 1, borderColor: '#E2E8F0', elevation: 1,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 8,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  medIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  medInfo: { flex: 1 },
  medName: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  medCategory: { fontSize: 12, color: '#64748B', marginTop: 2 },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  cardFooter: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  stockRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  stockText: { fontSize: 12, color: '#64748B' },
  dispenseBtn: { marginLeft: 'auto', backgroundColor: '#6366F1', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  dispenseBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#94A3B8', fontSize: 15, marginTop: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  modalSub: { fontSize: 15, color: '#374151', marginTop: 6 },
  modalMeta: { fontSize: 13, color: '#64748B', marginTop: 4, marginBottom: 16 },
  qtyInput: {
    borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12,
    paddingHorizontal: 14, height: 48, fontSize: 16, color: '#0F172A',
  },
  modalBtns: { flexDirection: 'row', gap: 12, marginTop: 16 },
  modalCancel: { flex: 1, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  modalCancelText: { color: '#64748B', fontWeight: '600' },
  modalConfirm: { flex: 1, backgroundColor: '#6366F1', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  modalConfirmText: { color: '#fff', fontWeight: '700' },
});
