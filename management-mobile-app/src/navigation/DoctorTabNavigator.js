import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import DoctorDashboardScreen from '../screens/doctor/DoctorDashboardScreen';
import DoctorAppointmentsScreen from '../screens/doctor/DoctorAppointmentsScreen';
import MyPatientsScreen from '../screens/doctor/MyPatientsScreen';
import PrescriptionScreen from '../screens/doctor/PrescriptionScreen';
import MoreScreen from '../screens/shared/MoreScreen';

const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Dashboard', component: DoctorDashboardScreen, icon: 'home-outline', activeIcon: 'home' },
  { name: 'Appointments', component: DoctorAppointmentsScreen, icon: 'calendar-outline', activeIcon: 'calendar' },
  { name: 'Patients', component: MyPatientsScreen, icon: 'people-outline', activeIcon: 'people' },
  { name: 'Prescriptions', component: PrescriptionScreen, icon: 'document-text-outline', activeIcon: 'document-text' },
  { name: 'More', component: MoreScreen, icon: 'grid-outline', activeIcon: 'grid' },
];

export default function DoctorTabNavigator() {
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
