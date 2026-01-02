import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  AlertCircle,
  User,
  Phone,
  Mail,
  Activity,
  TrendingUp,
  RefreshCw,
  Bell
} from 'lucide-react';
import { appointmentAPI, doctorAPI, patientAPI, dashboardAPI } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';

const DoctorDashboardNew = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [doctorId, setDoctorId] = useState('');
  const [doctorInfo, setDoctorInfo] = useState(null);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [dashboardStats, setDashboardStats] = useState({
    todayTotal: 0,
    checkedIn: 0,
    completed: 0,
    pending: 0,
    cancelled: 0
  });
  const [recentPatients, setRecentPatients] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      // Get doctor ID from localStorage or use default
      let storedDoctorId = localStorage.getItem('doctorId');
      
      if (!storedDoctorId) {
        // For demo, use first doctor
        const doctors = await doctorAPI.getAll(0, 1);
        if (doctors && doctors.length > 0) {
          storedDoctorId = doctors[0].doctorId;
          localStorage.setItem('doctorId', storedDoctorId);
        } else {
          setError('No doctor profile found. Please contact administrator.');
          setLoading(false);
          return;
        }
      }

      setDoctorId(storedDoctorId);

      // Load doctor information
      const doctor = await doctorAPI.getById(storedDoctorId);
      setDoctorInfo(doctor);

      // Load today's appointments
      const today = new Date().toISOString().split('T')[0];
      const appointments = await appointmentAPI.getDoctorAppointments(storedDoctorId, 0, 50);
      
      // Filter for today's appointments
      const todayAppts = appointments.filter(apt => {
        const aptDate = new Date(apt.appointmentDateTime).toISOString().split('T')[0];
        return aptDate === today;
      });

      setTodayAppointments(todayAppts);

      // Calculate statistics
      const stats = {
        todayTotal: todayAppts.length,
        checkedIn: todayAppts.filter(a => a.status === 'CONFIRMED').length,
        completed: todayAppts.filter(a => a.status === 'COMPLETED').length,
        pending: todayAppts.filter(a => a.status === 'PENDING').length,
        cancelled: todayAppts.filter(a => a.status === 'CANCELLED').length
      };

      setDashboardStats(stats);

      // Get recent patients (from recent appointments)
      const patientIds = [...new Set(todayAppts.map(a => a.patientId))].slice(0, 5);
      const patientsData = await Promise.all(
        patientIds.map(async (pid) => {
          try {
            return await patientAPI.getById(pid);
          } catch (err) {
            return null;
          }
        })
      );
      
      setRecentPatients(patientsData.filter(p => p !== null));

    } catch (err) {
      setError(err.message || 'Failed to load dashboard data. Please try again.');
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadDashboard();
  };

  const handleCheckIn = async (appointmentId) => {
    try {
      setLoading(true);
      setError('');
      
      await appointmentAPI.checkIn(appointmentId);
      
      // Update local state
      setTodayAppointments(prev =>
        prev.map(apt =>
          apt.appointmentId === appointmentId
            ? { ...apt, status: 'CONFIRMED' }
            : apt
        )
      );
      
      setSuccess('Patient checked in successfully');
      
      // Refresh stats
      await loadDashboard();
      
    } catch (err) {
      setError(err.message || 'Failed to check in patient');
      console.error('Error checking in patient:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (appointmentId) => {
    try {
      setLoading(true);
      setError('');
      
      await appointmentAPI.complete(appointmentId, 'Consultation completed', '');
      
      // Update local state
      setTodayAppointments(prev =>
        prev.map(apt =>
          apt.appointmentId === appointmentId
            ? { ...apt, status: 'COMPLETED' }
            : apt
        )
      );
      
      setSuccess('Appointment marked as completed');
      
      // Refresh stats
      await loadDashboard();
      
    } catch (err) {
      setError(err.message || 'Failed to complete appointment');
      console.error('Error completing appointment:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED':
        return 'text-green-600 bg-green-100';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-100';
      case 'COMPLETED':
        return 'text-blue-600 bg-blue-100';
      case 'CANCELLED':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return { date: 'N/A', time: 'N/A' };
    
    try {
      const dt = new Date(dateTimeString);
      const time = dt.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      return time;
    } catch (err) {
      return 'N/A';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Doctor Dashboard
            </h1>
            {doctorInfo && (
              <p className="text-lg text-gray-600">
                Welcome, Dr. {doctorInfo.firstName} {doctorInfo.lastName} - {doctorInfo.specialization}
              </p>
            )}
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors disabled:bg-gray-400"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Error and Success Messages */}
        <ErrorMessage message={error} onClose={() => setError('')} />
        <SuccessMessage message={success} onClose={() => setSuccess('')} />

        {/* Loading State */}
        {loading && <LoadingSpinner size="lg" message="Loading dashboard..." />}

        {!loading && (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Today's Total</p>
                    <p className="text-3xl font-bold text-gray-900">{dashboardStats.todayTotal}</p>
                  </div>
                  <Calendar className="h-10 w-10 text-blue-500" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Pending</p>
                    <p className="text-3xl font-bold text-gray-900">{dashboardStats.pending}</p>
                  </div>
                  <AlertCircle className="h-10 w-10 text-yellow-500" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Checked In</p>
                    <p className="text-3xl font-bold text-gray-900">{dashboardStats.checkedIn}</p>
                  </div>
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Completed</p>
                    <p className="text-3xl font-bold text-gray-900">{dashboardStats.completed}</p>
                  </div>
                  <Activity className="h-10 w-10 text-purple-500" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-red-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Cancelled</p>
                    <p className="text-3xl font-bold text-gray-900">{dashboardStats.cancelled}</p>
                  </div>
                  <TrendingUp className="h-10 w-10 text-red-500" />
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Today's Appointments */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Today's Appointments
                  </h2>

                  {todayAppointments.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No appointments scheduled for today</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {todayAppointments.map((appointment) => (
                        <div
                          key={appointment.appointmentId}
                          className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-semibold text-gray-900">
                                Appointment #{appointment.appointmentId}
                              </p>
                              <p className="text-sm text-gray-600">
                                Patient ID: {appointment.patientId}
                              </p>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                              {appointment.status}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="h-4 w-4 mr-2" />
                              {formatDateTime(appointment.appointmentDateTime)}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <User className="h-4 w-4 mr-2" />
                              {appointment.appointmentType}
                            </div>
                          </div>

                          {appointment.reasonForVisit && (
                            <div className="bg-gray-50 rounded p-2 mb-3">
                              <p className="text-xs text-gray-600">Reason:</p>
                              <p className="text-sm text-gray-900">{appointment.reasonForVisit}</p>
                            </div>
                          )}

                          <div className="flex space-x-2">
                            {appointment.status === 'PENDING' && (
                              <button
                                onClick={() => handleCheckIn(appointment.appointmentId)}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-3 py-2 rounded transition-colors"
                              >
                                Check In
                              </button>
                            )}
                            {appointment.status === 'CONFIRMED' && (
                              <button
                                onClick={() => handleComplete(appointment.appointmentId)}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded transition-colors"
                              >
                                Complete
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Doctor Info Card */}
                {doctorInfo && (
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Profile
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <User className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">
                          Dr. {doctorInfo.firstName} {doctorInfo.lastName}
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Mail className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{doctorInfo.email}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{doctorInfo.contactNumber}</span>
                      </div>
                      <div className="pt-3 border-t">
                        <p className="text-sm text-gray-600">Specialization</p>
                        <p className="font-medium text-gray-900">{doctorInfo.specialization}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Experience</p>
                        <p className="font-medium text-gray-900">{doctorInfo.experienceYears} years</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Rating</p>
                        <p className="font-medium text-gray-900">⭐ {doctorInfo.rating || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Recent Patients */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Recent Patients
                  </h3>
                  {recentPatients.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No recent patients
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {recentPatients.map((patient) => (
                        <div
                          key={patient.patientId}
                          className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded transition-colors"
                        >
                          <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center">
                            <User className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {patient.firstName} {patient.lastName}
                            </p>
                            <p className="text-xs text-gray-600 truncate">
                              {patient.email}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-2">
                    <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium px-4 py-2 rounded-lg transition-colors text-left">
                      View All Appointments
                    </button>
                    <button className="w-full bg-green-50 hover:bg-green-100 text-green-700 font-medium px-4 py-2 rounded-lg transition-colors text-left">
                      View Patients
                    </button>
                    <button className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 font-medium px-4 py-2 rounded-lg transition-colors text-left">
                      Generate Reports
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboardNew;
