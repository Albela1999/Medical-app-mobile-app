# Frontend Components Deep Dive

**Document Version:** 1.0  
**Last Updated:** October 25, 2025  
**Framework:** React 18.3.1

---

## Table of Contents

1. [Component Architecture](#component-architecture)
2. [Patient App Components](#patient-app-components)
3. [Management App Components](#management-app-components)
4. [Shared Utilities](#shared-utilities)
5. [State Management](#state-management)
6. [Component Interactions](#component-interactions)

---

## Component Architecture

### React Component Hierarchy

```
App.js (Root)
├── Header.js (Navigation)
├── Routes
│   ├── Home.js
│   ├── PatientRegistration.js
│   ├── DoctorRegistration.js
│   ├── FacilityRegistration.js
│   ├── Dashboard.js
│   ├── IntegratedBookAppointment.js
│   ├── EnhancedMyAppointments.js
│   ├── DoctorAvailability.js
│   ├── VerifyEmail.js
│   └── VerificationEmailSent.js
└── Footer.js
```

---

## Patient App Components

### 1. App.js (Main Application)

**Purpose:** Root component with routing configuration

**File:** `patient-app/src/App.js`

**Code Structure:**
```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import PatientRegistration from './pages/PatientRegistration';
import IntegratedBookAppointment from './pages/IntegratedBookAppointment';
import MyAppointments from './pages/EnhancedMyAppointments';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register/patient" element={<PatientRegistration />} />
            <Route path="/register/doctor" element={<DoctorRegistration />} />
            <Route path="/register/facility" element={<FacilityRegistration />} />
            <Route path="/book" element={<IntegratedBookAppointment />} />
            <Route path="/appointments" element={<MyAppointments />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
```

**Key Features:**
- React Router v6 for client-side routing
- Tailwind CSS for styling (`min-h-screen`, `bg-gray-50`, `flex-col`)
- Sticky header and footer layout
- Main content area with flexible height

---

### 2. Header.js (Navigation Component)

**Purpose:** Top navigation bar with logo and menu

**File:** `patient-app/src/components/Header.js`

**Code:**
```javascript
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Calendar, User, Home } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-medical-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold text-medical-700">MedMeeasy</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="flex items-center text-gray-700 hover:text-medical-600">
              <Home className="w-5 h-5 mr-2" />
              Home
            </Link>
            <Link to="/book" className="flex items-center text-gray-700 hover:text-medical-600">
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Link>
            <Link to="/appointments" className="flex items-center text-gray-700 hover:text-medical-600">
              <User className="w-5 h-5 mr-2" />
              My Appointments
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="py-2 hover:bg-gray-100 px-4">Home</Link>
              <Link to="/book" className="py-2 hover:bg-gray-100 px-4">Book Appointment</Link>
              <Link to="/appointments" className="py-2 hover:bg-gray-100 px-4">My Appointments</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
```

**Features:**
- Responsive design (mobile hamburger menu)
- Lucide React icons
- Sticky positioning (`sticky top-0`)
- Active link highlighting
- Tailwind utility classes

**State Management:**
- `isMenuOpen`: Controls mobile menu visibility

---

### 3. PatientRegistration.js (Registration Form)

**Purpose:** Patient registration with ABDM/ABHA compliance

**File:** `patient-app/src/pages/PatientRegistration.js`

**Component Structure:**
```javascript
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { patientAPI } from '../utils/api';
import { validateEmail, validatePhone, validateAbhaId } from '../utils/formValidation';
import FormComponents from '../components/FormComponents';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ABDMIntegration from '../components/ABDMIntegration';

const PatientRegistration = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    
    // ABDM Compliance
    abhaId: '',
    abhaAddress: '',
    
    // Address
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    
    // Emergency Contact
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelationship: '',
    
    // Password
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!validateEmail(formData.email)) {
      setError('Invalid email format');
      return;
    }
    
    if (!validatePhone(formData.phoneNumber)) {
      setError('Invalid phone number (must be 10 digits)');
      return;
    }
    
    if (formData.abhaId && !validateAbhaId(formData.abhaId)) {
      setError('Invalid ABHA ID format (XX-XXXX-XXXX-XXXX)');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    try {
      setLoading(true);
      
      // API call
      const response = await patientAPI.register(formData);
      
      // Store patient info
      localStorage.setItem('patientId', response.patientId);
      localStorage.setItem('patientEmail', response.email);
      
      // Navigate to verification page
      navigate('/verification-sent', { 
        state: { email: formData.email } 
      });
      
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Registering patient..." />;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-3xl font-bold text-center text-medical-700 mb-8">
            Patient Registration
          </h2>
          
          {error && <ErrorMessage message={error} />}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information Section */}
            <div className="border-b pb-6">
              <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormComponents.Input
                  label="First Name *"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Input
                  label="Last Name *"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Input
                  label="Email *"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Input
                  label="Phone Number *"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="+91-XXXXXXXXXX"
                  required
                />
                <FormComponents.Input
                  label="Date of Birth *"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Select
                  label="Gender *"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  options={[
                    { value: '', label: 'Select Gender' },
                    { value: 'MALE', label: 'Male' },
                    { value: 'FEMALE', label: 'Female' },
                    { value: 'OTHER', label: 'Other' }
                  ]}
                  required
                />
                <FormComponents.Select
                  label="Blood Group"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  options={[
                    { value: '', label: 'Select Blood Group' },
                    { value: 'A_POSITIVE', label: 'A+' },
                    { value: 'A_NEGATIVE', label: 'A-' },
                    { value: 'B_POSITIVE', label: 'B+' },
                    { value: 'B_NEGATIVE', label: 'B-' },
                    { value: 'AB_POSITIVE', label: 'AB+' },
                    { value: 'AB_NEGATIVE', label: 'AB-' },
                    { value: 'O_POSITIVE', label: 'O+' },
                    { value: 'O_NEGATIVE', label: 'O-' }
                  ]}
                />
              </div>
            </div>
            
            {/* ABDM Section */}
            <ABDMIntegration
              abhaId={formData.abhaId}
              abhaAddress={formData.abhaAddress}
              onChange={handleChange}
            />
            
            {/* Address Section */}
            <div className="border-b pb-6">
              <h3 className="text-xl font-semibold mb-4">Address</h3>
              <div className="grid grid-cols-1 gap-4">
                <FormComponents.Input
                  label="Address Line 1 *"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Input
                  label="Address Line 2"
                  name="addressLine2"
                  value={formData.addressLine2}
                  onChange={handleChange}
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormComponents.Input
                    label="City *"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                  <FormComponents.Input
                    label="State *"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                  <FormComponents.Input
                    label="Postal Code *"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
            
            {/* Emergency Contact */}
            <div className="border-b pb-6">
              <h3 className="text-xl font-semibold mb-4">Emergency Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormComponents.Input
                  label="Name *"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Input
                  label="Phone *"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleChange}
                  required
                />
                <FormComponents.Input
                  label="Relationship *"
                  name="emergencyContactRelationship"
                  value={formData.emergencyContactRelationship}
                  onChange={handleChange}
                  placeholder="e.g., Spouse, Parent"
                  required
                />
              </div>
            </div>
            
            {/* Password Section */}
            <div className="pb-6">
              <h3 className="text-xl font-semibold mb-4">Create Password</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormComponents.Input
                  label="Password *"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />
                <FormComponents.Input
                  label="Confirm Password *"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-medical-600 text-white rounded-lg hover:bg-medical-700"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PatientRegistration;
```

**Key Features:**
- Multi-section form (Personal, ABDM, Address, Emergency, Password)
- Real-time validation
- ABDM integration component
- Responsive grid layout
- Error handling
- Loading states
- Navigation on success

**State Variables:**
- `formData`: All form fields
- `loading`: Submission state
- `error`: Error message display

**Flow:**
```
User fills form
    ↓
Validate inputs (client-side)
    ↓
POST /api/patients/register
    ↓
Store patientId in localStorage
    ↓
Navigate to /verification-sent
    ↓
Email verification workflow
```

---

### 4. IntegratedBookAppointment.js (Booking Component)

**Purpose:** Integrated appointment booking workflow

**File:** `patient-app/src/pages/IntegratedBookAppointment.js`

**Component Logic:**
```javascript
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctorAPI, appointmentAPI } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const IntegratedBookAppointment = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // Multi-step wizard
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Step 1: Specialization
  const [specializations, setSpecializations] = useState([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  
  // Step 2: Doctor
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  // Step 3: Date/Time
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  
  // Step 4: Details
  const [reasonForVisit, setReasonForVisit] = useState('');
  const [symptoms, setSymptoms] = useState('');
  
  // Load specializations on mount
  useEffect(() => {
    loadSpecializations();
  }, []);
  
  const loadSpecializations = async () => {
    try {
      const data = await doctorAPI.getSpecializations();
      setSpecializations(data);
    } catch (err) {
      setError('Failed to load specializations');
    }
  };
  
  // Load doctors when specialization selected
  useEffect(() => {
    if (selectedSpecialization) {
      loadDoctors(selectedSpecialization);
    }
  }, [selectedSpecialization]);
  
  const loadDoctors = async (specialization) => {
    try {
      setLoading(true);
      const data = await doctorAPI.getBySpecialization(specialization);
      setDoctors(data);
    } catch (err) {
      setError('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };
  
  // Load available slots when date selected
  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      loadAvailableSlots(selectedDoctor.doctorId, selectedDate);
    }
  }, [selectedDoctor, selectedDate]);
  
  const loadAvailableSlots = async (doctorId, date) => {
    try {
      setLoading(true);
      const data = await doctorAPI.getAvailability(doctorId, date);
      setAvailableSlots(data.availableSlots.filter(slot => slot.available));
    } catch (err) {
      setError('Failed to load time slots');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSubmit = async () => {
    try {
      setLoading(true);
      
      const patientId = localStorage.getItem('patientId');
      if (!patientId) {
        navigate('/register/patient');
        return;
      }
      
      const appointmentData = {
        patientId,
        doctorId: selectedDoctor.doctorId,
        appointmentDate: selectedDate,
        appointmentTime: selectedSlot.time,
        appointmentType: 'CONSULTATION',
        reasonForVisit,
        symptoms
      };
      
      const response = await appointmentAPI.book(appointmentData);
      
      // Navigate to appointments with success message
      navigate('/appointments', {
        state: { 
          message: 'Appointment booked successfully!',
          appointmentId: response.appointmentId
        }
      });
      
    } catch (err) {
      setError(err.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };
  
  // Render step-by-step UI
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          {/* Progress Indicator */}
          <div className="flex justify-between mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-1/4 h-2 rounded ${
                  step >= s ? 'bg-medical-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          
          {error && <ErrorMessage message={error} />}
          
          {/* Step 1: Select Specialization */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Specialization</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {specializations.map((spec) => (
                  <button
                    key={spec}
                    onClick={() => {
                      setSelectedSpecialization(spec);
                      setStep(2);
                    }}
                    className="p-4 border-2 rounded-lg hover:border-medical-600 hover:bg-medical-50"
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Step 2: Select Doctor */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Doctor</h2>
              {loading ? (
                <LoadingSpinner />
              ) : (
                <div className="space-y-4">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor.doctorId}
                      onClick={() => {
                        setSelectedDoctor(doctor);
                        setStep(3);
                      }}
                      className="p-4 border rounded-lg cursor-pointer hover:border-medical-600 hover:shadow-md"
                    >
                      <h3 className="font-semibold text-lg">
                        Dr. {doctor.firstName} {doctor.lastName}
                      </h3>
                      <p className="text-gray-600">{doctor.specialization}</p>
                      <p className="text-sm text-gray-500">{doctor.qualification}</p>
                      <p className="text-medical-600 font-semibold mt-2">
                        ₹{doctor.consultationFee}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <button
                onClick={() => setStep(1)}
                className="mt-4 text-medical-600 hover:underline"
              >
                ← Back
              </button>
            </div>
          )}
          
          {/* Step 3: Select Date/Time */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Date & Time</h2>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Select Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              
              {selectedDate && (
                <div>
                  <label className="block text-sm font-medium mb-2">Available Slots</label>
                  {loading ? (
                    <LoadingSpinner />
                  ) : (
                    <div className="grid grid-cols-4 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot.time}
                          onClick={() => {
                            setSelectedSlot(slot);
                            setStep(4);
                          }}
                          className="p-2 border rounded-lg hover:bg-medical-600 hover:text-white"
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <button
                onClick={() => setStep(2)}
                className="mt-4 text-medical-600 hover:underline"
              >
                ← Back
              </button>
            </div>
          )}
          
          {/* Step 4: Enter Details */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Appointment Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Reason for Visit</label>
                  <input
                    type="text"
                    value={reasonForVisit}
                    onChange={(e) => setReasonForVisit(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="e.g., Regular checkup"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Symptoms (optional)</label>
                  <textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="Describe your symptoms..."
                  />
                </div>
              </div>
              
              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => setStep(3)}
                  className="text-medical-600 hover:underline"
                >
                  ← Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-6 py-3 bg-medical-600 text-white rounded-lg hover:bg-medical-700 disabled:bg-gray-400"
                >
                  {loading ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IntegratedBookAppointment;
```

**Features:**
- **Multi-step wizard** (4 steps)
- **Progress indicator**
- **Dynamic data loading**
- **Real-time slot availability**
- **Responsive grid layouts**

**Workflow:**
```
Step 1: Choose Specialization
    ↓ (loads doctors)
Step 2: Choose Doctor
    ↓ (loads availability)
Step 3: Choose Date → Choose Time Slot
    ↓
Step 4: Enter Details → Confirm
    ↓
POST /api/appointments
    ↓
Navigate to /appointments
```

---

### 5. EnhancedMyAppointments.js (Appointments View)

**Purpose:** Display patient's appointment history

**Features:**
- **Tabs:** Upcoming, Past, Cancelled
- **Real-time status updates**
- **Cancel appointment** functionality
- **Print/Download** receipt

**Code Structure:**
```javascript
const EnhancedMyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming');
  
  useEffect(() => {
    loadAppointments();
  }, []);
  
  const loadAppointments = async () => {
    const patientId = localStorage.getItem('patientId');
    const data = await appointmentAPI.getPatientAppointments(patientId);
    setAppointments(data);
  };
  
  const handleCancelAppointment = async (appointmentId) => {
    const reason = prompt('Please enter cancellation reason:');
    if (reason) {
      await appointmentAPI.cancel(appointmentId, reason);
      loadAppointments(); // Refresh
    }
  };
  
  const filterAppointments = () => {
    const now = new Date();
    return appointments.filter(apt => {
      const aptDate = new Date(apt.appointmentDate);
      
      if (activeTab === 'upcoming') {
        return aptDate >= now && apt.appointmentStatus !== 'CANCELLED';
      } else if (activeTab === 'past') {
        return aptDate < now && apt.appointmentStatus === 'COMPLETED';
      } else {
        return apt.appointmentStatus === 'CANCELLED';
      }
    });
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        {['upcoming', 'past', 'cancelled'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-lg ${
              activeTab === tab ? 'bg-medical-600 text-white' : 'bg-gray-200'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Appointments List */}
      <div className="space-y-4">
        {filterAppointments().map(apt => (
          <div key={apt.appointmentId} className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between">
              <div>
                <h3 className="text-xl font-semibold">
                  Dr. {apt.doctor.firstName} {apt.doctor.lastName}
                </h3>
                <p className="text-gray-600">{apt.doctor.specialization}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {new Date(apt.appointmentDate).toLocaleDateString()} at {apt.appointmentTime}
                </p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
                  apt.appointmentStatus === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                  apt.appointmentStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {apt.appointmentStatus}
                </span>
              </div>
              
              <div className="text-right">
                <p className="text-2xl font-bold text-medical-600">
                  ₹{apt.consultationFee}
                </p>
                {activeTab === 'upcoming' && (
                  <button
                    onClick={() => handleCancelAppointment(apt.appointmentId)}
                    className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
```

---

## Shared Utilities

### 6. api.js (API Client)

**File:** `patient-app/src/utils/api.js`

**Structure:**
```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8081/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Extract data from ApiResponse wrapper
    if (response.data && response.data.success !== undefined) {
      return response.data.data ? { ...response, data: response.data.data } : response;
    }
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      
      if (status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = '/login';
      }
      
      return Promise.reject({
        message: data.message || error.message,
        status,
        errors: data.errors || []
      });
    }
    return Promise.reject({
      message: 'Unable to connect to server',
      status: 0
    });
  }
);

// Patient APIs
export const patientAPI = {
  register: async (patientData) => {
    const response = await apiClient.post('/patients/register', patientData);
    return response.data;
  },
  getById: async (patientId) => {
    const response = await apiClient.get(`/patients/${patientId}`);
    return response.data;
  },
  getByEmail: async (email) => {
    const response = await apiClient.get(`/patients/email/${email}`);
    return response.data;
  },
};

// Doctor APIs
export const doctorAPI = {
  getSpecializations: async () => {
    const response = await apiClient.get('/doctors/specializations');
    return response.data;
  },
  getBySpecialization: async (specialization) => {
    const response = await apiClient.get(`/doctors/specialization/${specialization}`);
    return response.data;
  },
  getAvailability: async (doctorId, date) => {
    const response = await apiClient.get(`/doctors/${doctorId}/availability?date=${date}`);
    return response.data;
  },
};

// Appointment APIs
export const appointmentAPI = {
  book: async (appointmentData) => {
    const response = await apiClient.post('/appointments', appointmentData);
    return response.data;
  },
  getPatientAppointments: async (patientId) => {
    const response = await apiClient.get(`/appointments/patient/${patientId}`);
    return response.data;
  },
  cancel: async (appointmentId, reason) => {
    const response = await apiClient.put(`/appointments/${appointmentId}/cancel`, { reason });
    return response.data;
  },
};

export default apiClient;
```

---

### 7. formValidation.js (Validation Utilities)

**File:** `patient-app/src/utils/formValidation.js`

```javascript
// Email validation
export const validateEmail = (email) => {
  const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return regex.test(email);
};

// Phone validation (India)
export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 10 || cleaned.length === 12;
};

// ABHA ID validation (XX-XXXX-XXXX-XXXX)
export const validateAbhaId = (abhaId) => {
  const regex = /^\d{2}-\d{4}-\d{4}-\d{4}$/;
  return regex.test(abhaId);
};

// Password strength
export const validatePassword = (password) => {
  return password.length >= 8;
};

// Postal code validation (India)
export const validatePostalCode = (postalCode) => {
  const regex = /^\d{6}$/;
  return regex.test(postalCode);
};
```

---

## Next Documents

- **05-BACKEND-SERVICES.md** - Backend service layer
- **06-INTEGRATION-FLOWS.md** - System integrations
- **07-SECURITY-COMPLIANCE.md** - Security details

---

**End of Document**
