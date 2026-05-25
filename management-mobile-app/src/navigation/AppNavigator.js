import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../config/AppConfig';

import LandingScreen from '../screens/auth/LandingScreen';
import RoleSelectionScreen from '../screens/auth/RoleSelectionScreen';
import LoginScreen from '../screens/auth/LoginScreen';

import ClinicTabNavigator from './ClinicTabNavigator';
import DoctorTabNavigator from './DoctorTabNavigator';
import HospitalTabNavigator from './HospitalTabNavigator';
import DiagnosticTabNavigator from './DiagnosticTabNavigator';

import PatientDetailsScreen from '../screens/shared/PatientDetailsScreen';
import AppointmentDetailsScreen from '../screens/shared/AppointmentDetailsScreen';
import BillingScreen from '../screens/clinic/BillingScreen';
import LabScreen from '../screens/clinic/LabScreen';
import PrescriptionScreen from '../screens/doctor/PrescriptionScreen';

const Stack = createStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Landing" component={LandingScreen} />
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}

function getMainNavigator(role) {
  switch (role) {
    case ROLES.DOCTOR:
      return DoctorTabNavigator;
    case ROLES.HOSPITAL_ADMIN:
      return HospitalTabNavigator;
    case ROLES.DIAGNOSTIC:
      return DiagnosticTabNavigator;
    case ROLES.CLINIC_ADMIN:
    default:
      return ClinicTabNavigator;
  }
}

function AppStack({ role }) {
  const MainNavigator = getMainNavigator(role);
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainNavigator} />
      <Stack.Screen name="PatientDetails" component={PatientDetailsScreen} />
      <Stack.Screen name="AppointmentDetails" component={AppointmentDetailsScreen} />
      <Stack.Screen name="Billing" component={BillingScreen} options={{ headerShown: true, title: 'Billing', headerTintColor: '#6366F1' }} />
      <Stack.Screen name="Lab" component={LabScreen} options={{ headerShown: true, title: 'Lab Tests', headerTintColor: '#6366F1' }} />
      <Stack.Screen name="Prescriptions" component={PrescriptionScreen} options={{ headerShown: true, title: 'Prescriptions', headerTintColor: '#0EA5E9' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { loading, isAuthenticated, user } = useAuth();

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  if (!isAuthenticated) return <AuthStack />;

  return <AppStack role={user?.role} />;
}

const styles = StyleSheet.create({
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' },
});
