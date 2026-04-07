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
    setError('');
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

      const {
        success,
        token,
        userType,
        firstLogin,
        profile,
        message,
        patientId   // 🔥 IMPORTANT
      } = response.data;

      if (success) {

        // ✅ CLEAR OLD USER (VERY IMPORTANT FIX)
        localStorage.clear();

        // ✅ STORE NEW USER DATA
        localStorage.setItem('token', token);
        localStorage.setItem('userType', userType);
        localStorage.setItem('userEmail', formData.email);
        localStorage.setItem('userProfile', JSON.stringify(profile));

        // 🔥 CRITICAL FIX
        localStorage.setItem('patientId', patientId);

        if (firstLogin) {
          alert(`🎉 ${message}\n\nWelcome to MedMeEasy!`);
        }

        // ✅ ROUTING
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

    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Login failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4">

      <div className="w-full max-w-md">

        {/* CARD */}
        <div className="bg-white shadow-2xl rounded-2xl p-8">

          {/* HEADER */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">MedMeEasy</h1>
            <p className="text-gray-500 text-sm">Login to your account</p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* USER TYPE */}
            <select
              name="userType"
              value={formData.userType}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {userTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* PASSWORD */}
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* ERROR */}
            {error && (
              <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
                {error}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-white font-semibold transition ${
                loading
                  ? 'bg-gray-400'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loading ? 'Signing In...' : 'Login'}
            </button>
          </form>

          {/* FOOTER */}
          <div className="text-center mt-5 text-sm">
            Don't have an account?{' '}
            <span
              onClick={() => navigate('/register')}
              className="text-blue-600 cursor-pointer font-medium"
            >
              Register
            </span>
          </div>

        </div>

        {/* SECURITY NOTE */}
        <p className="text-center text-xs text-gray-500 mt-4">
          🔒 Secure login • ABDM compliant
        </p>

      </div>
    </div>
  );
};

export default Login;