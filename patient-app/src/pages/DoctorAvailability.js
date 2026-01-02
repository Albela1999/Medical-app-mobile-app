import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, Calendar, User, Clock, Users, CheckCircle, AlertCircle } from 'lucide-react';

const specialties = [
  'All Specialties',
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology'
];

const mockDoctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'General Medicine',
    rating: 4.8,
    reviews: 156,
    experience: '12 years',
    location: 'Main Building, Room 205',
    phone: '(555) 123-4567',
    image: '/api/placeholder/80/80',
    bio: 'Specializes in preventive care and chronic disease management.',
    education: 'MD from Harvard Medical School',
    availability: {
      '2025-09-26': ['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM'],
      '2025-09-27': ['9:30 AM', '11:00 AM', '2:30 PM'],
      '2025-09-28': ['10:00 AM', '11:30 AM', '1:00 PM', '4:00 PM'],
    }
  },
  {
    id: 2,
    name: 'Dr. Michael Lee',
    specialty: 'Cardiology',
    rating: 4.9,
    reviews: 203,
    experience: '15 years',
    location: 'Cardiology Wing, Room 104',
    phone: '(555) 234-5678',
    image: '/api/placeholder/80/80',
    bio: 'Expert in interventional cardiology and heart disease prevention.',
    education: 'MD from Johns Hopkins University',
    availability: {
      '2025-09-26': ['8:00 AM', '9:30 AM', '1:30 PM'],
      '2025-09-27': ['8:30 AM', '10:00 AM', '2:00 PM', '3:30 PM'],
      '2025-09-28': ['9:00 AM', '1:00 PM', '2:30 PM'],
    }
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    specialty: 'Dermatology',
    rating: 4.7,
    reviews: 98,
    experience: '8 years',
    location: 'Dermatology Center, Room 301',
    phone: '(555) 345-6789',
    image: '/api/placeholder/80/80',
    bio: 'Specialist in skin disorders and cosmetic dermatology.',
    education: 'MD from Stanford University',
    availability: {
      '2025-09-26': ['10:00 AM', '11:30 AM', '3:00 PM'],
      '2025-09-27': ['9:00 AM', '12:00 PM', '4:00 PM'],
      '2025-09-28': ['8:30 AM', '2:00 PM', '3:30 PM'],
    }
  }
];

