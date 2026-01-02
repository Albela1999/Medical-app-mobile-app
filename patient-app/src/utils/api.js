import axios from 'axios';

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8081/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors globally
apiClient.interceptors.response.use(
  (response) => {
    // Extract data from ApiResponse wrapper if present
    if (response.data && response.data.success !== undefined) {
      return response.data.data ? { ...response, data: response.data.data } : response;
    }
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      if (status === 401) {
        // Unauthorized - clear auth and redirect to login
        localStorage.removeItem('authToken');
        window.location.href = '/login';
      } else if (status === 404) {
        console.error('Resource not found:', data.message || error.message);
      } else if (status === 409) {
        console.error('Conflict:', data.message || error.message);
      }
      
      // Return formatted error
      return Promise.reject({
        message: data.message || error.message,
        status,
        errors: data.errors || []
      });
    } else if (error.request) {
      // Request made but no response
      return Promise.reject({
        message: 'Unable to connect to server. Please check your connection.',
        status: 0
      });
    } else {
      // Something else happened
      return Promise.reject({
        message: error.message,
        status: 0
      });
    }
  }
);

// ============================================
// PATIENT APIs
// ============================================

export const patientAPI = {
  // Register new patient
  register: async (patientData) => {
    const response = await apiClient.post('/patients/register', patientData);
    return response.data;
  },

  // Get patient by ID
  getById: async (patientId) => {
    const response = await apiClient.get(`/patients/${patientId}`);
    return response.data;
  },

  // Get patient by email
  getByEmail: async (email) => {
    const response = await apiClient.get(`/patients/email/${email}`);
    return response.data;
  },

  // Get patient by phone
  getByPhone: async (phoneNumber) => {
    const response = await apiClient.get(`/patients/phone/${phoneNumber}`);
    return response.data;
  },

  // Get patient by ABHA ID
  getByAbhaId: async (abhaId) => {
    const response = await apiClient.get(`/patients/abha/${abhaId}`);
    return response.data;
  },

  // Update patient profile
  update: async (patientId, patientData) => {
    const response = await apiClient.put(`/patients/${patientId}`, patientData);
    return response.data;
  },

  // Get all patients with pagination
  getAll: async (page = 0, size = 20) => {
    const response = await apiClient.get('/patients', {
      params: { page, size }
    });
    return response.data;
  },

  // Search patients by name
  searchByName: async (firstName, lastName) => {
    const response = await apiClient.get('/patients/search/name', {
      params: { firstName, lastName }
    });
    return response.data;
  },

  // Verify email
  verifyEmail: async (patientId) => {
    const response = await apiClient.put(`/patients/${patientId}/verify-email`);
    return response.data;
  },

  // Verify phone
  verifyPhone: async (patientId) => {
    const response = await apiClient.put(`/patients/${patientId}/verify-phone`);
    return response.data;
  },

  // Check if email exists
  checkEmail: async (email) => {
    const response = await apiClient.get(`/patients/check-email/${email}`);
    return response.data;
  },

  // Check if phone exists
  checkPhone: async (phoneNumber) => {
    const response = await apiClient.get(`/patients/check-phone/${phoneNumber}`);
    return response.data;
  }
};

// ============================================
// DOCTOR APIs
// ============================================

