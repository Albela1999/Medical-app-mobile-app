import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ClinicDashboardScreen from '../screens/clinic/ClinicDashboardScreen';
import AppointmentsScreen from '../screens/clinic/AppointmentsScreen';
import PatientsScreen from '../screens/clinic/PatientsScreen';
import BillingScreen from '../screens/clinic/BillingScreen';
import MoreScreen from '../screens/shared/MoreScreen';

const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Dashboard', component: ClinicDashboardScreen, icon: 'speedometer-outline', activeIcon: 'speedometer' },
  { name: 'Appointments', component: AppointmentsScreen, icon: 'calendar-outline', activeIcon: 'calendar' },
  { name: 'Patients', component: PatientsScreen, icon: 'people-outline', activeIcon: 'people' },
  { name: 'Billing', component: BillingScreen, icon: 'receipt-outline', activeIcon: 'receipt' },
  { name: 'More', component: MoreScreen, icon: 'grid-outline', activeIcon: 'grid' },
];

export default function HospitalTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => {
          const tab = TABS.find((t) => t.name === route.name);
          return <Ionicons name={focused ? tab.activeIcon : tab.icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366F1',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          height: 62, paddingBottom: 8, paddingTop: 6,
          borderTopWidth: 1, borderTopColor: '#E2E8F0',
          backgroundColor: '#FFFFFF', elevation: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      })}
    >
      {TABS.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name} component={tab.component} />
      ))}
    </Tab.Navigator>
  );
}
