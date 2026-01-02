import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, MapPin, Phone, Mail, CheckCircle, Search, Star, Filter } from 'lucide-react';
import { doctorAPI, appointmentAPI, patientAPI } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';

const BookAppointmentNew = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Data states
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentBooked, setAppointmentBooked] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    specialization: '',
    minRating: 0,
    search: ''
  });
  
  // Form data
  const [formData, setFormData] = useState({
    patientId: '',
    patientEmail: '',
    patientPhone: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'MALE',
    appointmentDate: '',
    appointmentTime: '',
    reasonForVisit: '',
    appointmentType: 'IN_PERSON'
  });

  // Load doctors on mount
  useEffect(() => {
    loadDoctors();
  }, []);

  // Filter doctors when filters change
  useEffect(() => {
    filterDoctors();
  }, [filters, doctors]);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await doctorAPI.getAll(0, 50);
      setDoctors(response);
      setFilteredDoctors(response);
    } catch (err) {
      setError(err.message || 'Failed to load doctors. Please try again.');
      console.error('Error loading doctors:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = [...doctors];

    // Filter by specialization
    if (filters.specialization) {
      filtered = filtered.filter(doc => 
        doc.specialization?.toLowerCase().includes(filters.specialization.toLowerCase())
      );
    }

    // Filter by minimum rating
    if (filters.minRating > 0) {
      filtered = filtered.filter(doc => doc.rating >= filters.minRating);
    }

    // Filter by search term (name)
    if (filters.search) {
      filtered = filtered.filter(doc => 
        `${doc.firstName} ${doc.lastName}`.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Filter only accepting patients
    filtered = filtered.filter(doc => doc.acceptingNewPatients);

    setFilteredDoctors(filtered);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData(prev => ({
      ...prev,
      doctorId: doctor.doctorId
    }));
    setCurrentStep(2);
  };

  const validateStep1 = () => {
    if (!formData.firstName || !formData.lastName) {
      setError('Please enter your full name');
      return false;
    }
    if (!formData.patientEmail || !formData.patientEmail.includes('@')) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.patientPhone) {
      setError('Please enter your phone number');
      return false;
    }
    if (!formData.dateOfBirth) {
      setError('Please enter your date of birth');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!selectedDoctor) {
      setError('Please select a doctor');
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (!formData.appointmentDate) {
      setError('Please select an appointment date');
      return false;
    }
    if (!formData.appointmentTime) {
      setError('Please select an appointment time');
      return false;
    }
    if (!formData.reasonForVisit) {
      setError('Please provide a reason for your visit');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    setError('');
    
    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 2 && !validateStep2()) return;
    if (currentStep === 3 && !validateStep3()) return;
    
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setError('');
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      if (!validateStep3()) {
        setLoading(false);
        return;
      }

      // First, check if patient exists or create new patient
      let patientId = formData.patientId;
      
      if (!patientId) {
        try {
          // Try to find patient by email
          const existingPatient = await patientAPI.getByEmail(formData.patientEmail);
          
          // Check if email is verified
          if (!existingPatient.emailVerified) {
            setError('Please verify your email before booking an appointment. Check your inbox for the verification link.');
            setLoading(false);
            return;
          }
          
          patientId = existingPatient.patientId;
        } catch (err) {
          // Patient doesn't exist, create new patient
          const newPatient = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.patientEmail,
            phoneNumber: formData.patientPhone,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender,
            bloodGroup: 'UNKNOWN',
            address: '',
            city: '',
            state: '',
            pincode: '',
            emergencyContactName: '',
            emergencyContactPhone: ''
          };
          
          const createdPatient = await patientAPI.register(newPatient);
          
          // New patient created - redirect to email verification page
          navigate('/verification-sent', {
            state: {
              email: formData.patientEmail,
              firstName: formData.firstName
            }
          });
          return; // Stop here - user must verify email before booking
        }
      }

      // Combine date and time for appointment
      const appointmentDateTime = `${formData.appointmentDate}T${formData.appointmentTime}:00`;

      // Book the appointment
      const appointmentData = {
        patientId: patientId,
        doctorId: selectedDoctor.doctorId,
        appointmentDateTime: appointmentDateTime,
        reasonForVisit: formData.reasonForVisit,
        appointmentType: formData.appointmentType,
        status: 'PENDING'
      };

      const bookedAppointment = await appointmentAPI.book(appointmentData);
      
      setAppointmentBooked({
        ...bookedAppointment,
        doctorName: `${selectedDoctor.firstName} ${selectedDoctor.lastName}`,
        doctorSpecialization: selectedDoctor.specialization
      });
      
      setSuccess('Appointment booked successfully!');
      setCurrentStep(5); // Success screen
      
    } catch (err) {
      setError(err.message || 'Failed to book appointment. Please try again.');
      console.error('Error booking appointment:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      patientId: '',
      patientEmail: '',
      patientPhone: '',
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: 'MALE',
      appointmentDate: '',
      appointmentTime: '',
      reasonForVisit: '',
      appointmentType: 'IN_PERSON'
    });
    setSelectedDoctor(null);
    setAppointmentBooked(null);
    setCurrentStep(1);
    setError('');
    setSuccess('');
  };

  // Get available specializations from doctors
  const specializations = [...new Set(doctors.map(d => d.specialization).filter(Boolean))];

  // Generate time slots (9 AM to 5 PM, 30-minute intervals)
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        if (hour === 17 && minute > 0) break; // Stop at 5:00 PM
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Success Screen
  if (currentStep === 5 && appointmentBooked) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="text-center mb-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Appointment Booked Successfully!
              </h2>
              <p className="text-gray-600">
                Your appointment has been confirmed
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Appointment ID</p>
                  <p className="font-semibold text-lg">{appointmentBooked.appointmentId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-semibold text-lg capitalize">{appointmentBooked.status}</p>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">Doctor</p>
                <p className="font-semibold">{appointmentBooked.doctorName}</p>
                <p className="text-sm text-gray-600">{appointmentBooked.doctorSpecialization}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium">{formData.appointmentDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="font-medium">{formData.appointmentTime}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">Patient</p>
                <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                <p className="text-sm text-gray-600">{formData.patientEmail}</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                <strong>Next Steps:</strong> A confirmation email has been sent to {formData.patientEmail}. 
                Please arrive 15 minutes before your scheduled appointment time.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={resetForm}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Book Another Appointment
              </button>
              <button
                onClick={() => window.location.href = '/my-appointments'}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                View My Appointments
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <div className="flex items-center justify-center">
            {[
              { num: 1, label: 'Personal Info' },
              { num: 2, label: 'Select Doctor' },
              { num: 3, label: 'Date & Time' },
              { num: 4, label: 'Confirm' }
            ].map((step, index) => (
              <React.Fragment key={step.num}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      step.num <= currentStep
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {step.num}
                  </div>
                  <span className={`mt-2 text-sm font-medium ${
                    step.num <= currentStep ? 'text-blue-600' : 'text-gray-400'
                  }`}>
                    {step.label}
                  </span>
                </div>
                {index < 3 && (
                  <div className={`w-24 h-1 mx-2 mt-[-20px] ${
                    step.num < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Error and Success Messages */}
        <ErrorMessage message={error} onClose={() => setError('')} />
        <SuccessMessage message={success} onClose={() => setSuccess('')} />

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          {loading && <LoadingSpinner size="lg" message="Loading..." />}

          {!loading && (
            <>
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
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter first name"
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
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          name="patientEmail"
                          value={formData.patientEmail}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          name="patientPhone"
                          value={formData.patientPhone}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="+91 1234567890"
                        />
                      </div>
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
                        max={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender *
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Select Doctor */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    Select a Doctor
                  </h3>

                  {/* Filters */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Filter className="inline h-4 w-4 mr-1" />
                          Specialization
                        </label>
                        <select
                          name="specialization"
                          value={filters.specialization}
                          onChange={handleFilterChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">All Specializations</option>
                          {specializations.map(spec => (
                            <option key={spec} value={spec}>{spec}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Star className="inline h-4 w-4 mr-1" />
                          Minimum Rating
                        </label>
                        <select
                          name="minRating"
                          value={filters.minRating}
                          onChange={handleFilterChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="0">All Ratings</option>
                          <option value="4">4+ Stars</option>
                          <option value="4.5">4.5+ Stars</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Search className="inline h-4 w-4 mr-1" />
                          Search by Name
                        </label>
                        <input
                          type="text"
                          name="search"
                          value={filters.search}
                          onChange={handleFilterChange}
                          placeholder="Doctor name..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Doctors List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                    {filteredDoctors.length === 0 ? (
                      <div className="col-span-2 text-center py-8 text-gray-500">
                        No doctors found matching your criteria
                      </div>
                    ) : (
                      filteredDoctors.map(doctor => (
                        <div
                          key={doctor.doctorId}
                          onClick={() => handleDoctorSelect(doctor)}
                          className={`border rounded-lg p-4 cursor-pointer transition-all ${
                            selectedDoctor?.doctorId === doctor.doctorId
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-lg">
                                Dr. {doctor.firstName} {doctor.lastName}
                              </h4>
                              <p className="text-sm text-gray-600">{doctor.specialization}</p>
                            </div>
                            <div className="flex items-center bg-yellow-100 px-2 py-1 rounded">
                              <Star className="h-4 w-4 text-yellow-600 fill-current mr-1" />
                              <span className="text-sm font-medium">{doctor.rating || 'N/A'}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <User className="h-4 w-4 mr-2" />
                              <span>{doctor.experienceYears} years experience</span>
                            </div>
                            <div className="flex items-center">
                              <Phone className="h-4 w-4 mr-2" />
                              <span>{doctor.contactNumber}</span>
                            </div>
                            <div className="flex items-center">
                              <Mail className="h-4 w-4 mr-2" />
                              <span>{doctor.email}</span>
                            </div>
                          </div>

                          {doctor.acceptingNewPatients && (
                            <div className="mt-3 text-xs text-green-600 font-medium">
                              ✓ Accepting new patients
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: Date & Time */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    Select Date & Time
                  </h3>

                  {selectedDoctor && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                      <p className="text-sm font-medium text-blue-900">
                        Booking with: Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}
                      </p>
                      <p className="text-sm text-blue-700">{selectedDoctor.specialization}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Calendar className="inline h-4 w-4 mr-1" />
                        Appointment Date *
                      </label>
                      <input
                        type="date"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Clock className="inline h-4 w-4 mr-1" />
                        Appointment Time *
                      </label>
                      <select
                        name="appointmentTime"
                        value={formData.appointmentTime}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Appointment Type *
                    </label>
                    <select
                      name="appointmentType"
                      value={formData.appointmentType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="IN_PERSON">In-Person Visit</option>
                      <option value="VIDEO">Video Consultation</option>
                      <option value="PHONE">Phone Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reason for Visit *
                    </label>
                    <textarea
                      name="reasonForVisit"
                      value={formData.reasonForVisit}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      placeholder="Please describe your symptoms or reason for visit..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    Confirm Your Appointment
                  </h3>
                  
                  <div className="bg-gray-50 rounded-lg p-6 space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Patient Information</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Name</p>
                          <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Date of Birth</p>
                          <p className="font-medium">{formData.dateOfBirth}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="font-medium">{formData.patientEmail}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="font-medium">{formData.patientPhone}</p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-900 mb-3">Doctor Information</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Doctor</p>
                          <p className="font-medium">
                            Dr. {selectedDoctor?.firstName} {selectedDoctor?.lastName}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Specialization</p>
                          <p className="font-medium">{selectedDoctor?.specialization}</p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-900 mb-3">Appointment Details</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Date</p>
                          <p className="font-medium">{formData.appointmentDate}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Time</p>
                          <p className="font-medium">{formData.appointmentTime}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Type</p>
                          <p className="font-medium">{formData.appointmentType.replace('_', ' ')}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <p className="text-sm text-gray-600">Reason for Visit</p>
                        <p className="font-medium">{formData.reasonForVisit}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Please Note:</strong> Your appointment will be confirmed after verification. 
                      You will receive a confirmation email shortly.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    currentStep === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  }`}
                >
                  Previous
                </button>
                
                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors disabled:bg-gray-400"
                  >
                    {loading ? 'Booking...' : 'Confirm & Book Appointment'}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentNew;
