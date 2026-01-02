import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  Phone, 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  Edit,
  Trash2,
  Users,
  Activity,
  Bell,
  RefreshCw,
  Eye,
  Heart
} from 'lucide-react';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  // Mock appointment data with queue information
  const mockAppointments = [
    {
      id: 1,
      doctorName: 'Dr. Rajesh Kumar',
      specialty: 'Cardiology',
      hospitalName: 'City General Hospital',
      date: '2025-10-04',
      time: '10:00 AM',
      status: 'confirmed',
      queuePosition: 3,
      estimatedWaitTime: '15 minutes',
      totalInQueue: 8,
      fees: 500,
      appointmentType: 'Consultation',
      reason: 'Routine checkup',
      location: 'Mumbai, Maharashtra',
      phone: '+91 22 1234 5678'
    },
    {
      id: 2,
      doctorName: 'Dr. Priya Sharma',
      specialty: 'Pediatrics',
      hospitalName: 'Apollo Health Center',
      date: '2025-10-06',
      time: '2:30 PM',
      status: 'pending',
      queuePosition: null,
      estimatedWaitTime: null,
      totalInQueue: null,
      fees: 400,
      appointmentType: 'Follow-up',
      reason: 'Child vaccination',
      location: 'Delhi, Delhi',
      phone: '+91 11 9876 5432'
    },
    {
      id: 3,
      doctorName: 'Dr. Amit Patel',
      specialty: 'General Medicine',
      hospitalName: 'Max Super Specialty Clinic',
      date: '2025-09-28',
      time: '11:00 AM',
      status: 'completed',
      queuePosition: null,
      estimatedWaitTime: null,
      totalInQueue: null,
      fees: 350,
      appointmentType: 'Consultation',
      reason: 'Fever and headache',
      location: 'Bangalore, Karnataka',
      phone: '+91 80 5555 4444'
    },
    {
      id: 4,
      doctorName: 'Dr. Sunita Reddy',
      specialty: 'Dermatology',
      hospitalName: 'City General Hospital',
      date: '2025-10-08',
      time: '4:00 PM',
      status: 'confirmed',
      queuePosition: 1,
      estimatedWaitTime: '5 minutes',
      totalInQueue: 5,
      fees: 300,
      appointmentType: 'Consultation',
      reason: 'Skin rash examination',
      location: 'Mumbai, Maharashtra',
      phone: '+91 22 1234 5678'
    }
  ];

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setAppointments(mockAppointments);
      setLoading(false);
    }, 1000);

    // Mock socket connection for real-time updates
    const interval = setInterval(() => {
      setAppointments(prev => prev.map(appointment => {
        if (appointment.status === 'confirmed' && appointment.queuePosition > 1) {
          return {
            ...appointment,
            queuePosition: Math.max(1, appointment.queuePosition - Math.floor(Math.random() * 2)),
            estimatedWaitTime: appointment.queuePosition > 1 ? `${(appointment.queuePosition - 1) * 5} minutes` : '5 minutes'
          };
        }
        return appointment;
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'completed':
        return 'text-blue-600 bg-blue-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return ['confirmed', 'pending'].includes(appointment.status);
    if (filter === 'completed') return appointment.status === 'completed';
    if (filter === 'cancelled') return appointment.status === 'cancelled';
    return appointment.status === filter;
  });

  const upcomingAppointments = appointments.filter(apt => 
    ['confirmed', 'pending'].includes(apt.status) && 
    new Date(`${apt.date} ${apt.time}`) >= new Date()
  );

  const todayAppointments = appointments.filter(apt => 
    apt.date === new Date().toISOString().split('T')[0] &&
    apt.status === 'confirmed'
  );

  const refreshQueue = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-2 text-lg text-gray-600">Loading appointments...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Appointments</h1>
              <p className="text-lg text-gray-600 mt-2">Manage your healthcare appointments and track queue status</p>
            </div>
            <button
              onClick={refreshQueue}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Queue
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">{upcomingAppointments.length}</h3>
                <p className="text-sm text-gray-600">Upcoming Appointments</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-full">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">{todayAppointments.length}</h3>
                <p className="text-sm text-gray-600">Today's Appointments</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {todayAppointments.reduce((total, apt) => total + (apt.queuePosition || 0), 0)}
                </h3>
                <p className="text-sm text-gray-600">Total Queue Position</p>
              </div>
            </div>
          </div>
        </div>

        {/* Current Queue Status */}
        {todayAppointments.length > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <Activity className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Live Queue Status</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {todayAppointments.map(appointment => (
                <div key={appointment.id} className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{appointment.doctorName}</h3>
                      <p className="text-sm text-gray-600">{appointment.specialty}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">#{appointment.queuePosition}</div>
                      <div className="text-xs text-gray-500">Queue Position</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Estimated Wait:</span>
                      <span className="font-medium text-green-600">{appointment.estimatedWaitTime}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total in Queue:</span>
                      <span className="font-medium">{appointment.totalInQueue}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Appointment Time:</span>
                      <span className="font-medium">{appointment.time}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 bg-gray-100 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${100 - ((appointment.queuePosition - 1) / appointment.totalInQueue * 100)}%` 
                      }}
                    />
                  </div>
                  
                  {appointment.queuePosition <= 2 && (
                    <div className="mt-3 bg-yellow-100 border border-yellow-200 rounded-lg p-3">
                      <div className="flex items-center">
                        <Bell className="h-4 w-4 text-yellow-600 mr-2" />
                        <span className="text-sm text-yellow-800 font-medium">
                          {appointment.queuePosition === 1 ? 'Your turn is next!' : 'Please be ready, your turn is coming up!'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'all', label: 'All Appointments', count: appointments.length },
                { key: 'upcoming', label: 'Upcoming', count: upcomingAppointments.length },
                { key: 'completed', label: 'Completed', count: appointments.filter(a => a.status === 'completed').length },
                { key: 'cancelled', label: 'Cancelled', count: appointments.filter(a => a.status === 'cancelled').length }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    filter === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Appointments List */}
        <div className="space-y-6">
          {filteredAppointments.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
              <p className="text-gray-600 mb-6">
                {filter === 'all' 
                  ? "You don't have any appointments yet." 
                  : `You don't have any ${filter} appointments.`}
              </p>
              <button
                onClick={() => window.location.href = '/book'}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
              >
                Book Your First Appointment
              </button>
            </div>
          ) : (
            filteredAppointments.map(appointment => (
              <div key={appointment.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 mr-3">
                          {appointment.doctorName}
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {getStatusIcon(appointment.status)}
                          <span className="ml-1 capitalize">{appointment.status}</span>
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Heart className="h-4 w-4 mr-2" />
                            {appointment.specialty}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            {appointment.hospitalName}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            {new Date(appointment.date).toLocaleDateString('en-IN', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            {appointment.time}
                          </div>
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2" />
                            {appointment.phone}
                          </div>
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            {appointment.appointmentType}
                          </div>
                        </div>
                      </div>
                      
                      {appointment.reason && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-700">
                            <strong>Reason:</strong> {appointment.reason}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {appointment.status === 'confirmed' && appointment.queuePosition && (
                      <div className="ml-6 text-center">
                        <div className="bg-blue-100 rounded-lg p-4">
                          <div className="text-2xl font-bold text-blue-600">#{appointment.queuePosition}</div>
                          <div className="text-xs text-blue-800 mb-2">Queue Position</div>
                          <div className="text-sm font-medium text-green-600">{appointment.estimatedWaitTime}</div>
                          <div className="text-xs text-gray-500">wait time</div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">
                        Consultation Fee: <span className="font-semibold">₹{appointment.fees}</span>
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {appointment.status === 'confirmed' && (
                        <>
                          <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  {appointment.status === 'pending' && (
                    <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <div className="flex items-center">
                        <AlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
                        <span className="text-sm text-yellow-800">
                          Appointment confirmation pending. You will receive a confirmation shortly.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAppointments;