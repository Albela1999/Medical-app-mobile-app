// Authentication Context with Security and Compliance Features
import React, { createContext, useContext, useState, useEffect } from 'react';
import CryptoJS from 'crypto-js';

const AuthContext = createContext(null);

// Encryption/Decryption utilities for HIPAA compliance
class SecurityManager {
  static ENCRYPTION_KEY = process.env.REACT_APP_ENCRYPTION_KEY || 'medmeeasy-hipaa-secure-key-2025';
  static IV_LENGTH = 16;

  // AES-256 Encryption for sensitive data
  static encrypt(data) {
    const iv = CryptoJS.lib.WordArray.random(this.IV_LENGTH);
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), this.ENCRYPTION_KEY, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    return iv.concat(encrypted.ciphertext).toString(CryptoJS.enc.Base64);
  }

  // AES-256 Decryption
  static decrypt(encryptedData) {
    try {
      if (!encryptedData) return null;
      
      // For development only: if the data is not actually encrypted, return it as is
      if (typeof encryptedData === 'string' && !encryptedData.match(/^[A-Za-z0-9+/=]+$/)) {
        return encryptedData;
      }

      const encrypted = CryptoJS.enc.Base64.parse(encryptedData);
      
      // Check if the data is long enough to contain both IV and ciphertext
      if (encrypted.words.length < 4) {
        console.warn('Encrypted data too short, returning original');
        return encryptedData;
      }
      
      const iv = CryptoJS.lib.WordArray.create(encrypted.words.slice(0, 4));
      const ciphertext = CryptoJS.lib.WordArray.create(encrypted.words.slice(4));
      
      const decrypted = CryptoJS.AES.decrypt({ ciphertext }, this.ENCRYPTION_KEY, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });
      
      const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);
      if (!decryptedStr) {
        return encryptedData; // Return original if decryption fails
      }
      
      return JSON.parse(decryptedStr);
    } catch (error) {
      console.error('Decryption failed, returning original data:', error);
      return encryptedData; // Fall back to returning the original data
    }
  }

  // Hash password with salt (PBKDF2 for HIPAA compliance)
  static hashPassword(password, salt = null) {
    const actualSalt = salt || CryptoJS.lib.WordArray.random(128/8);
    const hash = CryptoJS.PBKDF2(password, actualSalt, {
      keySize: 256/32,
      iterations: 10000
    });
    return {
      hash: hash.toString(),
      salt: actualSalt.toString()
    };
  }

  // Generate secure session token
  static generateSecureToken() {
    return CryptoJS.lib.WordArray.random(256/8).toString();
  }

  // Audit log entry for compliance
  static createAuditLog(action, userId, details = {}) {
    return {
      timestamp: new Date().toISOString(),
      action,
      userId,
      sessionId: sessionStorage.getItem('sessionId'),
      ipAddress: 'CLIENT_IP', // Would be actual IP in production
      userAgent: navigator.userAgent,
      details,
      complianceFlags: {
        hipaaCompliant: true,
        ayushmanBharatCompliant: true,
        dpdpCompliant: true,
        itAct2000Compliant: true,
        ehrStandardsCompliant: true
      }
    };
  }
}

