import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/home/HomeScreen';
import DoctorListScreen from '../screens/doctors/DoctorListScreen';
import MyAppointmentsScreen from '../screens/appointments/MyAppointmentsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

const TAB_CONFIG = [
  { name: 'Home', component: HomeScreen, icon: 'home-outline', activeIcon: 'home' },
  { name: 'Doctors', component: DoctorListScreen, icon: 'medical-outline', activeIcon: 'medical' },
  { name: 'Appointments', component: MyAppointmentsScreen, icon: 'calendar-outline', activeIcon: 'calendar' },
  { name: 'Profile', component: ProfileScreen, icon: 'person-outline', activeIcon: 'person' },
];

export default function PatientTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => {
          const tab = TAB_CONFIG.find((t) => t.name === route.name);
          const iconName = focused ? tab.activeIcon : tab.icon;
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0EA5E9',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
          borderTopWidth: 1,
          borderTopColor: '#E0F2FE',
          backgroundColor: '#FFFFFF',
          elevation: 8,
          shadowColor: '#0EA5E9',
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      })}
    >
      {TAB_CONFIG.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name} component={tab.component} />
      ))}
    </Tab.Navigator>
  );
}
