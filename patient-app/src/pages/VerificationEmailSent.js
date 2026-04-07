import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';
import { emailVerificationAPI } from "../services/api";

const VerificationEmailSent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const email = location.state?.email || '';
  const firstName = location.state?.firstName || 'User';

  const handleResendEmail = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      await emailVerificationAPI.resendVerificationEmail(email);
      setSuccess('Verification email has been resent! Please check your inbox.');
    } catch (err) {
      setError(err.message || 'Failed to resend verification email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          {/* Success Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header Section with Icon */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-12 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-6">
                <svg 
                  className="w-12 h-12 text-blue-500" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Check Your Email!
              </h1>
              <p className="text-blue-100 text-lg">
                We've sent a verification link to your email
              </p>
            </div>

            {/* Content Section */}
            <div className="px-8 py-10">
              <div className="space-y-6">
                {/* Welcome Message */}
                <div className="text-center">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                    Welcome, {firstName}! 👋
                  </h2>
                  <p className="text-gray-600">
                    Your registration is almost complete. We've sent a verification email to:
                  </p>
                  <p className="text-xl font-semibold text-blue-600 mt-2">
                    {email}
                  </p>
                </div>

                {/* Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                    <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    Next Steps:
                  </h3>
                  <ol className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-sm font-semibold mr-3 flex-shrink-0">1</span>
                      <span>Open your email inbox and look for an email from MedMeeasy</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-sm font-semibold mr-3 flex-shrink-0">2</span>
                      <span>Click on the verification link in the email</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-sm font-semibold mr-3 flex-shrink-0">3</span>
                      <span>You'll be redirected to a confirmation page</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-sm font-semibold mr-3 flex-shrink-0">4</span>
                      <span>Log in to start booking appointments</span>
                    </li>
                  </ol>
                </div>

                {/* Important Notes */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex">
                    <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-sm text-yellow-800 font-semibold mb-1">Important:</p>
                      <ul className="text-sm text-yellow-700 space-y-1">
                        <li>• The verification link will expire in 24 hours</li>
                        <li>• Check your spam/junk folder if you don't see the email</li>
                        <li>• You must verify your email before booking appointments</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                {error && <ErrorMessage message={error} />}
                {success && <SuccessMessage message={success} />}

                {/* Action Buttons */}
                <div className="space-y-3 pt-4">
                  <button
                    onClick={handleResendEmail}
                    disabled={loading}
                    className="w-full flex items-center justify-center px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <LoadingSpinner size="small" />
                    ) : (
                      <>
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Didn't receive email? Resend
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => navigate('/')}
                    className="w-full px-6 py-3 text-gray-600 hover:text-gray-800 transition duration-200"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VerificationEmailSent;
