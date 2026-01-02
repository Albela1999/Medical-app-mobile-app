import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        userType: 'PATIENT'
    });

    const userTypes = [
        { value: 'PATIENT', label: 'Patient', icon: '🏥' },
        { value: 'DOCTOR', label: 'Doctor', icon: '👨‍⚕️' },
        { value: 'HOSPITAL', label: 'Hospital', icon: '🏨' },
        { value: 'CLINIC', label: 'Clinic', icon: '🏪' },
        { value: 'DIAGNOSTIC_CENTER', label: 'Diagnostic Center', icon: '🔬' }
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError(''); // Clear error on input change
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await axios.post(
                'http://localhost:8081/api/v1/auth/login',
                formData
            );

            const { success, token, userType, firstLogin, profile, message } = response.data;
            
            if (success) {
                // Store authentication data
                localStorage.setItem('token', token);
                localStorage.setItem('userType', userType);
                localStorage.setItem('userEmail', formData.email);
                localStorage.setItem('userProfile', JSON.stringify(profile));
                
                // Show welcome message for first-time users
                if (firstLogin) {
                    alert(`🎉 ${message}\n\nWelcome to MedMeEasy! Your ${userType.toLowerCase()} profile has been created successfully.`);
                }
                
                // Redirect based on user type
                switch (userType.toUpperCase()) {
                    case 'PATIENT':
                        navigate('/patient/dashboard');
                        break;
                    case 'DOCTOR':
                        navigate('/doctor/dashboard');
                        break;
                    case 'HOSPITAL':
                    case 'CLINIC':
                    case 'DIAGNOSTIC_CENTER':
                        navigate('/facility/dashboard');
                        break;
                    default:
                        navigate('/dashboard');
                }
            } else {
                setError(message || 'Login failed');
            }
            
        } catch (error) {
            console.error('Login error:', error);
            const errorMessage = error.response?.data?.message || 
                                error.message || 
                                'Login failed. Please check your credentials.';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
                        MedMeEasy
                    </h1>
                    <h2 className="text-2xl font-bold text-gray-700">
                        Sign In
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Access your healthcare portal
                    </p>
                </div>

                {/* Login Form */}
                <div className="bg-white rounded-xl shadow-2xl p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* User Type Selection */}
                        <div>
                            <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-2">
                                I am a
                            </label>
                            <select
                                id="userType"
                                name="userType"
                                value={formData.userType}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            >
                                {userTypes.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.icon} {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="your.email@example.com"
                                required
                            />
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-lg">
                                <p className="text-sm">{error}</p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white 
                                ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'}`}
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Signing In...
                                </span>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    {/* Registration Link */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <a 
                                href="/register" 
                                className="font-medium text-blue-600 hover:text-blue-500"
                            >
                                Register here
                            </a>
                        </p>
                    </div>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-xs text-blue-800 text-center">
                        🔒 Your data is encrypted and secure. We comply with ABDM standards.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
