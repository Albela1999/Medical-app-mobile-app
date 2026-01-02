import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, Phone, Mail, CheckCircle, UserPlus, LogIn, Hospital, Stethoscope, Filter, Search, Star } from 'lucide-react';
import ABDMIntegration from '../components/ABDMIntegration';

const BookAppointment = () => {
  const [userType, setUserType] = useState(null); // 'new' or 'existing' or null
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [currentView, setCurrentView] = useState('selection'); // 'selection', 'hospitals', 'doctors', 'appointments'
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [filters, setFilters] = useState({
    location: '',
    specialty: '',
    doctorType: '',
    date: ''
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

  const doctors = [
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
    }
  ];

  const timeSlots = [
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
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Psychiatry',
    'Radiology'
  ];

  const doctors = {
    'General Medicine': ['Dr. Sarah Johnson', 'Dr. Michael Chen', 'Dr. Emily Davis'],
    'Cardiology': ['Dr. Robert Wilson', 'Dr. Lisa Thompson'],
    'Dermatology': ['Dr. Amanda Brown', 'Dr. James Miller'],
    'Neurology': ['Dr. David Garcia', 'Dr. Jennifer Lee'],
    'Orthopedics': ['Dr. Christopher Taylor', 'Dr. Maria Rodriguez'],
    'Pediatrics': ['Dr. Kevin White', 'Dr. Rachel Green'],
    'Psychiatry': ['Dr. Daniel Kim', 'Dr. Patricia Martinez'],
    'Radiology': ['Dr. Mark Anderson', 'Dr. Susan Clark']
  };

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Appointment Booked Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              Your appointment has been scheduled with {formData.doctor} on{' '}
              {formData.appointmentDate} at {formData.appointmentTime}.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">
                Confirmation details have been sent to {formData.email}
              </p>
            </div>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
                setFormData({
                  firstName: '',
                  lastName: '',
                  email: '',
                  phone: '',
                  dateOfBirth: '',
                  specialty: '',
                  doctor: '',
                  appointmentDate: '',
                  appointmentTime: '',
                  reason: '',
                  insurance: ''
                });
              }}
              className="bg-medical-500 hover:bg-medical-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Book an Appointment
          </h1>
          <p className="text-lg text-gray-600">
            Schedule your visit with our qualified healthcare professionals
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step <= currentStep
                      ? 'bg-medical-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step}
                </div>
                <span className={`ml-2 font-medium ${
                  step <= currentStep ? 'text-medical-600' : 'text-gray-400'
                }`}>
                  {step === 1 ? 'Personal Info' : step === 2 ? 'Appointment Details' : 'Confirmation'}
                </span>
                {step < 3 && (
                  <div className={`w-16 h-1 ml-4 ${
                    step < currentStep ? 'bg-medical-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Personal Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Insurance Provider
                    </label>
                    <input
                      type="text"
                      name="insurance"
                      value={formData.insurance}
                      onChange={handleInputChange}
                      placeholder="e.g., Blue Cross Blue Shield"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Appointment Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Appointment Details
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specialty *
                  </label>
                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                  >
                    <option value="">Select a specialty</option>
                    {specialties.map((specialty) => (
                      <option key={specialty} value={specialty}>
                        {specialty}
                      </option>
                    ))}
                  </select>
                </div>

                {formData.specialty && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Doctor *
                    </label>
                    <select
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    >
                      <option value="">Select a doctor</option>
                      {doctors[formData.specialty]?.map((doctor) => (
                        <option key={doctor} value={doctor}>
                          {doctor}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="appointmentDate"
                      value={formData.appointmentDate}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      name="appointmentTime"
                      value={formData.appointmentTime}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                    >
                      <option value="">Select a time</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Visit
                  </label>
                  <textarea
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Please describe your symptoms or reason for visit..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Confirm Your Appointment
                </h3>
                
                <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Patient Name</p>
                      <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{formData.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{formData.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date of Birth</p>
                      <p className="font-medium">{formData.dateOfBirth}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Specialty</p>
                      <p className="font-medium">{formData.specialty}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Doctor</p>
                      <p className="font-medium">{formData.doctor}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-medium">{formData.appointmentDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Time</p>
                      <p className="font-medium">{formData.appointmentTime}</p>
                    </div>
                  </div>
                  
                  {formData.reason && (
                    <div>
                      <p className="text-sm text-gray-600">Reason for Visit</p>
                      <p className="font-medium">{formData.reason}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  currentStep === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                Previous
              </button>
              
              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-medical-500 hover:bg-medical-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-medical-500 hover:bg-medical-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
                >
                  Book Appointment
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;