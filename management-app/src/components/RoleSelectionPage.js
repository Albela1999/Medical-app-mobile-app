import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, UserCircle, Stethoscope, Shield, Lock, FileCheck, Microscope, FlaskConical, UserPlus } from 'lucide-react';

const RoleSelectionPage = ({ onRoleSelect }) => {
  const navigate = useNavigate();
  
  const roles = [
    {
      id: 'hospital-admin',
      title: 'Hospital Management',
      description: 'Hospital administrators and management staff',
      icon: Building2,
      features: [
        'Hospital-wide patient management',
        'Staff and department oversight',
        'Financial and billing management',
        'Compliance and audit reporting'
      ],
      compliance: [
        'HIPAA Compliant',
        'Ayushman Bharat Digital',
        'DPDP Act 2019',
        'IT Act 2000',
        'EHR Standards 2016'
      ],
      bgColor: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'doctor',
      title: 'Doctor Login',
      description: 'Medical practitioners and physicians',
      icon: Stethoscope,
      features: [
        'Patient consultation management',
        'Electronic Health Records',
        'Prescription and treatment plans',
        'Medical history tracking'
      ],
      compliance: [
        'HIPAA Compliant',
        'Medical Council Standards',
        'EHR Standards 2016',
        'Digital Signatures',
        'Patient Privacy Protection'
      ],
      bgColor: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 'clinic-admin',
      title: 'Clinic Management',
      description: 'Clinic administrators and staff',
      icon: UserCircle,
      features: [
        'Clinic operations management',
        'Appointment scheduling',
        'Patient registration',
        'Local compliance monitoring'
      ],
      compliance: [
        'HIPAA Compliant',
        'Local Healthcare Standards',
        'DPDP Act 2019',
        'Digital Record Management',
        'Patient Consent Management'
      ],
      bgColor: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700'
    },
    {
      id: 'diagnostic-center',
      title: 'Diagnostic Center',
      description: 'Diagnostic lab and imaging center administrators',
      icon: FlaskConical,
      features: [
        'Test request management',
        'Sample collection tracking',
        'Report generation & delivery',
        'Equipment maintenance',
        'NABL compliance monitoring'
      ],
      compliance: [
        'NABL Accreditation Standards',
        'Clinical Establishment Act',
        'DPDP Act 2019',
        'Biomedical Waste Management',
        'ICMR Quality Standards'
      ],
      bgColor: 'from-teal-500 to-teal-600',
      hoverColor: 'hover:from-teal-600 hover:to-teal-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg shadow-lg">
                <div className="relative">
                  <Shield className="h-8 w-8 text-white" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MedMeeasy</h1>
                <p className="text-sm text-gray-600">Healthcare Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-lg">
              <Lock className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Secure & Compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Select Your Role
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose your access level to enter the secure healthcare management system. 
            All portals are fully compliant with healthcare regulations and data protection standards.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {roles.map((role) => {
            const IconComponent = role.icon;
            return (
              <div
                key={role.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:scale-105"
                onClick={() => onRoleSelect(role.id)}
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${role.bgColor} ${role.hoverColor} p-6 text-white transition-all duration-300`}>
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-white/20 p-4 rounded-full">
                      <IconComponent className="h-10 w-10" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2">{role.title}</h3>
                  <p className="text-center text-white/90 text-sm">{role.description}</p>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <FileCheck className="h-4 w-4 mr-2 text-blue-500" />
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {role.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Compliance */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Shield className="h-4 w-4 mr-2 text-green-500" />
                      Compliance Standards
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {role.compliance.map((standard, index) => (
                        <span
                          key={index}
                          className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-medium"
                        >
                          {standard}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button
                      className={`w-full bg-gradient-to-r ${role.bgColor} ${role.hoverColor} text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 group-hover:shadow-lg`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRoleSelect(role.id);
                      }}
                    >
                      Access {role.title}
                    </button>
                    
                    {/* Register Here Button */}
                    <button
                      className="w-full bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-medium py-2.5 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Route to appropriate registration based on role
                        if (role.id === 'doctor') {
                          navigate('/register/doctor');
                        } else {
                          // Hospital, Clinic, Diagnostic Center all use facility registration
                          navigate('/register/facility', { 
                            state: { 
                              facilityType: role.id === 'hospital-admin' ? 'HOSPITAL' : 
                                           role.id === 'diagnostic-center' ? 'DIAGNOSTIC_CENTER' : 'CLINIC'
                            } 
                          });
                        }
                      }}
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>Register Here</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Security & Compliance Notice</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                This healthcare management system implements end-to-end encryption, audit logging, 
                and multi-factor authentication. All data is processed in compliance with HIPAA, 
                Ayushman Bharat Digital Mission, Digital Personal Data Protection Act 2019, 
                Information Technology Act 2000, and Electronic Health Records Standards 2016. 
                Unauthorized access attempts are logged and monitored.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-300 text-sm">
              © 2025 MedMeeasy. All rights reserved. 
              Compliant with Indian Healthcare Regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelectionPage;