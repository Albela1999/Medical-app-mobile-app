import { Platform } from 'react-native';

const ENV = {
  DEV: 'development',
  PROD: 'production',
};

const CURRENT_ENV = __DEV__ ? ENV.DEV : ENV.PROD;

const API_URLS = {
  [ENV.DEV]:
    Platform.OS === 'android'
      ? 'http://10.0.2.2:8080'
      : 'http://localhost:8080',
  [ENV.PROD]: 'https://api.medmeeasy.com',
};

export const STORAGE_KEYS = {
  authToken: 'mgmt_auth_token',
  user: 'mgmt_user_data',
};

export const ROLES = {
  DOCTOR: 'ROLE_DOCTOR',
  CLINIC_ADMIN: 'ROLE_CLINIC_ADMIN',
  HOSPITAL_ADMIN: 'ROLE_HOSPITAL_ADMIN',
  DIAGNOSTIC: 'ROLE_DIAGNOSTIC',
};

const AppConfig = {
  environment: CURRENT_ENV,
  isDevelopment: __DEV__,
  apiUrl: API_URLS[CURRENT_ENV],
  apiTimeout: 30000,
};

export default AppConfig;
