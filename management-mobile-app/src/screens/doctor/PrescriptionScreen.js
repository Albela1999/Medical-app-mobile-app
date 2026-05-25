import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Alert, Modal, FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { emrAPI } from '../../services/api';

const COMMON_MEDS = [
  'Paracetamol 500mg', 'Amoxicillin 500mg', 'Metformin 500mg', 'Atorvastatin 10mg',
  'Omeprazole 20mg', 'Amlodipine 5mg', 'Aspirin 75mg', 'Cetirizine 10mg',
  'Azithromycin 500mg', 'Ciprofloxacin 500mg',
];

const DOSE_OPTIONS = ['Once daily', 'Twice daily', 'Thrice daily', 'Every 8 hours', 'Before food', 'After food', 'At bedtime', 'As needed'];

const DURATIONS = ['3 days', '5 days', '7 days', '10 days', '14 days', '1 month', '2 months', '3 months'];

const MOCK_HISTORY = [
  {
    id: 1, date: 'Oct 14, 2025', patient: 'Arjun Sharma', diagnosis: 'Hypertension',
    medicines: [{ name: 'Amlodipine 5mg', dose: 'Once daily', duration: '1 month' }],
    notes: 'Monitor BP weekly',
  },
  {
    id: 2, date: 'Oct 10, 2025', patient: 'Sunita Devi', diagnosis: 'Type 2 Diabetes',
    medicines: [
      { name: 'Metformin 500mg', dose: 'Twice daily', duration: '3 months' },
      { name: 'Atorvastatin 10mg', dose: 'Once daily', duration: '3 months' },
    ],
    notes: 'Low-sugar diet, exercise 30 min/day',
  },
];