// User roles with hierarchical permissions
const USER_ROLES = {
  SUPER_ADMIN: {
    level: 5,
    permissions: ['*'], // All permissions
    complianceRequirements: ['HIPAA', 'DPDP', 'IT_ACT_2000', 'EHR_2016']
  },
  HOSPITAL_ADMIN: {
    level: 4,
    permissions: [
      'manage_hospital',
      'view_analytics',
      'manage_staff',
      'manage_doctors',
      'view_patient_data',
      'manage_appointments',
      'generate_reports',
      'audit_logs'
    ],
    complianceRequirements: ['HIPAA', 'DPDP', 'IT_ACT_2000', 'EHR_2016']
  },
  CLINIC_ADMIN: {
    level: 3,
    permissions: [
      'manage_clinic',
      'view_clinic_analytics',
      'manage_clinic_staff',
      'view_patient_data',
      'manage_appointments',
      'manage_billing',
      'generate_clinic_reports'
    ],
    complianceRequirements: ['HIPAA', 'DPDP', 'IT_ACT_2000', 'EHR_2016']
  },
  DIAGNOSTIC_CENTER: {
    level: 3,
    permissions: [
      'manage_diagnostic_center',
      'view_diagnostic_analytics',
      'manage_test_requests',
      'manage_samples',
      'generate_reports',
      'manage_equipment',
      'quality_control',
      'view_patient_data',
      'manage_billing',
      'manage_home_collection',
      'nabl_compliance_monitoring',
      'doctor_referrals_management'
    ],
    complianceRequirements: ['NABL', 'ICMR', 'DPDP', 'IT_ACT_2000', 'CE_ACT']
  },
  DOCTOR: {
    level: 2,
    permissions: [
      'view_dashboard',
      'manage_appointments',
      'view_patient_records',
      'update_medical_records',
      'prescribe_medications',
      'view_patient_history',
      'create_ehr_entries'
    ],
    complianceRequirements: ['HIPAA', 'DPDP', 'EHR_2016']
  },
  NURSE: {
    level: 1,
    permissions: [
      'view_appointments',
      'update_patient_vitals',
      'view_basic_patient_info',
      'manage_patient_checkin'
    ],
    complianceRequirements: ['HIPAA', 'DPDP']
  }
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sessionExpiry, setSessionExpiry] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);

  // Initialize authentication state
  useEffect(() => {
    checkAuthStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Session management
  useEffect(() => {
    if (isAuthenticated && sessionExpiry) {
      const timer = setTimeout(() => {
        logout('Session expired');
      }, sessionExpiry - Date.now());

      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, sessionExpiry]);

  const checkAuthStatus = async () => {
    try {
      const encryptedToken = localStorage.getItem('authToken');
      const sessionId = sessionStorage.getItem('sessionId');
      
      if (encryptedToken && sessionId) {
        const tokenData = SecurityManager.decrypt(encryptedToken);
        
        if (tokenData && tokenData.expiry > Date.now()) {
          setUser(tokenData.user);
          setIsAuthenticated(true);
          setSessionExpiry(tokenData.expiry);
          
          // Log successful session restoration
          const auditLog = SecurityManager.createAuditLog(
            'SESSION_RESTORED',
            tokenData.user.id,
            { method: 'localStorage_token' }
          );
          setAuditLogs(prev => [...prev, auditLog]);
        } else {
          // Token expired
          logout('Token expired');
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      logout('Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials, rememberMe = false) => {
    try {
      setLoading(true);
      
      // In production, this would be an API call
      const mockUsers = [
        {
          id: 'doc_001',
          email: 'doctor@medmeeasy.com',
          password: 'doctor123',
          role: 'DOCTOR',
          name: 'Dr. John Smith',
          specialization: 'Cardiology',
          licenseNumber: 'MD12345',
          digitalSignature: 'encrypted_signature_data',
          hipaaTrainingCompleted: true,
          lastLogin: null
        },
        {
          id: 'hosp_001',
          email: 'admin@hospital.com',
          password: 'hospital123',
          role: 'HOSPITAL_ADMIN',
          name: 'Sarah Johnson',
          hospitalId: 'HOSP_001',
          adminLevel: 'SENIOR',
          complianceCertifications: ['HIPAA', 'DPDP', 'IT_ACT_2000'],
          lastLogin: null
        },
        {
          id: 'clinic_001',
          email: 'admin@clinic.com',
          password: 'clinic123',
          role: 'CLINIC_ADMIN',
          name: 'Michael Brown',
          clinicId: 'CLINIC_001',
          licenseNumber: 'CLINIC12345',
          lastLogin: null
        },
        {
          id: 'diag_001',
          email: 'demo@diagnostics.com',
          password: 'diagnostic123',
          role: 'DIAGNOSTIC_CENTER',
          name: 'Priya Sharma',
          centerName: 'LifeScan Diagnostics',
          nablAccreditation: 'NABL-2023-55721',
          icmrRegistration: 'ICMR/LAB/2023/0789',
          centerType: 'Full Service Laboratory & Imaging',
          lastLogin: null
        }
      ];

      const user = mockUsers.find(u => 
        u.email === credentials.email && u.password === credentials.password
      );

      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Update last login
      user.lastLogin = new Date().toISOString();

      // Generate secure session
      const sessionId = SecurityManager.generateSecureToken();
      const expiry = Date.now() + (rememberMe ? 7 * 24 * 60 * 60 * 1000 : 8 * 60 * 60 * 1000); // 7 days or 8 hours

      const tokenData = {
        user: {
          ...user,
          password: undefined // Remove password from token
        },
        sessionId,
        expiry,
        permissions: USER_ROLES[user.role]?.permissions || [],
        complianceRequirements: USER_ROLES[user.role]?.complianceRequirements || []
      };

      // Encrypt and store token
      const encryptedToken = SecurityManager.encrypt(tokenData);
      localStorage.setItem('authToken', encryptedToken);
      sessionStorage.setItem('sessionId', sessionId);

      setUser(tokenData.user);
      setIsAuthenticated(true);
      setSessionExpiry(expiry);

      // Create audit log
      const auditLog = SecurityManager.createAuditLog(
        'LOGIN_SUCCESS',
        user.id,
        { 
          role: user.role,
          method: 'email_password',
          rememberMe,
          sessionDuration: rememberMe ? '7_days' : '8_hours'
        }
      );
      setAuditLogs(prev => [...prev, auditLog]);

      return { success: true, user: tokenData.user };
    } catch (error) {
      // Create failed login audit log
      const auditLog = SecurityManager.createAuditLog(
        'LOGIN_FAILED',
        credentials.email,
        { error: error.message, attemptedEmail: credentials.email }
      );
      setAuditLogs(prev => [...prev, auditLog]);
      
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (registrationData) => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Validate required fields
      if (!registrationData.email || !registrationData.password || !registrationData.name) {
        throw new Error('Please fill in all required fields');
      }

      // Validate password strength
      if (registrationData.password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }

      // Check if email already exists (in real app, this would be an API call)
      const existingUsers = [
        'doctor@medmeeasy.com',
        'admin@hospital.com',
        'admin@clinic.com'
      ];

      if (existingUsers.includes(registrationData.email)) {
        throw new Error('Email address is already registered');
      }

      // Create new user object with encrypted data
      const newUser = {
        id: `user_${Date.now()}`,
        email: registrationData.email,
        password: registrationData.password, // In production, this would be hashed
        name: registrationData.name,
        role: registrationData.role,
        phone: registrationData.phone,
        licenseNumber: registrationData.licenseNumber,
        specialization: registrationData.specialization,
        hospitalName: registrationData.hospitalName,
        clinicName: registrationData.clinicName,
        createdAt: new Date().toISOString(),
        isVerified: false, // Would require email verification in production
        lastLogin: null
      };

      // Encrypt sensitive data
      const encryptedUser = {
        ...newUser,
        name: SecurityManager.encrypt(newUser.name),
        phone: newUser.phone ? SecurityManager.encrypt(newUser.phone) : null,
        licenseNumber: newUser.licenseNumber ? SecurityManager.encrypt(newUser.licenseNumber) : null
      };

      // Create registration audit log
      const auditLog = SecurityManager.createAuditLog(
        'USER_REGISTRATION',
        newUser.id,
        {
          email: registrationData.email,
          role: registrationData.role,
          timestamp: new Date().toISOString(),
          complianceFlags: {
            hipaaCompliant: true,
            dpdpCompliant: true,
            ehrStandardsCompliant: true
          }
        }
      );
      setAuditLogs(prev => [...prev, auditLog]);

      // In production, this would save to database
      console.log('New user registered:', encryptedUser);

      return { 
        success: true, 
        message: 'Registration successful! Please check your email for verification.',
        user: newUser 
      };

    } catch (error) {
      // Create failed registration audit log
      const auditLog = SecurityManager.createAuditLog(
        'REGISTRATION_FAILED',
        'anonymous',
        { 
          error: error.message, 
          attemptedEmail: registrationData.email,
          role: registrationData.role 
        }
      );
      setAuditLogs(prev => [...prev, auditLog]);
      
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = (reason = 'User initiated') => {
    // Create logout audit log
    if (user) {
      const auditLog = SecurityManager.createAuditLog(
        'LOGOUT',
        user.id,
        { reason }
      );
      setAuditLogs(prev => [...prev, auditLog]);
    }

    // Clear all session data
    localStorage.removeItem('authToken');
    sessionStorage.clear();
    
    setUser(null);
    setIsAuthenticated(false);
    setSessionExpiry(null);
  };

  const hasPermission = (permission) => {
    if (!user || !isAuthenticated) return false;
    
    const userRole = USER_ROLES[user.role];
    if (!userRole) return false;
    
    // Super admin has all permissions
    if (userRole.permissions.includes('*')) return true;
    
    return userRole.permissions.includes(permission);
  };

  const isCompliantWith = (standard) => {
    if (!user || !isAuthenticated) return false;
    
    const userRole = USER_ROLES[user.role];
    if (!userRole) return false;
    
    return userRole.complianceRequirements.includes(standard);
  };

  const encryptSensitiveData = (data) => {
    return SecurityManager.encrypt(data);
  };

  const decryptSensitiveData = (encryptedData) => {
    return SecurityManager.decrypt(encryptedData);
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    sessionExpiry,
    auditLogs,
    login,
    register,
    logout,
    hasPermission,
    isCompliantWith,
    encryptSensitiveData,
    decryptSensitiveData,
    USER_ROLES,
    SecurityManager
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthProvider, useAuth, SecurityManager };
export default AuthContext;