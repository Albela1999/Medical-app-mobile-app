import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  Shield, 
  Heart, 
  Phone,
  CheckCircle,
  Activity
} from 'lucide-react';

const Home = () => {
  const [todayAvailability, setTodayAvailability] = useState({ slots: 0, doctors: 0 });

  // Mock data for availability - in a real app, this would come from an API
  useEffect(() => {
    // Simulate fetching today's availability data
    const fetchTodayAvailability = () => {
      // Mock calculation of today's available slots
      const today = new Date().toISOString().split('T')[0];
      const mockDoctors = [
        { availability: { [today]: ['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM'] } },
        { availability: { [today]: ['8:00 AM', '9:30 AM', '1:30 PM'] } },
        { availability: { [today]: ['10:00 AM', '11:30 AM', '4:00 PM'] } },
        { availability: { [today]: ['9:00 AM', '2:00 PM'] } }
      ];
      
      let totalSlots = 0;
      let doctorsWithSlots = 0;
      
      mockDoctors.forEach(doctor => {
        if (doctor.availability[today]) {
          totalSlots += doctor.availability[today].length;
          doctorsWithSlots++;
        }
      });
      
      setTodayAvailability({ slots: totalSlots, doctors: doctorsWithSlots });
    };

    fetchTodayAvailability();
  }, []);

  const features = [
    {
      icon: Calendar,
      title: 'Easy Booking',
      description: 'Book appointments with your preferred doctors in just a few clicks.'
    },
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Get live updates on your appointment status and queue position.'
    },
    {
      icon: Users,
      title: 'Find Specialists',
      description: 'Browse and connect with qualified healthcare professionals.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your health information is protected with enterprise-grade security.'
    }
  ];

  const stats = [
    { label: 'Active Doctors', value: '250+' },
    { label: 'Available Today', value: `${todayAvailability.slots}`, highlight: true },
    { label: 'Appointments Booked', value: '50,000+' },
    { label: 'Success Rate', value: '98%' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-medical-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Health,{' '}
              <span className="text-medical-600">Our Priority</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Book appointments, track your health journey, and connect with 
              qualified healthcare professionals - all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book"
                className="bg-medical-500 hover:bg-medical-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Calendar className="h-5 w-5" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/doctors"
                className="bg-white hover:bg-gray-50 text-medical-600 font-semibold py-3 px-8 rounded-lg border-2 border-medical-500 transition-colors flex flex-col items-center justify-center space-y-1 relative"
              >
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Find Doctors</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-green-600">
                  <Activity className="h-3 w-3" />
                  <span>{todayAvailability.slots} slots today</span>
                </div>
                {todayAvailability.slots > 0 && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                    {todayAvailability.doctors}
                  </div>
                )}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className={`text-center ${stat.highlight ? 'relative' : ''}`}>
                <div className={`text-3xl md:text-4xl font-bold mb-2 ${
                  stat.highlight ? 'text-green-600' : 'text-medical-600'
                }`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
                {stat.highlight && todayAvailability.slots > 0 && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs animate-pulse">
                    !
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose MedMeeasy?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make healthcare accessible, convenient, and reliable for everyone.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="bg-medical-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-medical-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>



      {/* Emergency Contact */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-red-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Phone className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Emergency Services
                  </h3>
                  <p className="text-gray-600">
                    24/7 emergency medical assistance
                  </p>
                </div>
              </div>
              <a
                href="tel:112"
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Call Now: 112
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;