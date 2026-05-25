import React, { useContext } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';

const CLINIC_MODULES = [
  { label: 'Dashboard',    icon: 'grid-outline',          screen: 'Dashboard',    color: '#6366F1', bg: '#EEF2FF' },
  { label: 'Appointments', icon: 'calendar-outline',      screen: 'Appointments', color: '#0EA5E9', bg: '#E0F2FE' },
  { label: 'Patients',     icon: 'people-outline',        screen: 'Patients',     color: '#10B981', bg: '#DCFCE7' },
  { label: 'Pharmacy',     icon: 'medkit-outline',        screen: 'Pharmacy',     color: '#F59E0B', bg: '#FEF9C3' },
  { label: 'Billing',      icon: 'receipt-outline',       screen: 'Billing',      color: '#EC4899', bg: '#FCE7F3' },
  { label: 'Lab',          icon: 'flask-outline',         screen: 'Lab',          color: '#8B5CF6', bg: '#EDE9FE' },
];

const DOCTOR_MODULES = [
  { label: 'Dashboard',    icon: 'grid-outline',          screen: 'Dashboard',    color: '#0EA5E9', bg: '#E0F2FE' },
  { label: 'Appointments', icon: 'calendar-outline',      screen: 'Appointments', color: '#6366F1', bg: '#EEF2FF' },
  { label: 'My Patients',  icon: 'people-outline',        screen: 'Patients',     color: '#10B981', bg: '#DCFCE7' },
  { label: 'Prescriptions',icon: 'document-text-outline', screen: 'Prescriptions',color: '#F59E0B', bg: '#FEF9C3' },
];

const ROLE_MODULES = {
  ROLE_CLINIC_ADMIN:   CLINIC_MODULES,
  ROLE_HOSPITAL_ADMIN: CLINIC_MODULES,
  ROLE_DIAGNOSTIC:     CLINIC_MODULES,
  ROLE_DOCTOR:         DOCTOR_MODULES,
};

export default function MoreScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);

  const role = user?.role ?? 'ROLE_CLINIC_ADMIN';
  const modules = ROLE_MODULES[role] ?? CLINIC_MODULES;

  const handleLogout = () =>
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);

  const roleLabel = {
    ROLE_CLINIC_ADMIN:   'Clinic Admin',
    ROLE_DOCTOR:         'Doctor',
    ROLE_HOSPITAL_ADMIN: 'Hospital Admin',
    ROLE_DIAGNOSTIC:     'Diagnostic Center',
  }[role] ?? role;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>{user?.name?.[0] ?? 'U'}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name ?? 'User'}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>{roleLabel}</Text>
            </View>
          </View>
          <Ionicons name="person-circle-outline" size={28} color="#6366F1" />
        </View>

        {/* Quick Module Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Modules</Text>
          <View style={styles.modulesGrid}>
            {modules.map(m => (
              <TouchableOpacity
                key={m.label}
                style={styles.moduleBtn}
                onPress={() => navigation.navigate(m.screen)}
                activeOpacity={0.8}
              >
                <View style={[styles.moduleIcon, { backgroundColor: m.bg }]}>
                  <Ionicons name={m.icon} size={22} color={m.color} />
                </View>
                <Text style={styles.moduleLabel}>{m.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingRow} onPress={toggleTheme}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#FEF9C3' }]}>
                  <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={20} color="#F59E0B" />
                </View>
                <Text style={styles.settingLabel}>{isDark ? 'Light Mode' : 'Dark Mode'}</Text>
              </View>
              <View style={[styles.toggle, isDark && styles.toggleOn]}>
                <View style={[styles.toggleThumb, isDark && styles.toggleThumbOn]} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} onPress={() => Alert.alert('Notifications', 'No new notifications')}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#EEF2FF' }]}>
                  <Ionicons name="notifications-outline" size={20} color="#6366F1" />
                </View>
                <Text style={styles.settingLabel}>Notifications</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} onPress={() => Alert.alert('Help', 'Contact: support@medmeeasy.com')}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#DCFCE7' }]}>
                  <Ionicons name="help-circle-outline" size={20} color="#10B981" />
                </View>
                <Text style={styles.settingLabel}>Help & Support</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#F1F5F9' }]}>
                  <Ionicons name="information-circle-outline" size={20} color="#64748B" />
                </View>
                <Text style={styles.settingLabel}>App Version</Text>
              </View>
              <Text style={styles.versionText}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileCard: {
    flexDirection: 'row', alignItems: 'center',
    margin: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  profileAvatar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: '#EEF2FF',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  profileAvatarText: { fontSize: 20, fontWeight: '800', color: '#6366F1' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  profileEmail: { fontSize: 12, color: '#64748B', marginTop: 2 },
  roleBadge: { marginTop: 5, alignSelf: 'flex-start', backgroundColor: '#EEF2FF', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  roleBadgeText: { fontSize: 11, fontWeight: '700', color: '#6366F1' },
  section: { paddingHorizontal: 16, marginTop: 4, marginBottom: 8 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#64748B', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  modulesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  moduleBtn: { width: '30%', alignItems: 'center', paddingVertical: 12 },
  moduleIcon: { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  moduleLabel: { fontSize: 12, color: '#374151', fontWeight: '600', textAlign: 'center' },
  settingsCard: {
    backgroundColor: '#fff', borderRadius: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, overflow: 'hidden',
  },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingIcon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  settingLabel: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginHorizontal: 16 },
  toggle: { width: 44, height: 24, borderRadius: 12, backgroundColor: '#E2E8F0', justifyContent: 'center', paddingHorizontal: 2 },
  toggleOn: { backgroundColor: '#6366F1' },
  toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
  toggleThumbOn: { alignSelf: 'flex-end' },
  versionText: { fontSize: 13, color: '#94A3B8', fontWeight: '600' },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginHorizontal: 16, marginTop: 12, backgroundColor: '#FEE2E2',
    borderRadius: 16, paddingVertical: 16, gap: 10,
    borderWidth: 1, borderColor: '#FECACA',
  },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '700' },
});