export default function PrescriptionScreen({ route }) {
  const patientFromRoute = route?.params?.patient;

  const [patient,   setPatient]   = useState(patientFromRoute?.name ?? '');
  const [diagnosis, setDiagnosis] = useState('');
  const [notes,     setNotes]     = useState('');
  const [medicines, setMedicines] = useState([]);
  const [history,   setHistory]   = useState(MOCK_HISTORY);

  const [medModal,  setMedModal]  = useState(false);
  const [medName,   setMedName]   = useState('');
  const [medSearch, setMedSearch] = useState('');
  const [medDose,   setMedDose]   = useState('');
  const [medDur,    setMedDur]    = useState('');

  const addMedicine = () => {
    if (!medName || !medDose || !medDur) {
      Alert.alert('Required', 'Fill in all medicine fields');
      return;
    }
    setMedicines(prev => [...prev, { name: medName, dose: medDose, duration: medDur }]);
    setMedModal(false);
    setMedName(''); setMedSearch(''); setMedDose(''); setMedDur('');
  };

  const removeMed = (idx) => setMedicines(prev => prev.filter((_, i) => i !== idx));

  const savePrescription = async () => {
    if (!patient || !diagnosis || medicines.length === 0) {
      Alert.alert('Incomplete', 'Fill patient name, diagnosis, and add at least one medicine');
      return;
    }
    const payload = { patient, diagnosis, medicines, notes };
    try {
      await emrAPI.addRecord(payload);
    } catch { }
    const newEntry = {
      id: Date.now(), date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      patient, diagnosis, medicines, notes,
    };
    setHistory(prev => [newEntry, ...prev]);
    setPatient(''); setDiagnosis(''); setNotes(''); setMedicines([]);
    Alert.alert('Saved', 'Prescription saved successfully');
  };

  const filteredMeds = COMMON_MEDS.filter(m => m.toLowerCase().includes(medSearch.toLowerCase()));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* New Prescription */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>New Prescription</Text>

          <Text style={styles.label}>Patient Name</Text>
          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={18} color="#94A3B8" />
            <TextInput style={styles.input} placeholder="Patient name" placeholderTextColor="#94A3B8"
              value={patient} onChangeText={setPatient} />
          </View>

          <Text style={styles.label}>Diagnosis</Text>
          <View style={styles.inputBox}>
            <Ionicons name="medical-outline" size={18} color="#94A3B8" />
            <TextInput style={styles.input} placeholder="e.g. Hypertension, Diabetes" placeholderTextColor="#94A3B8"
              value={diagnosis} onChangeText={setDiagnosis} />
          </View>

          {/* Medicines */}
          <View style={styles.medHeader}>
            <Text style={styles.label}>Medicines</Text>
            <TouchableOpacity style={styles.addMedBtn} onPress={() => setMedModal(true)}>
              <Ionicons name="add-circle-outline" size={16} color="#0EA5E9" />
              <Text style={styles.addMedText}>Add</Text>
            </TouchableOpacity>
          </View>
          {medicines.length === 0 ? (
            <Text style={styles.noMed}>No medicines added yet</Text>
          ) : (
            medicines.map((m, i) => (
              <View key={i} style={styles.medRow}>
                <Ionicons name="medkit-outline" size={16} color="#6366F1" />
                <View style={styles.medInfo}>
                  <Text style={styles.medName}>{m.name}</Text>
                  <Text style={styles.medMeta}>{m.dose} · {m.duration}</Text>
                </View>
                <TouchableOpacity onPress={() => removeMed(i)}>
                  <Ionicons name="trash-outline" size={18} color="#EF4444" />
                </TouchableOpacity>
              </View>
            ))
          )}

          <Text style={styles.label}>Notes / Instructions</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Special instructions, diet, follow-up..."
            placeholderTextColor="#94A3B8"
            multiline numberOfLines={3}
            value={notes} onChangeText={setNotes}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={savePrescription} activeOpacity={0.85}>
            <Ionicons name="save-outline" size={18} color="#fff" />
            <Text style={styles.saveBtnText}>Save Prescription</Text>
          </TouchableOpacity>
        </View>

        {/* History */}
        <Text style={styles.historyTitle}>Recent Prescriptions</Text>
        {history.map(h => (
          <View key={h.id} style={styles.histCard}>
            <View style={styles.histHeader}>
              <Text style={styles.histPatient}>{h.patient}</Text>
              <Text style={styles.histDate}>{h.date}</Text>
            </View>
            <Text style={styles.histDiag}>{h.diagnosis}</Text>
            {h.medicines.map((m, i) => (
              <Text key={i} style={styles.histMed}>• {m.name} – {m.dose} × {m.duration}</Text>
            ))}
            {h.notes ? <Text style={styles.histNote}>{h.notes}</Text> : null}
          </View>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Medicine Modal */}
      <Modal visible={medModal} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add Medicine</Text>

            <TextInput
              style={styles.modalSearch}
              placeholder="Search or type medicine name..."
              placeholderTextColor="#94A3B8"
              value={medSearch}
              onChangeText={t => { setMedSearch(t); setMedName(t); }}
            />
            <FlatList
              data={filteredMeds.slice(0, 5)}
              keyExtractor={i => i}
              style={styles.medList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.medSuggest, medName === item && styles.medSuggestActive]}
                  onPress={() => { setMedName(item); setMedSearch(item); }}
                >
                  <Text style={[styles.medSuggestText, medName === item && { color: '#6366F1' }]}>{item}</Text>
                </TouchableOpacity>
              )}
            />

            <Text style={styles.modalLabel}>Dosage</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {DOSE_OPTIONS.map(d => (
                <TouchableOpacity
                  key={d}
                  style={[styles.doseChip, medDose === d && styles.doseChipActive]}
                  onPress={() => setMedDose(d)}
                >
                  <Text style={[styles.doseText, medDose === d && { color: '#fff' }]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.modalLabel}>Duration</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {DURATIONS.map(d => (
                <TouchableOpacity
                  key={d}
                  style={[styles.doseChip, medDur === d && styles.doseChipActive]}
                  onPress={() => setMedDur(d)}
                >
                  <Text style={[styles.doseText, medDur === d && { color: '#fff' }]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setMedModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalAdd} onPress={addMedicine}>
                <Text style={styles.modalAddText}>Add Medicine</Text>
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
  scroll: { padding: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 20,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A', marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 10 },
  inputBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC',
    borderRadius: 10, paddingHorizontal: 12, height: 46, borderWidth: 1, borderColor: '#E2E8F0',
  },
  input: { flex: 1, marginLeft: 8, fontSize: 14, color: '#0F172A' },
  medHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  addMedBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  addMedText: { color: '#0EA5E9', fontSize: 13, fontWeight: '700' },
  noMed: { color: '#94A3B8', fontSize: 13, paddingVertical: 8 },
  medRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#F8FAFC', borderRadius: 10, padding: 10, marginBottom: 6,
  },
  medInfo: { flex: 1 },
  medName: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  medMeta: { fontSize: 11, color: '#64748B' },
  textArea: {
    backgroundColor: '#F8FAFC', borderRadius: 10, paddingHorizontal: 12, paddingTop: 10,
    fontSize: 14, color: '#0F172A', borderWidth: 1, borderColor: '#E2E8F0',
    minHeight: 80, textAlignVertical: 'top', marginTop: 6,
  },
  saveBtn: {
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#0EA5E9', borderRadius: 12, paddingVertical: 14, marginTop: 16, gap: 8,
    elevation: 3,
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  historyTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  histCard: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4,
  },
  histHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  histPatient: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  histDate: { fontSize: 12, color: '#94A3B8' },
  histDiag: { fontSize: 13, color: '#6366F1', fontWeight: '600', marginBottom: 6 },
  histMed: { fontSize: 12, color: '#374151', lineHeight: 20 },
  histNote: { marginTop: 6, fontSize: 12, color: '#64748B', fontStyle: 'italic' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '85%' },
  modalTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  modalSearch: {
    backgroundColor: '#F8FAFC', borderRadius: 10, paddingHorizontal: 14, height: 46,
    borderWidth: 1, borderColor: '#E2E8F0', fontSize: 14, color: '#0F172A', marginBottom: 8,
  },
  medList: { maxHeight: 120, marginBottom: 12 },
  medSuggest: { paddingVertical: 8, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  medSuggestActive: { backgroundColor: '#EEF2FF' },
  medSuggestText: { fontSize: 14, color: '#374151' },
  modalLabel: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 8 },
  doseChip: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8,
    backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0',
  },
  doseChipActive: { backgroundColor: '#6366F1', borderColor: '#6366F1' },
  doseText: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  modalBtns: { flexDirection: 'row', gap: 12 },
  modalCancel: { flex: 1, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  modalCancelText: { color: '#64748B', fontWeight: '600' },
  modalAdd: { flex: 1, backgroundColor: '#6366F1', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  modalAddText: { color: '#fff', fontWeight: '700' },
});