export const doctorAPI = {
  // Get all active doctors with pagination
  getAll: async (page = 0, size = 20) => {
    const response = await apiClient.get('/doctors', {
      params: { page, size }
    });
    return response.data;
  },

  // Get doctor by ID
  getById: async (doctorId) => {
    const response = await apiClient.get(`/doctors/${doctorId}`);
    return response.data;
  },

  // Search doctors by specialization
  searchBySpecialization: async (specialization) => {
    const response = await apiClient.get(`/doctors/search/specialization/${specialization}`);
    return response.data;
  },

  // Search doctors by name
  searchByName: async (firstName, lastName) => {
    const response = await apiClient.get('/doctors/search/name', {
      params: { firstName, lastName }
    });
    return response.data;
  },

  // Get doctors accepting new patients
  getAcceptingPatients: async () => {
    const response = await apiClient.get('/doctors/accepting-patients');
    return response.data;
  },

  // Get doctors by minimum rating
  getByRating: async (minRating) => {
    const response = await apiClient.get(`/doctors/search/rating/${minRating}`);
    return response.data;
  },

  // Get doctors by experience range
  getByExperience: async (minYears, maxYears) => {
    const response = await apiClient.get('/doctors/search/experience', {
      params: { minYears, maxYears }
    });
    return response.data;
  },

  // Get doctors available on specific day
  getAvailableOnDay: async (dayOfWeek) => {
    const response = await apiClient.get(`/doctors/available/${dayOfWeek}`);
    return response.data;
  },

  // Advanced search
  advancedSearch: async (searchParams) => {
    const response = await apiClient.get('/doctors/search/advanced', {
      params: searchParams
    });
    return response.data;
  },

  // Get active doctor count
  getActiveCount: async () => {
    const response = await apiClient.get('/doctors/count/active');
    return response.data;
  }
};

// ============================================
// APPOINTMENT APIs
// ============================================

export const appointmentAPI = {
  // Book new appointment
  book: async (appointmentData) => {
    const response = await apiClient.post('/appointments/book', appointmentData);
    return response.data;
  },

  // Get appointment by ID
  getById: async (appointmentId) => {
    const response = await apiClient.get(`/appointments/${appointmentId}`);
    return response.data;
  },

  // Get patient appointments with pagination
  getPatientAppointments: async (patientId, page = 0, size = 20) => {
    const response = await apiClient.get(`/appointments/patient/${patientId}`, {
      params: { page, size }
    });
    return response.data;
  },

  // Get doctor appointments with pagination
  getDoctorAppointments: async (doctorId, page = 0, size = 20) => {
    const response = await apiClient.get(`/appointments/doctor/${doctorId}`, {
      params: { page, size }
    });
    return response.data;
  },

  // Get appointments by status
  getByStatus: async (status) => {
    const response = await apiClient.get(`/appointments/status/${status}`);
    return response.data;
  },

  // Get today's appointments for doctor
  getTodayAppointments: async (doctorId) => {
    const response = await apiClient.get(`/appointments/doctor/${doctorId}/today`);
    return response.data;
  },

  // Get upcoming appointments for patient
  getUpcomingAppointments: async (patientId) => {
    const response = await apiClient.get(`/appointments/patient/${patientId}/upcoming`);
    return response.data;
  },

  // Get appointments in date range
  getByDateRange: async (startDate, endDate) => {
    const response = await apiClient.get('/appointments/date-range', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Reschedule appointment
  reschedule: async (appointmentId, newDate, newTime) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/reschedule`, null, {
      params: { newDate, newTime }
    });
    return response.data;
  },

  // Cancel appointment
  cancel: async (appointmentId, reason) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/cancel`, null, {
      params: { reason }
    });
    return response.data;
  },

  // Confirm appointment
  confirm: async (appointmentId) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/confirm`);
    return response.data;
  },

  // Check-in patient
  checkIn: async (appointmentId) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/check-in`);
    return response.data;
  },

  // Complete appointment
  complete: async (appointmentId, notes, prescription) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/complete`, null, {
      params: { notes, prescription }
    });
    return response.data;
  },

  // Add review
  addReview: async (appointmentId, rating, review) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/review`, null, {
      params: { rating, review }
    });
    return response.data;
  },

  // Get appointment statistics
  getStatistics: async () => {
    const response = await apiClient.get('/appointments/statistics');
    return response.data;
  },

  // Get pending reminders
  getPendingReminders: async () => {
    const response = await apiClient.get('/appointments/reminders/pending');
    return response.data;
  }
};

// ============================================
// BILLING APIs
// ============================================

