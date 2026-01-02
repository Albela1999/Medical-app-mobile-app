import React from 'react';
import { useNavigate } from 'react-router-dom';

const RegistrationSelection = () => {
    const navigate = useNavigate();

    const registrationTypes = [
        {
            type: 'PATIENT',
            title: 'Patient Registration',
            icon: '🏥',
            description: 'Register as a patient to book appointments, access medical records, and manage your health',
            path: '/register/patient',
            color: 'from-blue-500 to-blue-600',
            hoverColor: 'hover:from-blue-600 hover:to-blue-700'
        },
        {
            type: 'DOCTOR',
            title: 'Doctor Registration',
            icon: '👨‍⚕️',
            description: 'Register as a healthcare practitioner to manage patients and consultations',
            path: '/register/doctor',
            color: 'from-green-500 to-green-600',
            hoverColor: 'hover:from-green-600 hover:to-green-700'
        },
        {
            type: 'HOSPITAL',
            title: 'Hospital Registration',
            icon: '🏨',
            description: 'Register your hospital to connect with patients and manage healthcare services',
            path: '/register/hospital',
            color: 'from-purple-500 to-purple-600',
            hoverColor: 'hover:from-purple-600 hover:to-purple-700'
        },
        {
            type: 'CLINIC',
            title: 'Clinic Registration',
            icon: '🏪',
            description: 'Register your clinic to provide outpatient care and manage appointments',
            path: '/register/clinic',
            color: 'from-orange-500 to-orange-600',
            hoverColor: 'hover:from-orange-600 hover:to-orange-700'
        },
        {
            type: 'DIAGNOSTIC_CENTER',
            title: 'Diagnostic Center',
            icon: '🔬',
            description: 'Register your diagnostic center for lab tests and medical imaging services',
            path: '/register/diagnostic-center',
            color: 'from-red-500 to-red-600',
            hoverColor: 'hover:from-red-600 hover:to-red-700'
        }
    ];

    const registrationProcess = [
        { step: 1, title: 'Choose Type', desc: 'Select your registration category' },
        { step: 2, title: 'Fill Details', desc: 'Complete the registration form' },
        { step: 3, title: 'Email Verify', desc: 'Confirm your email address' },
        { step: 4, title: 'ABDM Verify', desc: 'Link ABHA/HPR/HFR ID (if applicable)' },
        { step: 5, title: 'Admin Approval', desc: 'Wait for verification' },
        { step: 6, title: 'First Login', desc: 'Your profile will be auto-created!' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                        Register Your Profile
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Join MedMeEasy's ABDM-compliant healthcare network. 
                        Choose your registration type below to get started.
                    </p>
                </div>

                {/* Registration Types Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {registrationTypes.map((item) => (
                        <div
                            key={item.type}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
                            onClick={() => navigate(item.path)}
                        >
                            {/* Card Header with Gradient */}
                            <div className={`bg-gradient-to-r ${item.color} ${item.hoverColor} p-6 text-white`}>
                                <div className="text-6xl mb-3 text-center">{item.icon}</div>
                                <h3 className="text-2xl font-bold text-center">{item.title}</h3>
                            </div>
                            
                            {/* Card Body */}
                            <div className="p-6">
                                <p className="text-gray-600 text-center mb-6 min-h-[60px]">
                                    {item.description}
                                </p>
                                
                                <button 
                                    className={`w-full bg-gradient-to-r ${item.color} ${item.hoverColor} text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:translate-y-[-2px]`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(item.path);
                                    }}
                                >
                                    Register Now →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Registration Process Timeline */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                        Registration Process
                    </h2>
                    
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="hidden md:block absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500"></div>
                        
                        {/* Steps */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {registrationProcess.map((item) => (
                                <div key={item.step} className="relative text-center">
                                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg font-bold text-xl z-10 relative">
                                        {item.step}
                                    </div>
                                    <h4 className="font-semibold text-gray-800 mb-1">{item.title}</h4>
                                    <p className="text-xs text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                        <div className="text-3xl mb-3">🔐</div>
                        <h3 className="font-bold text-lg mb-2 text-blue-900">Secure & Compliant</h3>
                        <p className="text-sm text-blue-800">
                            ABDM compliant registration with secure data handling and encryption
                        </p>
                    </div>
                    
                    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                        <div className="text-3xl mb-3">⚡</div>
                        <h3 className="font-bold text-lg mb-2 text-green-900">Quick Approval</h3>
                        <p className="text-sm text-green-800">
                            Fast verification process with admin review within 24-48 hours
                        </p>
                    </div>
                    
                    <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
                        <div className="text-3xl mb-3">✨</div>
                        <h3 className="font-bold text-lg mb-2 text-purple-900">Auto Profile</h3>
                        <p className="text-sm text-purple-800">
                            Your profile is automatically created on first login after approval
                        </p>
                    </div>
                </div>

                {/* Back to Login */}
                <div className="text-center">
                    <p className="text-gray-600 mb-4">
                        Already registered?
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors duration-300"
                    >
                        ← Back to Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegistrationSelection;
