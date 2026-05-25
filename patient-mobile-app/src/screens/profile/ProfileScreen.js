import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const MENU_ITEMS = [
  { icon: 'calendar-outline', label: 'My Appointments', screen: 'Appointments', color: '#0EA5E9' },
  { icon: 'medical-outline', label: 'Find Doctors', screen: 'Doctors', color: '#10B981' },
  { icon: 'document-text-outline', label: 'Medical Records', screen: null, color: '#8B5CF6' },
  { icon: 'shield-checkmark-outline', label: 'ABHA Health ID', screen: null, color: '#F59E0B' },
  { icon: 'notifications-outline', label: 'Notifications', screen: null, color: '#EC4899' },
  { icon: 'help-circle-outline', label: 'Help & Support', screen: null, color: '#64748B' },
];

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          setLoggingOut(true);
          await logout();
          setLoggingOut(false);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: theme.colors.primary }]}>
          <View style={styles.avatarWrap}>
            <Ionicons name="person-circle" size={72} color="rgba(255,255,255,0.9)" />
          </View>
          <Text style={styles.userName}>{user?.name || 'Patient'}</Text>
          <Text style={styles.userEmail}>{user?.email || ''}</Text>
          {user?.mobile && (
            <View style={styles.mobileRow}>
              <Ionicons name="call-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.mobileText}>{user.mobile}</Text>
            </View>
          )}
          {user?.abhaId && (
            <View style={styles.abhaBadge}>
              <Ionicons name="shield-checkmark" size={14} color="#10B981" />
              <Text style={{ color: '#10B981', fontSize: 12, fontWeight: '700', marginLeft: 4 }}>
                ABHA: {user.abhaId}
              </Text>
            </View>
          )}
        </View>

        {/* Dark Mode Toggle */}
        <View style={[styles.toggleRow, { backgroundColor: theme.colors.card }]}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: '#1E293B20' }]}>
              <Ionicons name={theme.darkMode ? 'sunny-outline' : 'moon-outline'} size={22} color={theme.colors.primary} />
            </View>
            <Text style={[styles.menuLabel, { color: theme.colors.text }]}>
              {theme.darkMode ? 'Light Mode' : 'Dark Mode'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.toggle, theme.darkMode && styles.toggleOn]}
            onPress={toggleTheme}
          >
            <View style={[styles.toggleKnob, theme.darkMode && styles.toggleKnobOn]} />
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={[styles.menuCard, { backgroundColor: theme.colors.card }]}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuItem, index < MENU_ITEMS.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.colors.border }]}
              onPress={() => {
                if (item.screen) navigation.navigate(item.screen);
                else Alert.alert('Coming Soon', `${item.label} feature will be available soon.`);
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={22} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, { color: theme.colors.text }]}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={theme.colors.subText} style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={({ paddingHorizontal: 16, marginTop: 12 }, { alignItems: 'center', paddingVertical: 16 })}>
          <Text style={{ color: theme.colors.subText, fontSize: 12 }}>MedMeeasy Patient App v1.0.0</Text>
          <Text style={{ color: theme.colors.subText, fontSize: 11, marginTop: 4 }}>ABDM • DPDP Act Compliant</Text>
        </View>

        {/* Logout */}
        <View style={{ paddingHorizontal: 16, paddingBottom: 30 }}>
          <TouchableOpacity
            style={[styles.logoutBtn, loggingOut && { opacity: 0.6 }]}
            onPress={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? (
              <ActivityIndicator color="#DC2626" />
            ) : (
              <>
                <Ionicons name="log-out-outline" size={20} color="#DC2626" />
                <Text style={styles.logoutText}>Logout</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: {
    alignItems: 'center', paddingTop: 30, paddingBottom: 30,
    paddingHorizontal: 20,
  },
  avatarWrap: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 8,
  },
  userName: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 4 },
  userEmail: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 },
  mobileRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  mobileText: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  abhaBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: 20, marginTop: 8,
  },
  toggleRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    margin: 16, padding: 16, borderRadius: 16,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4,
  },
  toggle: {
    width: 48, height: 26, borderRadius: 13,
    backgroundColor: '#CBD5E1', justifyContent: 'center', padding: 2,
  },
  toggleOn: { backgroundColor: '#0EA5E9' },
  toggleKnob: {
    width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff',
  },
  toggleKnobOn: { marginLeft: 'auto' },
  menuCard: {
    marginHorizontal: 16, borderRadius: 16, overflow: 'hidden',
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14, gap: 12,
  },
  menuIcon: {
    width: 42, height: 42, borderRadius: 21,
    justifyContent: 'center', alignItems: 'center',
  },
  menuLabel: { fontSize: 15, fontWeight: '600' },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: '#DC2626', borderRadius: 14,
    paddingVertical: 14, gap: 10,
  },
  logoutText: { color: '#DC2626', fontSize: 16, fontWeight: '700' },
});
