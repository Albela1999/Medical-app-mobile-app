import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { emailVerificationAPI } from "../services/api";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const [patientName, setPatientName] = useState('');

  const token = searchParams.get('token');

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setError('Invalid verification link. No token provided.');
        setLoading(false);
        return;
      }

      try {
        const data = await emailVerificationAPI.verify(token);
        setVerified(true);
        setPatientName(data.firstName || 'User');
      } catch (err) {
        console.error('Verification error:', err);
        setError(err.message || 'Unable to verify email. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, [token]);

  const handleLoginRedirect = () => {
    // For now, redirect to home. Update this when login page is implemented
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner size="large" />
            <p className="mt-4 text-gray-600 text-lg">Verifying your email...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          {verified ? (
            /* Success State */
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Success Header */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-8 py-12 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-6 animate-bounce">
                  <svg 
                    className="w-12 h-12 text-green-500" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Email Verified Successfully! ✓
                </h1>
                <p className="text-green-100 text-lg">
                  Your account is now active
                </p>
              </div>

              {/* Content Section */}
              <div className="px-8 py-10">
                <div className="space-y-6">
                  {/* Welcome Message */}
                  <div className="text-center">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                      Welcome to MedMeeasy, {patientName}! 🎉
                    </h2>
                    <p className="text-gray-600 text-lg">
                      Your email has been verified and your account is now fully activated.
                    </p>
                  </div>

                  {/* Success Info */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      What's Next?
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Log in to your account using your registered email</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Browse available doctors and their specializations</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Book appointments at your convenience</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Manage your health records and appointment history</span>
                      </li>
                    </ul>
                  </div>

                  {/* Features Highlight */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-3xl mb-2">🩺</div>
                      <h4 className="font-semibold text-gray-800 mb-1">Expert Doctors</h4>
                      <p className="text-sm text-gray-600">Consult with qualified healthcare professionals</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-3xl mb-2">📅</div>
                      <h4 className="font-semibold text-gray-800 mb-1">Easy Booking</h4>
                      <p className="text-sm text-gray-600">Book appointments in just a few clicks</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-3xl mb-2">📱</div>
                      <h4 className="font-semibold text-gray-800 mb-1">Track Health</h4>
                      <p className="text-sm text-gray-600">Manage your medical records digitally</p>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4">
                    <button
                      onClick={handleLoginRedirect}
                      className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition duration-200 text-lg font-semibold shadow-lg"
                    >
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                      Proceed to Login
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Error State */
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Error Header */}
              <div className="bg-gradient-to-r from-red-500 to-pink-600 px-8 py-12 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-6">
                  <svg 
                    className="w-12 h-12 text-red-500" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Verification Failed
                </h1>
                <p className="text-red-100 text-lg">
                  We couldn't verify your email
                </p>
              </div>

              {/* Error Content */}
              <div className="px-8 py-10">
                <div className="space-y-6">
                  <ErrorMessage message={error} />

                  <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-800 mb-3">Possible Reasons:</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-red-500 mr-2">•</span>
                        <span>The verification link has expired (valid for 24 hours only)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-500 mr-2">•</span>
                        <span>The link has already been used</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-500 mr-2">•</span>
                        <span>The link is invalid or corrupted</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => navigate('/book-appointment')}
                      className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                    >
                      Request New Verification Email
                    </button>
                    <button
                      onClick={() => navigate('/')}
                      className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                    >
                      Back to Home
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VerifyEmail;
