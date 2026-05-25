import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppConfig, { STORAGE_KEYS } from '../config/AppConfig';

const api = axios.create({
  baseURL: AppConfig.apiUrl,
  timeout: AppConfig.apiTimeout,
  headers: { Accept: 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(STORAGE_KEYS.authToken);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error?.response?.status === 401) {
      await AsyncStorage.multiRemove([STORAGE_KEYS.authToken, STORAGE_KEYS.user]);
    }
    return Promise.reject(error);
  },
);

/* ─── Auth ─── */
export const authAPI = {
  login: (data) => api.post('/api/auth/login', data),
  doctorLogin: (data) => api.post('/api/doctor/auth/login', data),
};

/* ─── Clinic/Appointments ─── */
export const appointmentAPI = {
  getAll: (params) => api.get('/api/appointments', { params }),
  getToday: () => api.get('/api/appointments/today'),
  updateStatus: (id, status) => api.put(`/api/appointments/${id}/status`, { status }),
  getById: (id) => api.get(`/api/appointments/${id}`),
};

/* ─── Patients ─── */
export const patientAPI = {
  getAll: (params) => api.get('/api/patients', { params }),
  getById: (id) => api.get(`/api/patients/${id}`),
  create: (data) => api.post('/api/patients', data),
  update: (id, data) => api.put(`/api/patients/${id}`, data),
};

/* ─── Doctors ─── */
export const doctorAPI = {
  getAll: (params) => api.get('/api/doctors', { params }),
  getById: (id) => api.get(`/api/doctors/${id}`),
  updateAvailability: (id, data) => api.put(`/api/doctors/${id}/availability`, data),
};

/* ─── Lab ─── */
export const labAPI = {
  getTests: (params) => api.get('/api/lab/tests', { params }),
  updateTest: (id, data) => api.put(`/api/lab/tests/${id}`, data),
};

/* ─── Pharmacy ─── */
export const pharmacyAPI = {
  getInventory: (params) => api.get('/api/pharmacy/inventory', { params }),
  dispenseMedicine: (data) => api.post('/api/pharmacy/dispense', data),
};

/* ─── Billing ─── */
export const billingAPI = {
  getInvoices: (params) => api.get('/api/billing', { params }),
  createInvoice: (data) => api.post('/api/billing', data),
  getStats: () => api.get('/api/billing/stats'),
};

/* ─── Dashboard ─── */
export const dashboardAPI = {
  getClinicStats: () => api.get('/api/clinic/dashboard'),
  getDoctorStats: () => api.get('/api/doctor/dashboard'),
  getHospitalStats: () => api.get('/api/hospital/dashboard'),
  getDiagnosticStats: () => api.get('/api/diagnostic/dashboard'),
};

/* ─── EMR ─── */
export const emrAPI = {
  getRecords: (patientId) => api.get(`/api/patients/${patientId}/emr`),
  addRecord: (patientId, data) => api.post(`/api/patients/${patientId}/emr`, data),
};

export default api;
