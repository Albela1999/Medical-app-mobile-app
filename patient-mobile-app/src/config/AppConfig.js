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
  authToken: 'patient_auth_token',
  user: 'patient_user_data',
};

const AppConfig = {
  environment: CURRENT_ENV,
  isDevelopment: __DEV__,
  apiUrl: API_URLS[CURRENT_ENV],
  apiTimeout: 30000,
};

export default AppConfig;
