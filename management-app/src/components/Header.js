import React from 'react';
import { Bell, Search, LogOut, Menu, Heart, Shield, Building2, Stethoscope, BookOpen, FlaskConical } from 'lucide-react';

const Header = ({ userRole, onLogout, user }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <button className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
            <Menu className="h-5 w-5" />
          </button>
          {userRole === 'hospital' || userRole === 'hospital-admin' ? (
            <div className="flex items-center">
              <div className="bg-blue-500 p-2 rounded-lg mr-3">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">MedMeeasy Hospital Management</h1>
                <p className="text-sm text-gray-600">Indian Multispeciality Hospital Chain</p>
              </div>
            </div>
          ) : userRole === 'clinic' || userRole === 'clinic-admin' ? (
            <div className="flex items-center">
              <div className="bg-green-500 p-2 rounded-lg mr-3">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">MedMeeasy Clinic Administration</h1>
                <p className="text-sm text-gray-600">Indian Healthcare Clinic Management</p>
              </div>
            </div>
          ) : userRole === 'diagnostic-center' ? (
            <div className="flex items-center">
              <div className="bg-teal-500 p-2 rounded-lg mr-3">
                <FlaskConical className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">MedMeeasy Diagnostic Center</h1>
                <p className="text-sm text-gray-600">NABL Accredited Laboratory Services</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center">
              <div className="bg-indigo-600 p-2 rounded-lg mr-3">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">MedMeeasy Doctor Console</h1>
                <p className="text-sm text-gray-600">Indian Multispeciality Hospital Services</p>
              </div>
            </div>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="hidden md:flex relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={
                userRole === 'hospital' || userRole === 'hospital-admin' 
                  ? "Search patients, staff, departments..." 
                  : userRole === 'clinic' || userRole === 'clinic-admin'
                  ? "Search patients, appointments, prescriptions..."
                  : "Search patients and appointments..."
              }
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
          </div>

          {/* Compliance Indicator based on role */}
          {(userRole === 'hospital' || userRole === 'hospital-admin') && (
            <div className="hidden md:flex items-center bg-green-100 px-3 py-1 rounded-full">
              <Shield className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-xs text-green-800 font-medium">NABH Compliant</span>
            </div>
          )}
          {(userRole === 'clinic' || userRole === 'clinic-admin') && (
            <div className="hidden md:flex items-center bg-blue-100 px-3 py-1 rounded-full">
              <Shield className="h-4 w-4 text-blue-600 mr-1" />
              <span className="text-xs text-blue-800 font-medium">DISHA Compliant</span>
            </div>
          )}
          {(userRole === 'doctor') && (
            <div className="hidden md:flex items-center bg-indigo-100 px-3 py-1 rounded-full">
              <Shield className="h-4 w-4 text-indigo-600 mr-1" />
              <span className="text-xs text-indigo-800 font-medium">NMC Registered</span>
            </div>
          )}

          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Info - Show for all roles */}
          {user && (
            <div className="hidden md:flex items-center pr-2">
              <div className={`h-8 w-8 rounded-full ${
                userRole === 'hospital' || userRole === 'hospital-admin'
                  ? 'bg-blue-100'
                  : userRole === 'clinic' || userRole === 'clinic-admin'
                  ? 'bg-green-100'
                  : 'bg-purple-100'
              } flex items-center justify-center mr-2`}>
                {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{user?.name || 'Admin'}</span>
                {(userRole === 'hospital' || userRole === 'hospital-admin') && (
                  <span className="text-xs text-gray-500">Hospital Administrator</span>
                )}
                {(userRole === 'clinic' || userRole === 'clinic-admin') && (
                  <span className="text-xs text-gray-500">Clinic Admin</span>
                )}
                {userRole === 'doctor' && (
                  <span className="text-xs text-gray-500">MD - {user?.specialty || 'General Medicine'} • NMC: {user?.regNumber || '12345A'}</span>
                )}
              </div>
            </div>
          )}

          {/* Logout */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden md:block">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;