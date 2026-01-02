import React from 'react';
import { Heart, Stethoscope, Building2, ClipboardCheck } from 'lucide-react';

const RoleSelection = ({ onRoleSelect }) => {
  const roles = [
    {
      id: 'doctor',
      title: 'Doctor Portal',
      description: 'Access patient appointments, manage consultations, and update medical records',
      icon: Stethoscope,
      color: 'medical',
      features: [
        'View patient appointments',
        'Manage consultation queue',
        'Update patient records',
        'Real-time patient status'
      ]
    },
    {
      id: 'hospital',
      title: 'Hospital Management',
      description: 'Comprehensive hospital administration, staff management, and system oversight',
      icon: Building2,
      color: 'primary',
      features: [
        'Staff management',
        'System analytics',
        'Resource allocation',
        'Administrative controls'
      ]
    },
    {
      id: 'clinic-admin',
      title: 'Clinic Admin',
      description: 'Manage your private clinic, patient appointments, staff, and clinic operations',
      icon: ClipboardCheck,
      color: 'secondary',
      features: [
        'Clinic dashboard',
        'Appointment scheduling',
        'Staff management',
        'Revenue tracking'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="bg-medical-500 p-3 rounded-xl">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">MedCare Management</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your role to access the appropriate management interface
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.id}
                onClick={() => onRoleSelect(role.id)}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 group"
              >
                <div className="text-center mb-6">
                  <div className={`inline-flex p-4 rounded-xl mb-4 ${
                    role.color === 'medical' 
                      ? 'bg-medical-100 text-medical-600 group-hover:bg-medical-500 group-hover:text-white' 
                      : role.color === 'primary'
                      ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white'
                      : 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white'
                  } transition-colors`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {role.title}
                  </h2>
                  <p className="text-gray-600">
                    {role.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {role.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        role.color === 'medical' 
                          ? 'bg-medical-500' 
                          : role.color === 'primary'
                          ? 'bg-blue-500'
                          : 'bg-emerald-500'
                      }`} />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <button className={`w-full mt-8 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  role.color === 'medical'
                    ? 'bg-medical-500 hover:bg-medical-600 text-white'
                    : role.color === 'primary'
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                }`}>
                  Access {role.title}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Secure healthcare management platform • Available 24/7
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;