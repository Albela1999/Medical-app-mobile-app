import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, ROLES } from '../config/AppConfig';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};

const normalizeRole = (role) => {
  if (!role) return null;
  return role.startsWith('ROLE_') ? role.toUpperCase() : `ROLE_${role.toUpperCase()}`;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/api/auth/me');
      const profile = res.data?.data || res.data;
      const normalized = {
        id: profile.id,
        name: profile.name || profile.fullName,
        email: profile.email,
        mobile: profile.mobile,
        role: normalizeRole(profile.role),
        facilityName: profile.facilityName || profile.clinicName || profile.hospitalName,
        specialization: profile.specialization,
        registrationNumber: profile.registrationNumber,
      };
      await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(normalized));
      setUser(normalized);
      setIsAuthenticated(true);
    } catch (error) {
      console.log('Profile fetch failed:', error?.message);
      await logout();
    }
  };

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await AsyncStorage.getItem(STORAGE_KEYS.authToken);
        if (token) {
          await fetchProfile();
        }
      } catch (e) {
        console.log('Session restore error:', e);
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = async (token, userData) => {
    await AsyncStorage.setItem(STORAGE_KEYS.authToken, token);
    const normalized = {
      id: userData.id,
      name: userData.name || userData.fullName,
      email: userData.email,
      mobile: userData.mobile,
      role: normalizeRole(userData.role),
      facilityName: userData.facilityName || userData.clinicName || userData.hospitalName,
      specialization: userData.specialization,
      registrationNumber: userData.registrationNumber,
    };
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(normalized));
    setUser(normalized);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([STORAGE_KEYS.authToken, STORAGE_KEYS.user]);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout, fetchProfile, ROLES }}>
      {children}
    </AuthContext.Provider>
  );
};
