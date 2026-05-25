import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../config/AppConfig';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  /* ---------------- FETCH PROFILE ---------------- */
  const fetchProfile = async () => {
    try {
      const res = await api.get('/patients/me');
      const profile = res.data?.data || res.data;

      console.log("PROFILE RESPONSE:", profile);

      const normalized = {
        patientId: profile?.patientId || profile?.id,
        id: profile?.patientId || profile?.id,
        name: profile?.name || profile?.fullName,
        email: profile?.email,
        mobile: profile?.mobile || profile?.phone,
        role: 'PATIENT',
      };

      console.log("✅ PROFILE USER:", normalized);

      if (!normalized.patientId) throw new Error("Profile ID missing");

      await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(normalized));

      setUser(normalized);
      setIsAuthenticated(true);

    } catch (error) {
      console.log('Profile fetch failed:', error?.message);
      await logout();
    }
  };

  /* ---------------- RESTORE SESSION ---------------- */
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await AsyncStorage.getItem(STORAGE_KEYS.authToken);

        if (token) {
          await fetchProfile();
        }
      } catch (e) {
        console.log('Session restore failed:', e);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  /* ---------------- LOGIN ---------------- */
  const login = async (token, userData) => {
    try {
      console.log("LOGIN USER DATA:", userData);

      if (token) {
        await AsyncStorage.setItem(STORAGE_KEYS.authToken, token);
      }

      // 🔥 FINAL FIX (STRICT + SIMPLE)
      const normalized = {
        patientId: userData?.patientId,
        id: userData?.patientId,
        email: userData?.email,
        role: 'PATIENT',
      };

      console.log("✅ LOGIN NORMALIZED:", normalized);

      if (!normalized.patientId) {
        console.log("❌ PATIENT ID MISSING:", userData);
        throw new Error("Patient ID missing");
      }

      await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(normalized));

      setUser(normalized);
      setIsAuthenticated(true);

    } catch (err) {
      console.log('LOGIN ERROR:', err.message);
    }
  };

  /* ---------------- LOGOUT ---------------- */
  const logout = async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.authToken,
        STORAGE_KEYS.user,
      ]);
    } catch (err) {
      console.log('LOGOUT ERROR:', err);
    }

    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        logout,
        fetchProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};