import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calendar, Clock, User, MapPin, Phone, Mail, CheckCircle, UserPlus, LogIn, Building, Stethoscope, Filter, Search, Star, Eye, EyeOff, X, Users, CreditCard } from 'lucide-react';
import ABDMIntegration from '../components/ABDMIntegration';
import OnlinePayment from '../components/OnlinePayment';
import NearbyFacilitiesMap from '../components/NearbyFacilitiesMap';

const IntegratedBookAppointment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userType, setUserType] = useState(null); // 'new' or 'existing' or null
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('selection'); // 'selection', 'find-doctors', 'slot-booking'
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showPaymentMethodSelection, setShowPaymentMethodSelection] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null); // 'hospital' or 'online'
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);

  const [userLocation, setUserLocation] = useState(null);
const [radius, setRadius] = useState(5); // km
  
  // Filters for Find Doctors functionality
  const [filters, setFilters] = useState({
    location: '',
    specialty: '',
    doctorType: '',
    searchTerm: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  // Network doctors with comprehensive data for filtering
const [networkDoctors, setNetworkDoctors] = useState([]);

useEffect(() => {
  fetchDoctors();
}, []);

const fetchDoctors = async () => {
  try {
    const response = await fetch("http://localhost:8080/api/doctors");
    const data = await response.json();

    console.log("API DATA:", data);

    const doctorsArray = Array.isArray(data) ? data : [];

    const today = new Date().toISOString().split("T")[0]; // ✅ YYYY-MM-DD

    const formatted = await Promise.all(
      doctorsArray.map(async (doc) => {
        const doctorId = doc.doctor_uuid;

        let slots = [];

        try {
          const slotRes = await fetch(
            `http://localhost:8080/api/clinic/appointments/available-slots?doctorId=${doctorId}&date=${today}`
          );

          // ✅ HANDLE 400 / ERROR RESPONSE
          if (slotRes.ok) {
            const result = await slotRes.json();
            slots = Array.isArray(result) ? result : [];
          } else {
            console.error(
              `Slot API failed for ${doctorId}:`,
              await slotRes.text()
            );
            slots = [];
          }

          console.log(`Slots for ${doctorId}:`, slots);

        } catch (err) {
          console.error("Slot fetch error:", err);
          slots = [];
        }

        return {
          id: doctorId,

          name: `${doc.first_name} ${doc.last_name}`,

          specialty: doc.specialty || "General",

          doctorType: "Consultant",

          experience: doc.experience_years
            ? `${doc.experience_years} years`
            : "N/A",

          rating: doc.rating || 4.5,

          hospital: doc.department || "Hospital",

          location: doc.clinic?.city && doc.clinic?.state
  ? `${doc.clinic.city}, ${doc.clinic.state}`
  : "Unknown",

latitude: doc.clinic?.latitude,
longitude: doc.clinic?.longitude,

          fees: doc.consultation_fee || 500,

          image: "/api/placeholder/150/150",

          // ✅ FINAL SAFE SLOT HANDLING
          availableSlots: slots.length,
          slots: slots,
        };
      })
    );

    console.log("FINAL DOCTORS WITH SLOTS:", formatted);

    setNetworkDoctors(formatted);

  } catch (error) {
    console.error("Error fetching doctors:", error);
    setNetworkDoctors([]);
  }
};

  const specialties = [
    'All Specialties', 'General Medicine', 'Cardiology', 'Dermatology', 'Neurology',
    'Orthopedics', 'Pediatrics', 'Psychiatry', 'Radiology', 'Gynecology'
  ];

  const doctorTypes = ['All Types', 'Consultant', 'General Practitioner', 'Specialist'];
  const locations = ['All Locations', 'Mumbai, Maharashtra', 'Delhi, Delhi', 'Bangalore, Karnataka', 'Chennai, Tamil Nadu'];

  // Check login state from localStorage on component mount
  useEffect(() => {
    const loginState = localStorage.getItem('isLoggedIn');
    if (loginState === 'true') {
      setIsLoggedIn(true);
      setCurrentView('find-doctors'); // Skip selection and go directly to find doctors
    }
  }, []);

  // Handle doctor data passed from DoctorAvailability page
  useEffect(() => {
    if (location.state && location.state.selectedDoctor && location.state.fromDoctorList) {
      const doctorFromList = location.state.selectedDoctor;
      
      // Convert the doctor data from DoctorAvailability format to IntegratedBookAppointment format
      const todayDate = new Date().toISOString().split('T')[0];
      const todaySlots = doctorFromList.availability ? doctorFromList.availability[todayDate] || [] : [];
      
      const convertedDoctor = {
        id: doctorFromList.id,
        name: doctorFromList.name,
        specialty: doctorFromList.specialty,
        doctorType: 'Consultant', // Default type
        experience: doctorFromList.experience,
        rating: doctorFromList.rating,
        hospital: 'City General Hospital', // Default hospital
        location: doctorFromList.location || 'Mumbai, Maharashtra',
        availableSlots: todaySlots.length,
        fees: 500, // Default fee
        image: doctorFromList.image,
        slots: todaySlots.length > 0 ? todaySlots : ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM'] // Fallback slots if none available today
      };
      
      setSelectedDoctor(convertedDoctor);
      
      // Check if user is logged in to determine the flow
      const loginState = localStorage.getItem('isLoggedIn');
      if (loginState === 'true') {
        setIsLoggedIn(true);
        setCurrentView('slot-booking'); // Go directly to slot booking if already logged in
      } else {
        setCurrentView('selection'); // Show login/register selection if not logged in
      }
    }
  }, [location.state]);

  // 👇 ADD HERE (above filter logic)
const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;

  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};

// Filter doctors based on search criteria
const filteredDoctors = networkDoctors.filter((doctor) => {

  const matchesSearch = filters.searchTerm === '' || 
    doctor.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
    doctor.hospital.toLowerCase().includes(filters.searchTerm.toLowerCase());

  const matchesSpecialty = filters.specialty === '' || 
    filters.specialty === 'All Specialties' || 
    doctor.specialty === filters.specialty;

  const matchesDoctorType = filters.doctorType === '' || 
    filters.doctorType === 'All Types' || 
    doctor.doctorType === filters.doctorType;

  const matchesLocation = filters.location === '' || 
    filters.location === 'All Locations' || 
    doctor.location?.toLowerCase().includes(filters.location.toLowerCase());

  // 🔥 distance filter
  let withinRadius = true;

  if (userLocation && doctor.latitude && doctor.longitude) {
    const distance = getDistance(
      userLocation.lat,
      userLocation.lng,
      doctor.latitude,
      doctor.longitude
    );

    withinRadius = distance <= radius;
  }

  return matchesSearch && matchesSpecialty && matchesDoctorType && matchesLocation && withinRadius;
});

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleFacilitySelect = (facility) => {
    setSelectedFacility(facility);
    // Auto-filter doctors by this facility/location
    setFilters(prev => ({
      ...prev,
      location: `${facility.city}, ${facility.state}`
    }));
  };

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
      
      // If there's a pre-selected doctor from Find Doctors, go to slot booking
      if (selectedDoctor) {
        setCurrentView('slot-booking');
      } else {
        setCurrentView('find-doctors');
      }
    }
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('slot-booking');
  };

  const handleSlotSelect = async (slot) => {
  setSelectedSlot(slot);

  try {
    await fetch("http://localhost:8080/api/clinic/appointments/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
     body: JSON.stringify({
  doctorId: selectedDoctor.id,
  patientId: "3376f095-11cd-4f61-bfe0-5ed0113fb08c", // Ganesh",
  appointmentDate: new Date().toISOString().split("T")[0], // ✅ ADD THIS LINE
  appointmentTime: slot,
}),
    });

    // 🔥 REFRESH DATA
    await fetchDoctors();

  } catch (error) {
    console.error("Booking failed", error);
  }

  setShowPaymentMethodSelection(true);
};

  const handlePaymentMethodSelect = (method) => {
    setSelectedPaymentMethod(method);
    setShowPaymentMethodSelection(false);
    
    if (method === 'hospital') {
      // Direct booking confirmation for hospital payment
      setBookingConfirmed(true);
    } else if (method === 'online') {
      // Show online payment modal
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = (details) => {
    setPaymentDetails(details);
    setPaymentCompleted(true);
    setShowPayment(false);
    setBookingConfirmed(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // User Selection View (for new/existing users)
  if (currentView === 'selection' && !isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-12 px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-teal-500 to-blue-600 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Calendar className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Appointment</h1>
            <p className="text-gray-600">Find doctors and schedule your visit</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              Are you a new or existing user?
            </h2>
            
            <div className="space-y-4">
              <button
                onClick={() => navigate('/register/patient')}
                className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2 font-medium"
              >
                <UserPlus className="h-5 w-5" />
                <span>New User - Register</span>
              </button>
              
              <button
                onClick={() => setUserType('existing')}
                className="w-full bg-white hover:bg-gray-50 text-gray-700 py-4 px-6 rounded-lg border-2 border-gray-300 hover:border-teal-500 transition-colors flex items-center justify-center space-x-2 font-medium"
              >
                <LogIn className="h-5 w-5" />
                <span>Existing User - Login</span>
              </button>
            </div>
          </div>
        </div>

        {/* Existing User Login */}
        {userType === 'existing' && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Sign In</h2>
                <button
                  onClick={() => setUserType(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <form onSubmit={handleLogin} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={loginData.password}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Sign In
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Find Doctors View (integrated with booking)
  if (currentView === 'find-doctors') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Appointment</h1>
            <p className="text-gray-600">Find doctors and schedule your visit</p>
          </div>

          {/* Filters Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Find Your Doctor
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Doctor, specialty, hospital..."
                    value={filters.searchTerm}
                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* Specialty */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
                <select
                  value={filters.specialty}
                  onChange={(e) => handleFilterChange('specialty', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  {specialties.map(specialty => (
                    <option key={specialty} value={specialty === 'All Specialties' ? '' : specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Doctor Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Type</label>
                <select
                  value={filters.doctorType}
                  onChange={(e) => handleFilterChange('doctorType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  {doctorTypes.map(type => (
                    <option key={type} value={type === 'All Types' ? '' : type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  {locations.map(location => (
                    <option key={location} value={location === 'All Locations' ? '' : location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredDoctors.length} doctor(s) • {filteredDoctors.reduce((sum, doctor) => sum + doctor.availableSlots, 0)} total slots available
            </div>
          </div>

          {/* Map and Doctors List Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Nearby Facilities Map */}
            <div className="lg:sticky lg:top-4" style={{ height: '700px' }}>
             <NearbyFacilitiesMap 
  onFacilitySelect={handleFacilitySelect}
  onUserLocation={(loc) => setUserLocation(loc)}
/>
            </div>

            {/* Doctors List */}
            <div className="space-y-4">
              {filteredDoctors.length === 0 ? (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                  <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">No doctors found</h3>
                  <p className="text-gray-500">Try adjusting your search filters to find available doctors.</p>
                </div>
              ) : (
                filteredDoctors.map((doctor) => (
                  <div key={doctor.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="w-20 h-20 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                          <p className="text-teal-600 font-medium">{doctor.specialty} • {doctor.doctorType}</p>
                          <p className="text-gray-600">{doctor.hospital}</p>
                          <p className="text-sm text-gray-500">{doctor.location}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600">{doctor.rating}</span>
                            </div>
                            <span className="text-sm text-gray-500">• {doctor.experience}</span>
                            <span className="text-sm text-green-600">• ₹{doctor.fees}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">{doctor.availableSlots}</p>
                        <p className="text-sm text-gray-500 mb-4">slots available</p>
                       <button
  onClick={() => handleDoctorSelect(doctor)}
  disabled={doctor.availableSlots === 0}
  className="bg-gradient-to-r from-teal-500 to-blue-600 disabled:opacity-50 text-white px-6 py-2 rounded-lg"
>
  Book Now
</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slot Booking View
  if (currentView === 'slot-booking' && selectedDoctor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Select Time Slot</h1>
            <p className="text-gray-600">Choose your preferred appointment time</p>
          </div>

          {/* Doctor Details */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="w-20 h-20 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">{selectedDoctor.name}</h3>
                <p className="text-teal-600 font-medium">{selectedDoctor.specialty}</p>
                <p className="text-gray-600">{selectedDoctor.hospital} • {selectedDoctor.location}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{selectedDoctor.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">• {selectedDoctor.experience}</span>
                  <span className="text-sm text-green-600">• ₹{selectedDoctor.fees}</span>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('find-doctors')}
                className="text-teal-600 hover:text-teal-700 font-medium"
              >
                ← Back to Doctors
              </button>
            </div>
          </div>

          {/* Available Slots */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4">Available Slots for Today:</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
             {(Array.isArray(selectedDoctor.slots) ? selectedDoctor.slots : []).map((slot, index) => (
                <button
                  key={index}
                  onClick={() => handleSlotSelect(slot)}
                  className="p-3 border-2 border-gray-300 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors text-center font-medium"
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Method Selection Modal */}
        {showPaymentMethodSelection && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Choose Payment Method</h2>
                <button
                  onClick={() => setShowPaymentMethodSelection(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Appointment Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Doctor:</span>
                      <span className="font-medium">{selectedDoctor.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">Today</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{selectedSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Consultation Fee:</span>
                      <span className="font-medium">₹{selectedDoctor.fees}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">How would you like to pay?</h4>
                  
                  {/* Payment at Hospital Option */}
                  <button
                    onClick={() => handlePaymentMethodSelect('hospital')}
                    className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Building className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">Pay at Hospital</h5>
                          <p className="text-sm text-gray-600">Pay directly at the hospital during your visit</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-green-600 font-medium">Free Booking</span>
                      </div>
                    </div>
                  </button>

                  {/* Online Payment Option */}
                  <button
                    onClick={() => handlePaymentMethodSelect('online')}
                    className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">Pay Online</h5>
                          <p className="text-sm text-gray-600">Pay securely using UPI, Card, or Net Banking</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-gray-900">₹{selectedDoctor.fees}</span>
                      </div>
                    </div>
                  </button>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowPaymentMethodSelection(false);
                      setSelectedSlot(null);
                    }}
                    className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                  >
                    ← Back to Time Slots
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {showPayment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Confirm Appointment</h2>
                <button
                  onClick={() => setShowPayment(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Appointment Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Doctor:</span>
                      <span className="font-medium">{selectedDoctor.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">Today</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{selectedSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Consultation Fee:</span>
                      <span className="font-medium">₹{selectedDoctor.fees}</span>
                    </div>
                  </div>
                </div>
                
                <OnlinePayment
                  appointmentDetails={{
                    doctorName: selectedDoctor.name,
                    hospitalName: selectedDoctor.hospital,
                    date: new Date().toISOString(),
                    time: selectedSlot,
                    fees: selectedDoctor.fees
                  }}
                  onPaymentSuccess={handlePaymentSuccess}
                  onBack={() => setShowPayment(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Booking Confirmation */}
        {bookingConfirmed && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full text-center p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Appointment Confirmed!</h2>
              <p className="text-gray-600 mb-6">
                Your appointment with {selectedDoctor.name} has been booked for today at {selectedSlot}.
                {selectedPaymentMethod === 'hospital' && (
                  <span className="block mt-2 text-sm text-blue-600 font-medium">
                    💳 Payment: Pay ₹{selectedDoctor.fees} at the hospital during your visit.
                  </span>
                )}
                {selectedPaymentMethod === 'online' && paymentDetails && (
                  <span className="block mt-2 text-sm text-green-600 font-medium">
                    ✅ Payment: ₹{selectedDoctor.fees} paid online successfully.
                  </span>
                )}
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/appointments')}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  View My Appointments
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default IntegratedBookAppointment;