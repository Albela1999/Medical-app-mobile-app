import axios from 'axios';

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json, text/xml, application/xml'
  },
});

export const invoiceAPI = {
  download: async (id) => {
    return apiClient.get(`/clinic/billing/download/${id}`, {
      responseType: "blob",
    });
  },
};


// Request interceptor - add auth token and facility id if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const facilityId = localStorage.getItem('facility_id');
    if (facilityId) {
      config.headers['X-Facility-Id'] = facilityId;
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

  // FIX: If backend returns XML, return raw response without unwrapping
  const contentType = response.headers['content-type'];
  if (contentType && contentType.includes("xml")) {
    return response;
  }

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
        localStorage.removeItem('userRole');
        window.location.href = '/login';
      } else if (status === 403) {
        console.error('Access forbidden:', data.message || error.message);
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
// DOCTOR APIs
// ============================================

export const doctorAPI = {
  // Register new doctor
  register: async (doctorData) => {
    const response = await apiClient.post('/doctors/register', doctorData);
    return response.data;
  },

  // Get doctor by ID
  getById: async (doctorId) => {
    const response = await apiClient.get(`/doctors/${doctorId}`);
    return response.data;
  },

  // Get doctor by email
  getByEmail: async (email) => {
    const response = await apiClient.get(`/doctors/email/${email}`);
    return response.data;
  },

  // Update doctor profile
  update: async (doctorId, doctorData) => {
    const response = await apiClient.put(`/doctors/${doctorId}`, doctorData);
    return response.data;
  },

  // Get all active doctors with pagination
  getAll: async (page = 0, size = 20) => {
    const response = await apiClient.get('/doctors', {
      params: { page, size }
    });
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

  // Update doctor rating
  updateRating: async (doctorId, rating, totalReviews) => {
    const response = await apiClient.put(`/doctors/${doctorId}/rating`, null, {
      params: { rating, totalReviews }
    });
    return response.data;
  },

  // Deactivate doctor
  deactivate: async (doctorId) => {
    const response = await apiClient.put(`/doctors/${doctorId}/deactivate`);
    return response.data;
  },

  // Reactivate doctor
  reactivate: async (doctorId) => {
    const response = await apiClient.put(`/doctors/${doctorId}/reactivate`);
    return response.data;
  },

  // Toggle accepting new patients
  toggleAcceptingPatients: async (doctorId) => {
    const response = await apiClient.put(`/doctors/${doctorId}/toggle-accepting-patients`);
    return response.data;
  },

  // Get active doctor count
  getActiveCount: async () => {
    const response = await apiClient.get('/doctors/count/active');
    return response.data;
  },

  // Get doctor count by specialization
  getCountBySpecialization: async (specialization) => {
    const response = await apiClient.get(`/doctors/count/specialization/${specialization}`);
    return response.data;
  }
};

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

  // Get patients by city
  getByCity: async (city) => {
    const response = await apiClient.get(`/patients/city/${city}`);
    return response.data;
  },

  // Get patients by blood group
  getByBloodGroup: async (bloodGroup) => {
    const response = await apiClient.get(`/patients/blood-group/${bloodGroup}`);
    return response.data;
  },

  // Deactivate patient
  deactivate: async (patientId) => {
    const response = await apiClient.put(`/patients/${patientId}/deactivate`);
    return response.data;
  },

  // Reactivate patient
  reactivate: async (patientId) => {
    const response = await apiClient.put(`/patients/${patientId}/reactivate`);
    return response.data;
  },

  // Get active patient count
  getActiveCount: async () => {
    const response = await apiClient.get('/patients/count/active');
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

  // Get appointment count by status for doctor
  getCountByStatus: async (doctorId, status) => {
    const response = await apiClient.get(`/appointments/doctor/${doctorId}/count/${status}`);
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

  // Get all overdue bills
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

  // Apply late fee
  applyLateFee: async (billingId, lateFeeAmount) => {
    const response = await apiClient.put(`/billing/${billingId}/late-fee`, null, {
      params: { lateFeeAmount }
    });
    return response.data;
  },

  // Process insurance claim
  processInsuranceClaim: async (billingId, insuranceAmount, claimNumber) => {
    const response = await apiClient.put(`/billing/${billingId}/insurance-claim`, null, {
      params: { insuranceAmount, claimNumber }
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
  },

  // Cancel billing record
  cancel: async (billingId) => {
    const response = await apiClient.delete(`/billing/${billingId}`);
    return response.data;
  }
};

// ============================================
// STATISTICS & DASHBOARD APIs
// ============================================

export const dashboardAPI = {
  // Get overall statistics
  getOverallStats: async () => {
    try {
      const [doctorCount, patientCount, appointmentStats] = await Promise.all([
        doctorAPI.getActiveCount(),
        patientAPI.getActiveCount(),
        appointmentAPI.getStatistics()
      ]);

      return {
        totalDoctors: doctorCount,
        totalPatients: patientCount,
        appointmentStats
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {
        totalDoctors: 0,
        totalPatients: 0,
        appointmentStats: {}
      };
    }
  },

  // Get doctor-specific dashboard data
  getDoctorDashboard: async (doctorId) => {
    try {
      const [todayAppointments, scheduledCount, completedCount] = await Promise.all([
        appointmentAPI.getTodayAppointments(doctorId),
        appointmentAPI.getCountByStatus(doctorId, 'SCHEDULED'),
        appointmentAPI.getCountByStatus(doctorId, 'COMPLETED')
      ]);

      return {
        todayAppointments,
        scheduledCount,
        completedCount
      };
    } catch (error) {
      console.error('Error fetching doctor dashboard:', error);
      return {
        todayAppointments: [],
        scheduledCount: 0,
        completedCount: 0
      };
    }
  }
};

// ============================================
// DIAGNOSTIC FACILITY APIs
// ============================================

export const diagnosticFacilityAPI = {
  register: async (facilityData) => {
    const response = await apiClient.post('/diagnostic/register', facilityData);
    return response.data;
  },

  getAll: async () => {
    const response = await apiClient.get('/diagnostic/all');
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/diagnostic/${id}`);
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
    // Get appointments by status for admin/management view
    const appointments = await appointmentAPI.getByStatus('SCHEDULED');
    return appointments || [];
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return [];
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

export const getStaff = async () => {
  // Staff management not yet implemented in backend
  // Return empty array for now
  return [];
};

export const getActivities = async () => {
  // Activity log not yet implemented in backend
  // Return empty array for now
  return [];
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
      return await appointmentAPI.cancel(appointmentId, 'Admin cancelled');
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

//============================================


// import axios from 'axios';

// /*
//  * ===========================================================
//  * IMPORTANT NOTE:
//  * -----------------------------------------------------------
//  * Backend controllers DO NOT use `/api` prefix.
//  * Example:
//  *   Pharmacy:  /clinic/pharmacy
//  * 
//  * Earlier baseURL = http://localhost:8080/api
//  * This caused WRONG calls like:
//  *   /api/clinic/pharmacy  ❌
//  * 
//  * FIX:
//  *   Use baseURL = http://localhost:8080
//  * ===========================================================
//  */
// const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

// // Axios instance
// const apiClient = axios.create({
//   baseURL: API_BASE_URL,  // ✔ FIXED (no /api)
//   timeout: 30000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Request interceptor — attach token
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('authToken');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor — unwrap ApiResponse automatically
// apiClient.interceptors.response.use(
//   (response) => {
//     if (response.data && response.data.success !== undefined) {
//       return response.data.data
//         ? { ...response, data: response.data.data }
//         : response;
//     }
//     return response;
//   },
//   (error) => {
//     if (error.response) {
//       const { status, data } = error.response;

//       if (status === 401) {
//         localStorage.removeItem('authToken');
//         localStorage.removeItem('userRole');
//         window.location.href = '/login';
//       } else if (status === 403) {
//         console.error('Access forbidden:', data.message);
//       } else if (status === 404) {
//         console.error('Resource not found:', data.message);
//       } else if (status === 409) {
//         console.error('Conflict:', data.message);
//       }

//       return Promise.reject({
//         message: data.message || error.message,
//         status,
//         errors: data.errors || []
//       });
//     } 
//     else if (error.request) {
//       return Promise.reject({
//         message: 'Unable to connect to server. Check your connection.',
//         status: 0
//       });
//     } 
//     else {
//       return Promise.reject({
//         message: error.message,
//         status: 0
//       });
//     }
//   }
// );

// // -----------------------------------------
// // EXPORTS FOR DOCTORS / PATIENTS / BILLING etc.
// // (No changes here — works normally)
// // -----------------------------------------

// export const doctorAPI = {
//   register: async (doctorData) => {
//     const res = await apiClient.post('/doctors/register', doctorData);
//     return res.data;
//   },
//   getById: async (id) => {
//     const res = await apiClient.get(`/doctors/${id}`);
//     return res.data;
//   },
//   // ... all other doctor endpoints same
// };

// export const patientAPI = {
//   register: async (data) => {
//     const res = await apiClient.post('/patients/register', data);
//     return res.data;
//   },
//   getAll: async (page = 0, size = 20) => {
//     const res = await apiClient.get('/patients', { params: { page, size } });
//     return res.data;
//   },
//   // ... all other patient endpoints same
// };

// export const appointmentAPI = {
//   book: async (data) => {
//     const res = await apiClient.post('/appointments/book', data);
//     return res.data;
//   },
//   // ... rest same
// };

// export const billingAPI = {
//   create: async (data) => {
//     const res = await apiClient.post('/billing', data);
//     return res.data;
//   },
//   // ... rest same
// };

// export const diagnosticFacilityAPI = {
//   register: async (data) => {
//     const res = await apiClient.post('/diagnostic/register', data);
//     return res.data;
//   },
//   // ...
// };

// // Legacy helper functions remain same…

// export default apiClient;
