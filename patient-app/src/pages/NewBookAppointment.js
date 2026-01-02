import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, MapPin, Phone, Mail, CheckCircle, UserPlus, LogIn, Building, Stethoscope, Filter, Search, Star, Eye, EyeOff } from 'lucide-react';
import ABDMIntegration from '../components/ABDMIntegration';
import OnlinePayment from '../components/OnlinePayment';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState(null); // 'new' or 'existing' or null
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [currentView, setCurrentView] = useState('selection'); // 'selection', 'hospitals', 'doctors', 'appointments'
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);
  
  const [filters, setFilters] = useState({
    location: '',
    specialty: '',
    doctorType: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  // Mock data - in real app this would come from API
  const hospitals = [
    {
      id: 1,
      name: 'City General Hospital',
      type: 'Government',
      location: 'Mumbai, Maharashtra',
      address: '123 Hospital Road, Mumbai',
      phone: '+91 22 1234 5678',
      totalDoctors: 45,
      availableSlots: 120,
      totalSlots: 200,
      rating: 4.5,
      image: '/api/placeholder/300/200'
    },
    {
      id: 2,
      name: 'Apollo Health Center',
      type: 'Private',
      location: 'Delhi, Delhi',
      address: '456 Medical Street, Delhi',
      phone: '+91 11 9876 5432',
      totalDoctors: 32,
      availableSlots: 85,
      totalSlots: 150,
      rating: 4.7,
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      name: 'Max Super Specialty Clinic',
      type: 'Private',
      location: 'Bangalore, Karnataka',
      address: '789 Wellness Avenue, Bangalore',
      phone: '+91 80 5555 4444',
      totalDoctors: 28,
      availableSlots: 92,
      totalSlots: 140,
      rating: 4.6,
      image: '/api/placeholder/300/200'
    }
  ];

  const doctorsList = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialty: 'Cardiology',
      type: 'Allopathic',
      experience: 15,
      rating: 4.8,
      hospitalId: 1,
      hospitalName: 'City General Hospital',
      location: 'Mumbai, Maharashtra',
      availableSlots: 8,
      totalSlots: 12,
      fees: 500,
      image: '/api/placeholder/150/150'
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      specialty: 'Pediatrics',
      type: 'Allopathic',
      experience: 12,
      rating: 4.9,
      hospitalId: 1,
      hospitalName: 'City General Hospital',
      location: 'Mumbai, Maharashtra',
      availableSlots: 5,
      totalSlots: 10,
      fees: 400,
      image: '/api/placeholder/150/150'
    },
    {
      id: 3,
      name: 'Dr. Amit Patel',
      specialty: 'General Medicine',
      type: 'Ayurvedic',
      experience: 10,
      rating: 4.6,
      hospitalId: 2,
      hospitalName: 'Apollo Health Center',
      location: 'Delhi, Delhi',
      availableSlots: 12,
      totalSlots: 15,
      fees: 350,
      image: '/api/placeholder/150/150'
    },
    {
      id: 4,
      name: 'Dr. Sunita Reddy',
      specialty: 'Dermatology',
      type: 'Homeopathic',
      experience: 8,
      rating: 4.7,
      hospitalId: 3,
      hospitalName: 'Max Super Specialty Clinic',
      location: 'Bangalore, Karnataka',
      availableSlots: 6,
      totalSlots: 8,
      fees: 300,
      image: '/api/placeholder/150/150'
    },
    {
      id: 5,
      name: 'Dr. Vikram Singh',
      specialty: 'Orthopedics',
      type: 'Allopathic',
      experience: 18,
      rating: 4.9,
      hospitalId: 1,
      hospitalName: 'City General Hospital',
      location: 'Mumbai, Maharashtra',
      availableSlots: 4,
      totalSlots: 8,
      fees: 600,
      image: '/api/placeholder/150/150'
    }
  ];

  const appointmentSlots = [
    { time: '9:00 AM', available: true },
    { time: '9:30 AM', available: false },
    { time: '10:00 AM', available: true },
    { time: '10:30 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '11:30 AM', available: true },
    { time: '2:00 PM', available: true },
    { time: '2:30 PM', available: true },
    { time: '3:00 PM', available: false },
    { time: '3:30 PM', available: true },
    { time: '4:00 PM', available: true },
    { time: '4:30 PM', available: true }
  ];

  const specialties = [
    'General Medicine', 'Cardiology', 'Dermatology', 'Neurology',
    'Orthopedics', 'Pediatrics', 'Psychiatry', 'Radiology', 'Gynecology'
  ];

  const doctorTypes = ['Allopathic', 'Ayurvedic', 'Homeopathic', 'Unani'];
  const locations = ['Mumbai, Maharashtra', 'Delhi, Delhi', 'Bangalore, Karnataka', 'Chennai, Tamil Nadu'];

  // Check login state from localStorage on component mount
  useEffect(() => {
    const loginState = localStorage.getItem('isLoggedIn');
    if (loginState === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login API call
    if (loginData.email && loginData.password) {
      setIsLoggedIn(true);
      localStorage.setItem('isLoggedIn', 'true');
      // Dispatch custom event to notify other components
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'isLoggedIn',
        newValue: 'true'
      }));
      navigate('/dashboard');
    }
  };

  const handleRegistrationComplete = (userData) => {
    setShowRegistration(false);
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    // Dispatch custom event to notify other components
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'isLoggedIn',
      newValue: 'true'
    }));
    navigate('/dashboard');
  };

  const filteredDoctors = doctorsList.filter(doctor => {
    return (
      (!filters.location || doctor.location.includes(filters.location)) &&
      (!filters.specialty || doctor.specialty === filters.specialty) &&
      (!filters.doctorType || doctor.type === filters.doctorType) &&
      (!selectedHospital || doctor.hospitalId === selectedHospital.id)
    );
  });

  const filteredHospitals = hospitals.filter(hospital => {
    return (!filters.location || hospital.location.includes(filters.location));
  });

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    // Show payment screen after slot selection
    setTimeout(() => {
      setShowPayment(true);
    }, 1000);
  };

  const handlePaymentSuccess = (paymentInfo) => {
    setPaymentDetails(paymentInfo);
    setPaymentCompleted(true);
    setBookingConfirmed(true);
    setShowPayment(false);
  };

  const handlePaymentBack = () => {
    setShowPayment(false);
    setSelectedSlot(null);
  };

  // Payment View
  if (showPayment && selectedDoctor && selectedSlot) {
    const appointmentDetails = {
      doctorName: selectedDoctor.name,
      hospitalName: selectedHospital.name,
      date: filters.date,
      time: selectedSlot.time,
      fees: selectedDoctor.fees,
      specialty: selectedDoctor.specialty
    };

    return (
      <OnlinePayment
        appointmentDetails={appointmentDetails}
        onPaymentSuccess={handlePaymentSuccess}
        onBack={handlePaymentBack}
      />
    );
  }

  // User Type Selection View
  if (!userType && !isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Book Your Appointment
            </h1>
            <p className="text-xl text-gray-600">
              Choose your account type to continue with appointment booking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* New User Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-transparent hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserPlus className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">New User</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Create a new account with ABDM compliance for secure healthcare management. 
                  Register with government-approved health ID integration.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    ABDM Integration
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    DPDP Act Compliance
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    EHR Standards 2016
                  </div>
                </div>
                <button
                  onClick={() => {
                    setUserType('new');
                    setShowRegistration(true);
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Create New Account
                </button>
              </div>
            </div>

            {/* Existing User Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-transparent hover:border-green-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <LogIn className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Existing User</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Already have an account? Sign in to access your healthcare dashboard 
                  and book appointments with your preferred doctors.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Quick Access
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Appointment History
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Saved Preferences
                  </div>
                </div>
                <button
                  onClick={() => setUserType('existing')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Registration View
  if (showRegistration) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <ABDMIntegration onRegistrationComplete={handleRegistrationComplete} />
      </div>
    );
  }

  // Login View for Existing Users
  if (userType === 'existing' && !isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogIn className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
              <p className="text-gray-600 mt-2">Sign in to your account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-12"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setUserType(null);
                }}
                className="text-sm text-gray-600 hover:text-gray-800"
              >
                Back to selection
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Booking Confirmation View
  if (bookingConfirmed) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Appointment Confirmed!
            </h2>
            <p className="text-gray-600 mb-8">
              Your appointment has been successfully booked.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Appointment Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="font-medium">{selectedDoctor?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Specialty:</span>
                  <span className="font-medium">{selectedDoctor?.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Hospital:</span>
                  <span className="font-medium">{selectedDoctor?.hospitalName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{filters.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{selectedSlot?.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fees:</span>
                  <span className="font-medium">₹{selectedDoctor?.fees}</span>
                </div>
                {paymentCompleted && paymentDetails && (
                  <>
                    <div className="flex justify-between border-t pt-3">
                      <span className="text-gray-600">Payment Status:</span>
                      <span className="font-medium text-green-600">✓ Paid</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium capitalize">{paymentDetails.method}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transaction ID:</span>
                      <span className="font-medium text-sm">{paymentDetails.paymentId}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between border-t pt-3">
                  <span className="text-gray-600">Queue Position:</span>
                  <span className="font-medium text-blue-600">#3</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setBookingConfirmed(false);
                  setCurrentView('hospitals');
                  setSelectedHospital(null);
                  setSelectedDoctor(null);
                  setSelectedSlot(null);
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Book Another Appointment
              </button>
              
              <button
                onClick={() => window.location.href = '/appointments'}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                View My Appointments
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Booking Interface (Post-Login)
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {currentView === 'hospitals' ? 'Select Hospital or Clinic' :
             currentView === 'doctors' ? 'Select Doctor' :
             currentView === 'appointments' ? 'Select Appointment Slot' : 'Book Appointment'}
          </h1>
          <p className="text-lg text-gray-600">
            {currentView === 'hospitals' ? 'Choose from available hospitals and clinics' :
             currentView === 'doctors' ? 'Choose your preferred doctor' :
             currentView === 'appointments' ? 'Select your preferred time slot' : ''}
          </p>
        </div>

        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center space-x-2 text-sm">
            <button
              onClick={() => setCurrentView('hospitals')}
              className={`px-3 py-1.5 rounded-md ${currentView === 'hospitals' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Hospitals
            </button>
            {selectedHospital && (
              <>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => setCurrentView('doctors')}
                  className={`px-3 py-1.5 rounded-md ${currentView === 'doctors' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Doctors
                </button>
              </>
            )}
            {selectedDoctor && (
              <>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => setCurrentView('appointments')}
                  className={`px-3 py-1.5 rounded-md ${currentView === 'appointments' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Appointments
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-gray-500 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
              <select
                value={filters.specialty}
                onChange={(e) => setFilters(prev => ({ ...prev, specialty: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Specialties</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Doctor Type</label>
              <select
                value={filters.doctorType}
                onChange={(e) => setFilters(prev => ({ ...prev, doctorType: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                {doctorTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        </div>

        {/* Hospital Selection */}
        {currentView === 'hospitals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitals.map(hospital => (
              <div key={hospital.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{hospital.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{hospital.type} Hospital</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        {hospital.location}
                      </div>
                    </div>
                    <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-full">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm font-medium text-yellow-700">{hospital.rating}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Stethoscope className="h-4 w-4 mr-2" />
                      {hospital.totalDoctors} Doctors Available
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Clock className="h-4 w-4 mr-2" />
                      {hospital.availableSlots}/{hospital.totalSlots} Slots Available Today
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      {hospital.phone}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Available Today</span>
                      <span className="text-lg font-semibold text-green-600">{hospital.availableSlots}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${(hospital.availableSlots / hospital.totalSlots) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedHospital(hospital);
                      setCurrentView('doctors');
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                  >
                    View Doctors
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Doctor Selection */}
        {currentView === 'doctors' && (
          <div>
            {selectedHospital && (
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-900">Selected Hospital</h3>
                <p className="text-blue-800">{selectedHospital.name} - {selectedHospital.location}</p>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map(doctor => (
                <div key={doctor.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                        <User className="h-8 w-8 text-gray-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{doctor.name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{doctor.specialty}</p>
                        <p className="text-xs text-gray-500">{doctor.type} • {doctor.experience} years exp.</p>
                      </div>
                      <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-full">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span className="text-sm font-medium text-yellow-700">{doctor.rating}</span>
                      </div>
                    </div>
                    
                    <div className="mb-4 space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Building className="h-4 w-4 mr-2" />
                        {doctor.hospitalName}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {doctor.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        {doctor.availableSlots}/{doctor.totalSlots} slots available today
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Consultation Fee</span>
                        <span className="text-lg font-semibold text-gray-900">₹{doctor.fees}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Available Today</span>
                        <span className={`text-sm font-semibold ${doctor.availableSlots > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {doctor.availableSlots > 0 ? `${doctor.availableSlots} slots` : 'Fully booked'}
                        </span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => {
                        setSelectedDoctor(doctor);
                        setCurrentView('appointments');
                      }}
                      disabled={doctor.availableSlots === 0}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    >
                      {doctor.availableSlots > 0 ? 'Book Appointment' : 'Fully Booked'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Appointment Slot Selection */}
        {currentView === 'appointments' && selectedDoctor && (
          <div>
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900">Selected Doctor</h3>
              <p className="text-blue-800">{selectedDoctor.name} - {selectedDoctor.specialty}</p>
              <p className="text-blue-600 text-sm">{selectedDoctor.hospitalName}</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Available Time Slots</h3>
                <div className="text-sm text-gray-600">
                  Date: {new Date(filters.date).toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {appointmentSlots.map((slot, index) => (
                  <button
                    key={index}
                    onClick={() => slot.available && handleSlotSelect(slot)}
                    disabled={!slot.available}
                    className={`p-4 rounded-lg border-2 text-center transition-all ${
                      slot.available
                        ? 'border-green-200 bg-green-50 hover:border-green-400 hover:bg-green-100 text-green-800'
                        : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <div className="font-semibold">{slot.time}</div>
                    <div className="text-sm mt-1">
                      {slot.available ? 'Available' : 'Booked'}
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Important Information</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Please arrive 15 minutes before your appointment time</li>
                  <li>• Carry a valid ID proof and previous medical reports if any</li>
                  <li>• Consultation fee: ₹{selectedDoctor.fees}</li>
                  <li>• Cancellation allowed up to 2 hours before appointment</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;