import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, Activity, TrendingUp, Heart, MapPin, Star, ChevronRight, X, Search, Filter } from 'lucide-react';

const Dashboard = () => {
  const [selectedTab, setSelectedTab] = useState('doctors'); // 'doctors' or 'hospitals'
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showSlotSelection, setShowSlotSelection] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  
  // Filters for Find Doctors functionality
  const [filters, setFilters] = useState({
    location: '',
    specialty: '',
    doctorType: '',
    searchTerm: ''
  });

  // Mock data for previously visited doctors
  const visitedDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      hospital: 'City General Hospital',
      lastVisit: '15 Sep 2025',
      rating: 4.8,
      nextAvailable: 'Tomorrow 2:00 PM',
      image: '/api/placeholder/60/60',
      totalVisits: 3
    },
    {
      id: 2,
      name: 'Dr. Rajesh Kumar',
      specialty: 'General Medicine',
      hospital: 'Apollo Health Center',
      lastVisit: '28 Aug 2025',
      rating: 4.6,
      nextAvailable: 'Today 4:30 PM',
      image: '/api/placeholder/60/60',
      totalVisits: 5
    },
    {
      id: 3,
      name: 'Dr. Priya Sharma',
      specialty: 'Dermatology',
      hospital: 'Max Super Specialty',
      lastVisit: '10 Aug 2025',
      rating: 4.9,
      nextAvailable: 'Oct 7, 10:00 AM',
      image: '/api/placeholder/60/60',
      totalVisits: 2
    }
  ];

  // Mock data for previously visited hospitals
  const visitedHospitals = [
    {
      id: 1,
      name: 'City General Hospital',
      location: 'Mumbai, Maharashtra',
      lastVisit: '15 Sep 2025',
      rating: 4.5,
      totalVisits: 8,
      availableDoctors: 12,
      image: '/api/placeholder/80/60'
    },
    {
      id: 2,
      name: 'Apollo Health Center',
      location: 'Delhi, Delhi',
      lastVisit: '28 Aug 2025',
      rating: 4.7,
      totalVisits: 5,
      availableDoctors: 8,
      image: '/api/placeholder/80/60'
    },
    {
      id: 3,
      name: 'Max Super Specialty',
      location: 'Bangalore, Karnataka',
      lastVisit: '10 Aug 2025',
      rating: 4.6,
      totalVisits: 3,
      availableDoctors: 15,
      image: '/api/placeholder/80/60'
    }
  ];

  // Mock data for network doctors with availability
  const networkDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      hospital: 'City General Hospital',
      location: 'Mumbai, Maharashtra',
      doctorType: 'Allopathic',
      rating: 4.8,
      experience: '12 years',
      availableSlots: 8,
      image: '/api/placeholder/60/60',
      slots: ['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM', '4:00 PM'],
      fees: 500
    },
    {
      id: 2,
      name: 'Dr. Rajesh Kumar',
      specialty: 'General Medicine',
      hospital: 'Apollo Health Center',
      location: 'Delhi, Delhi',
      doctorType: 'Allopathic',
      rating: 4.6,
      experience: '15 years',
      availableSlots: 5,
      image: '/api/placeholder/60/60',
      slots: ['8:00 AM', '9:30 AM', '1:30 PM', '4:30 PM', '5:00 PM'],
      fees: 400
    },
    {
      id: 3,
      name: 'Dr. Priya Sharma',
      specialty: 'Dermatology',
      hospital: 'Max Super Specialty',
      location: 'Bangalore, Karnataka',
      doctorType: 'Homeopathic',
      rating: 4.9,
      experience: '10 years',
      availableSlots: 6,
      image: '/api/placeholder/60/60',
      slots: ['10:00 AM', '11:30 AM', '2:30 PM', '3:00 PM', '4:00 PM', '5:30 PM'],
      fees: 300
    },
    {
      id: 4,
      name: 'Dr. Amit Patel',
      specialty: 'Orthopedics',
      hospital: 'Fortis Hospital',
      location: 'Chennai, Tamil Nadu',
      doctorType: 'Allopathic',
      rating: 4.7,
      experience: '18 years',
      availableSlots: 4,
      image: '/api/placeholder/60/60',
      slots: ['9:00 AM', '11:00 AM', '3:00 PM', '4:30 PM'],
      fees: 600
    },
    {
      id: 5,
      name: 'Dr. Sunita Reddy',
      specialty: 'Pediatrics',
      hospital: 'City General Hospital',
      location: 'Mumbai, Maharashtra',
      doctorType: 'Ayurvedic',
      rating: 4.5,
      experience: '8 years',
      availableSlots: 7,
      image: '/api/placeholder/60/60',
      slots: ['8:30 AM', '10:00 AM', '11:30 AM', '2:00 PM', '3:30 PM', '4:00 PM', '5:00 PM'],
      fees: 350
    }
  ];

  // Filter options
  const specialties = ['All Specialties', 'Cardiology', 'General Medicine', 'Dermatology', 'Orthopedics', 'Pediatrics'];
  const doctorTypes = ['All Types', 'Allopathic', 'Ayurvedic', 'Homeopathic'];
  const locations = ['All Locations', 'Mumbai, Maharashtra', 'Delhi, Delhi', 'Bangalore, Karnataka', 'Chennai, Tamil Nadu'];

  // Mock data for upcoming appointments (using state)
  const [upcomingAppointments, setUpcomingAppointments] = useState([
    {
      id: 1,
      doctorName: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      hospital: 'City General Hospital',
      date: 'Tomorrow',
      time: '2:00 PM',
      type: 'Follow-up',
      status: 'confirmed'
    },
    {
      id: 2,
      doctorName: 'Dr. Rajesh Kumar',
      specialty: 'General Medicine',
      hospital: 'Apollo Health Center',
      date: 'Today',
      time: '4:30 PM',
      type: 'Consultation',
      status: 'confirmed'
    },
    {
      id: 3,
      doctorName: 'Dr. Amit Patel',
      specialty: 'Orthopedics',
      hospital: 'Fortis Hospital',
      date: 'Oct 8, 2025',
      time: '11:00 AM',
      type: 'Check-up',
      status: 'pending'
    }
  ]);

  // Filter doctors based on search criteria
  const filteredDoctors = networkDoctors.filter(doctor => {
    return (
      (filters.specialty === '' || filters.specialty === 'All Specialties' || doctor.specialty === filters.specialty) &&
      (filters.doctorType === '' || filters.doctorType === 'All Types' || doctor.doctorType === filters.doctorType) &&
      (filters.location === '' || filters.location === 'All Locations' || doctor.location === filters.location) &&
      (filters.searchTerm === '' || doctor.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) || 
       doctor.specialty.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
       doctor.hospital.toLowerCase().includes(filters.searchTerm.toLowerCase()))
    );
  });

  // Booking functions
  const handleBookAppointment = () => {
    setShowBookingModal(true);
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setShowSlotSelection(true);
  };

  const handleSlotSelect = (slot) => {
    // Create new appointment
    const newAppointment = {
      id: upcomingAppointments.length + 1,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      hospital: selectedDoctor.hospital,
      date: 'Today',
      time: slot,
      type: 'Consultation',
      status: 'confirmed'
    };

    // Update appointments list
    setUpcomingAppointments([newAppointment, ...upcomingAppointments]);
    
    // Show confirmation
    setBookingConfirmed(true);
    setShowSlotSelection(false);
    
    // Reset after showing confirmation
    setTimeout(() => {
      setBookingConfirmed(false);
      setShowBookingModal(false);
      setSelectedDoctor(null);
    }, 2000);
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setSelectedDoctor(null);
    setShowSlotSelection(false);
    setBookingConfirmed(false);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Here's what's happening with your healthcare today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Next Appointment</p>
                <p className="text-2xl font-bold text-gray-900">Tomorrow</p>
                <p className="text-sm text-gray-500">Dr. Smith at 2:00 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Health Score</p>
                <p className="text-2xl font-bold text-gray-900">8.5/10</p>
                <p className="text-sm text-green-600">Excellent</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Available Slots</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
                <p className="text-sm text-gray-500">Today</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button
            onClick={handleBookAppointment}
            className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white p-6 rounded-lg shadow-sm transition-all duration-200 transform hover:scale-105 text-left w-full"
          >
            <Calendar className="h-8 w-8 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Book Appointment</h3>
            <p className="text-sm opacity-90">Find doctors & schedule your visit</p>
          </button>

          <Link
            to="/appointments"
            className="bg-white hover:bg-gray-50 border border-gray-200 p-6 rounded-lg shadow-sm transition-colors"
          >
            <Clock className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2 text-gray-900">My Appointments</h3>
            <p className="text-sm text-gray-600">View and manage appointments</p>
          </Link>

          <Link
            to="/doctors"
            className="bg-white hover:bg-gray-50 border border-gray-200 p-6 rounded-lg shadow-sm transition-colors"
          >
            <Users className="h-8 w-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2 text-gray-900">Find Doctors</h3>
            <p className="text-sm text-gray-600">Search available doctors</p>
          </Link>

          <Link
            to="/health-records"
            className="bg-white hover:bg-gray-50 border border-gray-200 p-6 rounded-lg shadow-sm transition-colors"
          >
            <Heart className="h-8 w-8 text-red-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2 text-gray-900">Health Records</h3>
            <p className="text-sm text-gray-600">Access your records</p>
          </Link>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Previously Visited */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Previously Visited</h2>
                
                {/* Tab Navigation */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => setSelectedTab('doctors')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedTab === 'doctors'
                        ? 'bg-teal-100 text-teal-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Doctors
                  </button>
                  <button
                    onClick={() => setSelectedTab('hospitals')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedTab === 'hospitals'
                        ? 'bg-teal-100 text-teal-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Hospitals
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {selectedTab === 'doctors' ? (
                  <div className="space-y-4">
                    {visitedDoctors.map((doctor) => (
                      <div key={doctor.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-4">
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h3 className="font-medium text-gray-900">{doctor.name}</h3>
                            <p className="text-sm text-gray-600">{doctor.specialty}</p>
                            <p className="text-xs text-gray-500">{doctor.hospital}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1 mb-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600">{doctor.rating}</span>
                          </div>
                          <p className="text-xs text-gray-500">Last visit: {doctor.lastVisit}</p>
                          <p className="text-xs text-green-600">{doctor.nextAvailable}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {visitedHospitals.map((hospital) => (
                      <div key={hospital.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-4">
                          <img
                            src={hospital.image}
                            alt={hospital.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <h3 className="font-medium text-gray-900">{hospital.name}</h3>
                            <div className="flex items-center space-x-1 text-sm text-gray-600">
                              <MapPin className="h-3 w-3" />
                              <span>{hospital.location}</span>
                            </div>
                            <p className="text-xs text-gray-500">{hospital.availableDoctors} doctors available</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1 mb-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600">{hospital.rating}</span>
                          </div>
                          <p className="text-xs text-gray-500">Last visit: {hospital.lastVisit}</p>
                          <p className="text-xs text-blue-600">{hospital.totalVisits} visits</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Upcoming Appointments */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Appointments</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="border-l-4 border-teal-500 pl-4 py-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">{appointment.doctorName}</h3>
                          <p className="text-sm text-gray-600">{appointment.specialty}</p>
                          <p className="text-xs text-gray-500">{appointment.hospital}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          appointment.status === 'confirmed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{appointment.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{appointment.time}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{appointment.type}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <Link
                    to="/appointments"
                    className="block text-center bg-teal-50 hover:bg-teal-100 text-teal-700 font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    View All Appointments
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Book Appointment Modal with Find Doctors */}
        {showBookingModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  {bookingConfirmed ? 'Appointment Confirmed!' : 
                   showSlotSelection ? `Select Time Slot - ${selectedDoctor?.name}` : 
                   'Book Appointment - Find Doctors'}
                </h2>
                <button
                  onClick={closeBookingModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-6">
                {bookingConfirmed ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Appointment Booked Successfully!</h3>
                    <p className="text-gray-600">Your appointment with {selectedDoctor?.name} has been confirmed for today.</p>
                  </div>
                ) : showSlotSelection ? (
                  <div>
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src={selectedDoctor?.image}
                          alt={selectedDoctor?.name}
                          className="w-20 h-20 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900">{selectedDoctor?.name}</h3>
                          <p className="text-gray-600">{selectedDoctor?.specialty}</p>
                          <p className="text-sm text-gray-500">{selectedDoctor?.hospital} • {selectedDoctor?.location}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600">{selectedDoctor?.rating}</span>
                            </div>
                            <span className="text-sm text-gray-500">• {selectedDoctor?.experience}</span>
                            <span className="text-sm text-green-600">• ₹{selectedDoctor?.fees}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-4">Available Slots for Today:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {selectedDoctor?.slots.map((slot, index) => (
                        <button
                          key={index}
                          onClick={() => handleSlotSelect(slot)}
                          className="p-3 border border-gray-300 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors text-center font-medium"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => setShowSlotSelection(false)}
                        className="text-teal-600 hover:text-teal-700 flex items-center space-x-1"
                      >
                        <ChevronRight className="h-4 w-4 rotate-180" />
                        <span>Back to Doctors</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    {/* Filters Section */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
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

                    {/* Doctors List */}
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {filteredDoctors.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                          <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p>No doctors found matching your criteria.</p>
                          <p className="text-sm">Try adjusting your filters.</p>
                        </div>
                      ) : (
                        filteredDoctors.map((doctor) => (
                          <div key={doctor.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div className="flex items-center space-x-4">
                              <img
                                src={doctor.image}
                                alt={doctor.name}
                                className="w-16 h-16 rounded-full object-cover"
                              />
                              <div>
                                <h3 className="text-lg font-medium text-gray-900">{doctor.name}</h3>
                                <p className="text-gray-600">{doctor.specialty} • {doctor.doctorType}</p>
                                <p className="text-sm text-gray-500">{doctor.hospital}</p>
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
                              <p className="text-lg font-semibold text-gray-900">{doctor.availableSlots}</p>
                              <p className="text-sm text-gray-500 mb-3">slots available</p>
                              <button
                                onClick={() => handleDoctorSelect(doctor)}
                                className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg transition-colors font-medium"
                              >
                                Book Now
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;