import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppConfig, { STORAGE_KEYS } from '../config/AppConfig';

const api = axios.create({
  baseURL: AppConfig.apiUrl,
  timeout: AppConfig.apiTimeout,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

/* ─── Request interceptor ─── */
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem(STORAGE_KEYS.authToken);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      console.log('REQUEST:', {
        url: config.url,
        method: config.method,
        data: config.data,
        params: config.params,
      });

      return config;
    } catch (error) {
      console.log('REQUEST ERROR:', error);
      return config;
    }
  },
  (error) => Promise.reject(error)
);

/* ─── Response interceptor ─── */
api.interceptors.response.use(
  (response) => {
    console.log('RESPONSE SUCCESS:', {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });
    return response;
  },
  async (error) => {
    console.log('RESPONSE ERROR:', {
      url: error?.config?.url,
      status: error?.response?.status,
      data: error?.response?.data,
    });

    if (error?.response?.status === 401) {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.authToken,
        STORAGE_KEYS.user,
      ]);
    }

    return Promise.reject(error);
  }
);

/* ───────────────────────────────────────────── */
/* 🔥 HELPER */
const unwrap = (res) => res?.data?.data || res?.data || [];

/* 🔥 TIME FORMAT FIX */
const formatTime = (time) => {
  if (!time) return null;

  if (!time.includes('AM') && !time.includes('PM')) return time;

  const [t, modifier] = time.split(' ');
  let [hours, minutes] = t.split(':');

  if (modifier === 'PM' && hours !== '12') {
    hours = String(parseInt(hours, 10) + 12);
  }

  if (modifier === 'AM' && hours === '12') {
    hours = '00';
  }

  return `${hours.padStart(2, '0')}:${minutes}`;
};

/* ───────────────────────────────────────────── */
/* ─── Auth APIs ─── */
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

/* ───────────────────────────────────────────── */
/* ─── Doctor APIs (🔥 FIXED) ─── */
export const doctorAPI = {
  // 🔥 MUST PASS facilityId
  getAll: (facilityId) =>
    api.get('/api/doctors/app', {
      params: { facilityId },
    }),

  getSlots: async (doctorId, date) => {
    if (!doctorId || !date) {
      console.log('❌ Missing doctorId or date');
      return [];
    }

    const res = await api.get(`/api/slots/${doctorId}`, {
      params: { date },
    });

    return unwrap(res);
  },

  getSlotCount: async (doctorId, date) => {
    try {
      const slots = await doctorAPI.getSlots(doctorId, date);
      return Array.isArray(slots) ? slots.length : 0;
    } catch (e) {
      console.log('SLOT COUNT ERROR:', e);
      return 0;
    }
  },
};

/* ───────────────────────────────────────────── */
/* ─── Appointment APIs (FINAL FIX) ─── */
export const appointmentAPI = {
  book: (data) =>
    api.post('/appointments/book', null, {
      params: {
        patientId: data.patientId,
        doctorId: data.doctorId,

        // 🔥 MUST NOT BE NULL
        facilityId: data.facilityId || undefined,

        appointmentDate: data.date,
        appointmentTime: formatTime(data.time),
        appointmentType: data.appointmentType?.toUpperCase(),
        reasonForVisit: data.reason,
      },
    }),

  getMyAppointments: (patientId, page = 0, size = 20) => {
    if (!patientId) {
      console.log('❌ patientId is missing');
      return Promise.resolve({ data: [] });
    }

    return api.get(`/appointments/patient/${patientId}`, {
      params: { page, size },
    });
  },

  cancel: (id, reason = 'Cancelled by patient') =>
    api.put(`/appointments/${id}/cancel`, null, {
      params: { cancellationReason: reason },
    }),

  reschedule: (id, data) =>
    api.put(`/appointments/${id}/reschedule`, null, {
      params: {
        newDate: data.date,
        newTime: formatTime(data.time),
      },
    }),
};

/* ───────────────────────────────────────────── */
/* ─── Patient APIs ─── */
export const patientAPI = {
  getProfile: () => api.get('/patients/me'),
  updateProfile: (data) => api.put('/patients/me', data),
};

/* ───────────────────────────────────────────── */
/* ─── Facility APIs ─── */
export const facilityAPI = {
  getAll: () => api.get('/facilities'),
};

export default api;