const DoctorAvailability = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setDoctors(mockDoctors);
    setFilteredDoctors(mockDoctors);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let filtered = doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialty = selectedSpecialty === '' || selectedSpecialty === 'All Specialties' || doctor.specialty === selectedSpecialty;
      const matchesDate = selectedDate === '' || doctor.availability[selectedDate];
      return matchesSearch && matchesSpecialty && matchesDate;
    });
    setFilteredDoctors(filtered);
  }, [searchTerm, selectedSpecialty, selectedDate, doctors]);

  const handleBookAppointment = (doctorId, date, time) => {
    alert(`Booked appointment with doctor ${doctorId} on ${date} at ${time}`);
  };

  const handleGeneralBookAppointment = (doctor) => {
    // Navigate to the book appointment page with the selected doctor
    navigate('/book', { 
      state: { 
        selectedDoctor: doctor,
        fromDoctorList: true 
      } 
    });
  };

  // Calculate daily availability statistics
  const getTodayAvailabilityStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const calculateStats = (date) => {
      let totalSlots = 0;
      let availableSlots = 0;
      let doctorsWithSlots = 0;
      
      filteredDoctors.forEach(doctor => {
        if (doctor.availability[date]) {
          totalSlots += doctor.availability[date].length;
          availableSlots += doctor.availability[date].length;
          doctorsWithSlots++;
        }
      });
      
      return { totalSlots, availableSlots, doctorsWithSlots };
    };
    
    return {
      today: calculateStats(today),
      tomorrow: calculateStats(tomorrow),
      selectedDate: selectedDate ? calculateStats(selectedDate) : null
    };
  };

  const availabilityStats = getTodayAvailabilityStats();

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-medical-600 mb-2">Find Available Doctors</h1>
        <p className="text-lg text-gray-600">Search for healthcare professionals and check their real-time availability</p>
      </div>

      {/* Daily Availability Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Today's Availability */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-green-800">Today's Availability</h3>
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-green-700">Available Slots:</span>
              <span className="font-bold text-green-800">{availabilityStats.today.availableSlots}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-700">Doctors Available:</span>
              <span className="font-bold text-green-800">{availabilityStats.today.doctorsWithSlots}</span>
            </div>
            <div className="text-sm text-green-600 mt-2">
              {availabilityStats.today.availableSlots > 0 ? 'Book now for same-day appointment' : 'No slots available today'}
            </div>
          </div>
        </div>

        {/* Tomorrow's Availability */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-blue-800">Tomorrow's Availability</h3>
            <Clock className="h-6 w-6 text-blue-600" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-700">Available Slots:</span>
              <span className="font-bold text-blue-800">{availabilityStats.tomorrow.availableSlots}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-700">Doctors Available:</span>
              <span className="font-bold text-blue-800">{availabilityStats.tomorrow.doctorsWithSlots}</span>
            </div>
            <div className="text-sm text-blue-600 mt-2">
              Plan ahead for better availability
            </div>
          </div>
        </div>

        {/* Selected Date Availability (if different from today/tomorrow) */}
        {selectedDate && selectedDate !== new Date().toISOString().split('T')[0] && 
         selectedDate !== new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0] && (
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-purple-800">Selected Date</h3>
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-purple-700">Available Slots:</span>
                <span className="font-bold text-purple-800">{availabilityStats.selectedDate?.availableSlots || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-700">Doctors Available:</span>
                <span className="font-bold text-purple-800">{availabilityStats.selectedDate?.doctorsWithSlots || 0}</span>
              </div>
              <div className="text-sm text-purple-600 mt-2">
                {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
        )}

        {/* Total Doctors Card (when no selected date or as third card) */}
        {(!selectedDate || selectedDate === new Date().toISOString().split('T')[0] || 
          selectedDate === new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]) && (
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Total Network</h3>
              <Users className="h-6 w-6 text-gray-600" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Total Doctors:</span>
                <span className="font-bold text-gray-800">{filteredDoctors.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Specialties:</span>
                <span className="font-bold text-gray-800">{new Set(filteredDoctors.map(d => d.specialty)).size}</span>
              </div>
              <div className="text-sm text-gray-600 mt-2">
                Quality healthcare professionals
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search doctors or specialties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
            />
          </div>
          {/* Specialty Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent appearance-none"
            >
              {specialties.map((specialty) => (
                <option key={specialty} value={specialty}>{specialty}</option>
              ))}
            </select>
          </div>
          {/* Date Filter */}
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      {/* Results Count with Availability Info */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            {isLoading ? 'Loading...' : `${filteredDoctors.length} doctor${filteredDoctors.length !== 1 ? 's' : ''} found`}
          </p>
          {!isLoading && selectedDate && (
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-green-700">
                  {availabilityStats.selectedDate?.doctorsWithSlots || 0} with slots
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4 text-blue-600" />
                <span className="text-blue-700">
                  {availabilityStats.selectedDate?.availableSlots || 0} total slots
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Doctors List */}
      <div className="space-y-6">
        {isLoading ? (
          // Loading skeleton
          [...Array(3)].map((_, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          ))
        ) : filteredDoctors.length === 0 ? (
          <div className="text-center py-12">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </div>
        ) : (
          filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start space-x-4">
                <img src={doctor.image} alt={doctor.name} className="w-20 h-20 rounded-lg object-cover" />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-medical-700">{doctor.name}</h2>
                  <p className="text-gray-600 mb-1">{doctor.specialty}</p>
                  <p className="text-gray-500 text-sm mb-2">{doctor.location}</p>
                  <p className="text-gray-500 text-sm mb-2">{doctor.phone}</p>
                  <p className="text-gray-500 text-sm mb-2">{doctor.bio}</p>
                  <p className="text-gray-500 text-sm mb-2">{doctor.education}</p>
                  <div className="mt-2">
                    <span className="text-yellow-500"><Star className="inline-block h-4 w-4" /> {doctor.rating}</span>
                    <span className="ml-2 text-gray-400">({doctor.reviews} reviews)</span>
                  </div>
                  <div className="mt-2">
                    <span className="text-gray-600">Experience: {doctor.experience}</span>
                  </div>
                  {/* Availability Summary */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-700">Today's Availability:</span>
                      <div className="flex items-center space-x-2">
                        {doctor.availability[new Date().toISOString().split('T')[0]] ? (
                          <>
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                              {doctor.availability[new Date().toISOString().split('T')[0]].length} slots
                            </span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </>
                        ) : (
                          <>
                            <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                              No slots
                            </span>
                            <AlertCircle className="h-4 w-4 text-red-600" />
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Tomorrow's availability */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">Tomorrow:</span>
                      <span className="text-sm font-medium text-blue-700">
                        {doctor.availability[new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]]?.length || 0} slots available
                      </span>
                    </div>
                  </div>

                  {/* Book Appointment Button */}
                  <div className="mt-4">
                    <button
                      onClick={() => handleGeneralBookAppointment(doctor)}
                      className="w-full bg-medical-600 hover:bg-medical-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                    >
                      Book Appointment
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Available Slots for {selectedDate ? new Date(selectedDate).toLocaleDateString() : 'Selected Date'}:</span>
                      {selectedDate && doctor.availability[selectedDate] && (
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                          {doctor.availability[selectedDate].length} available
                        </span>
                      )}
                    </div>
                    {selectedDate && doctor.availability[selectedDate] ? (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {doctor.availability[selectedDate].map((slot, idx) => (
                          <button
                            key={idx}
                            className="px-3 py-1 bg-medical-100 text-medical-700 rounded hover:bg-medical-200 transition-colors"
                            onClick={() => handleBookAppointment(doctor.id, selectedDate, slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 mt-2">
                        <AlertCircle className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-400">No slots available for selected date</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DoctorAvailability;