export const billingAPI = {
  // Create billing record
  create: async (billingData) => {
    const response = await apiClient.post('/billing', billingData);
    return response.data;
  },

  // Get billing record by ID
  getById: async (billingId) => {
    const response = await apiClient.get(`/billing/${billingId}`);
    return response.data;
  },

  // Get billing record by invoice number
  getByInvoiceNumber: async (invoiceNumber) => {
    const response = await apiClient.get(`/billing/invoice/${invoiceNumber}`);
    return response.data;
  },

  // Get patient billing records
  getPatientBillings: async (patientId, page = 0, size = 20) => {
    const response = await apiClient.get(`/billing/patient/${patientId}`, {
      params: { page, size }
    });
    return response.data;
  },

  // Get billing records for appointment
  getAppointmentBillings: async (appointmentId) => {
    const response = await apiClient.get(`/billing/appointment/${appointmentId}`);
    return response.data;
  },

  // Get unpaid bills for patient
  getUnpaidBills: async (patientId) => {
    const response = await apiClient.get(`/billing/patient/${patientId}/unpaid`);
    return response.data;
  },

  // Get overdue bills
  getOverdueBills: async () => {
    const response = await apiClient.get('/billing/overdue');
    return response.data;
  },

  // Record payment
  recordPayment: async (billingId, amount, paymentMethod, transactionId) => {
    const response = await apiClient.put(`/billing/${billingId}/payment`, null, {
      params: { amount, paymentMethod, transactionId }
    });
    return response.data;
  },

  // Get total outstanding for patient
  getTotalOutstanding: async (patientId) => {
    const response = await apiClient.get(`/billing/patient/${patientId}/outstanding`);
    return response.data;
  },

  // Get billing records by date range
  getByDateRange: async (startDate, endDate) => {
    const response = await apiClient.get('/billing/date-range', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Get billing records by payment status
  getByStatus: async (status) => {
    const response = await apiClient.get(`/billing/status/${status}`);
    return response.data;
  }
};

// ============================================
// LEGACY FUNCTIONS (for backward compatibility)
// ============================================

export const getDoctors = async () => {
  try {
    const doctors = await doctorAPI.getAll();
    return doctors.content || doctors; // Handle paginated response
  } catch (error) {
    console.error('Error fetching doctors:', error);
    return [];
  }
};

export const getAppointments = async () => {
  try {
    // Get current user's patient ID from localStorage
    const patientId = localStorage.getItem('patientId');
    if (!patientId) return [];
    
    const appointments = await appointmentAPI.getPatientAppointments(patientId);
    return appointments.content || appointments; // Handle paginated response
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return [];
  }
};

// ============================================
// EMAIL VERIFICATION APIs
// ============================================

export const emailVerificationAPI = {
  // Verify email with token
  verify: async (token) => {
    const response = await apiClient.get(`/email-verification/verify?token=${token}`);
    return response.data;
  },

  // Resend verification email
  resendVerificationEmail: async (email) => {
    const response = await apiClient.post(`/email-verification/resend?email=${email}`);
    return response.data;
  }
};

export const getPatients = async () => {
  try {
    const patients = await patientAPI.getAll();
    return patients.content || patients; // Handle paginated response
  } catch (error) {
    console.error('Error fetching patients:', error);
    return [];
  }
};

export const createAppointment = async (appointmentData) => {
  try {
    return await appointmentAPI.book(appointmentData);
  } catch (error) {
    console.error('Error creating appointment:', error);
    throw error;
  }
};

export const updateAppointment = async (appointmentId, status) => {
  try {
    if (status === 'confirmed') {
      return await appointmentAPI.confirm(appointmentId);
    } else if (status === 'cancelled') {
      return await appointmentAPI.cancel(appointmentId, 'Patient cancelled');
    } else if (status === 'completed') {
      return await appointmentAPI.complete(appointmentId, '', '');
    }
    return { id: appointmentId, status };
  } catch (error) {
    console.error('Error updating appointment:', error);
    throw error;
  }
};

// Export API client for custom requests
export default apiClient;