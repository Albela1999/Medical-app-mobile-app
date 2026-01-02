import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  Shield, 
  AlertTriangle, 
  CheckCircle2,
  Heart,
  Activity,
  FileText,
  Globe,
  FlaskConical,
  Microscope
} from 'lucide-react';

const SecureLogin = ({ selectedRole, onRoleSelect, onBackToRoleSelection }) => {
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    licenseNumber: '',
    specialization: '',
    hospitalName: '',
    clinicName: '',
    centerName: '',
    nablAccreditation: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTimer, setBlockTimer] = useState(0);

  // Security: Block after 3 failed attempts
  useEffect(() => {
    if (loginAttempts >= 3) {
      setIsBlocked(true);
      setBlockTimer(300); // 5 minutes block
      
      const timer = setInterval(() => {
        setBlockTimer(prev => {
          if (prev <= 1) {
            setIsBlocked(false);
            setLoginAttempts(0);
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [loginAttempts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isBlocked) {
      setError(`Account temporarily blocked. Try again in ${Math.floor(blockTimer / 60)}:${String(blockTimer % 60).padStart(2, '0')}`);
      return;
    }

    // Validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin) {
      if (!formData.name) {
        setError('Please enter your full name');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters long');
        return;
      }
      if (selectedRole === 'doctor' && !formData.licenseNumber) {
        setError('License number is required for doctors');
        return;
      }
    }

    try {
      setError('');
      setSuccess('');
      
      if (isLogin) {
        const result = await login(formData, formData.rememberMe);
        
        if (result.success) {
          // Reset attempts on successful login
          setLoginAttempts(0);
          // The role is handled by AuthContext
        }
      } else {
        // Registration
        const registrationData = {
          ...formData,
          role: selectedRole.toUpperCase().replace('-', '_')
        };
        
        const result = await register(registrationData);
        
        if (result.success) {
          setSuccess('Registration successful! Please login with your credentials.');
          setIsLogin(true);
          // Reset form
          setFormData({
            email: formData.email,
            password: '',
            confirmPassword: '',
            name: '',
            phone: '',
            licenseNumber: '',
            specialization: '',
            hospitalName: '',
            clinicName: '',
            rememberMe: false
          });
        }
      }
    } catch (err) {
      setError(err.message || (isLogin ? 'Login failed' : 'Registration failed'));
      if (isLogin) {
        setLoginAttempts(prev => prev + 1);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error and success when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const getRoleTitle = (role) => {
    switch (role) {
      case 'hospital-admin':
        return 'Hospital Management';
      case 'doctor':
        return 'Doctor Portal';
      case 'clinic-admin':
        return 'Clinic Management';
      case 'diagnostic-center':
        return 'Diagnostic Center';
      default:
        return 'Healthcare Portal';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'hospital-admin':
        return Heart;
      case 'doctor':
        return Activity;
      case 'clinic-admin':
        return FileText;
      case 'diagnostic-center':
        return FlaskConical;
      default:
        return Heart;
    }
  };

  const getComplianceFeatures = () => {
    if (selectedRole === 'diagnostic-center') {
      return [
        {
          icon: Shield,
          title: 'NABL Accredited',
          description: 'National Accreditation Board for Testing & Calibration Laboratories'
        },
        {
          icon: Microscope,
          title: 'ICMR Registered',
          description: 'Compliant with Indian Council of Medical Research standards'
        },
        {
          icon: FileText,
          title: 'Clinical Establishment Act',
          description: 'Adherence to national quality standards for diagnostic services'
        },
        {
          icon: Globe,
          title: 'IT Act 2000 & DPDP',
          description: 'Secure digital governance and data protection'
        }
      ];
    } else {
      return [
        {
          icon: Shield,
          title: 'HIPAA Compliant',
          description: 'End-to-end encryption for patient data protection'
        },
        {
          icon: Heart,
          title: 'Ayushman Bharat Digital',
          description: 'Integrated with India\'s digital health ecosystem'
        },
        {
          icon: FileText,
          title: 'EHR Standards 2016',
          description: 'Compliant electronic health record management'
        },
        {
          icon: Globe,
          title: 'IT Act 2000 & DPDP',
          description: 'Secure digital governance and data protection'
        }
      ];
    }
  };

  const demoCredentials = [
    { role: 'Doctor Portal', email: 'doctor@medmeeasy.com', password: 'doctor123' },
    { role: 'Hospital Management', email: 'admin@hospital.com', password: 'hospital123' },
    { role: 'Clinic Admin', email: 'admin@clinic.com', password: 'clinic123' },
    { role: 'Diagnostic Center', email: 'demo@diagnostics.com', password: 'diagnostic123' }
  ];

  const RoleIcon = getRoleIcon(selectedRole);
  
  // Get role specific color classes
  const getRoleColors = () => {
    switch (selectedRole) {
      case 'hospital-admin':
        return {
          gradient: 'from-blue-500 to-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700',
          accent: 'text-blue-600',
          bg: 'from-blue-50 via-blue-50 to-indigo-50'
        };
      case 'doctor':
        return {
          gradient: 'from-green-500 to-green-600',
          button: 'bg-green-600 hover:bg-green-700',
          accent: 'text-green-600',
          bg: 'from-green-50 via-blue-50 to-green-50'
        };
      case 'clinic-admin':
        return {
          gradient: 'from-purple-500 to-purple-600',
          button: 'bg-purple-600 hover:bg-purple-700',
          accent: 'text-purple-600',
          bg: 'from-purple-50 via-blue-50 to-indigo-50'
        };
      case 'diagnostic-center':
        return {
          gradient: 'from-teal-500 to-teal-600',
          button: 'bg-teal-600 hover:bg-teal-700',
          accent: 'text-teal-600',
          bg: 'from-teal-50 via-blue-50 to-cyan-50'
        };
      default:
        return {
          gradient: 'from-medical-500 to-blue-600',
          button: 'bg-medical-600 hover:bg-medical-700',
          accent: 'text-medical-600',
          bg: 'from-medical-50 via-blue-50 to-teal-50'
        };
    }
  };
  
  const colors = getRoleColors();
  
  // Create dynamic CSS classes using template literals
  const focusRingClass = `focus:ring-2 focus:ring-opacity-60 focus:${colors.accent.replace('text-', 'ring-')}`;
  const formInputClass = `w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none ${focusRingClass} focus:border-transparent transition-colors`;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.bg} flex`}>
      {/* Left Side - Login/Registration Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`bg-gradient-to-r ${colors.gradient} p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center`}>
              <RoleIcon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{getRoleTitle(selectedRole)}</h1>
            <p className="text-gray-600">Healthcare Management System</p>
            <p className="text-sm text-gray-500 mt-2">Secure • Compliant • Efficient</p>
          </div>

          {/* Login/Registration Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {/* Back Button */}
            <div className="mb-4">
              <button
                onClick={onBackToRoleSelection}
                className={`${colors.accent} hover:opacity-80 text-sm font-medium flex items-center`}
              >
                ← Back to Role Selection
              </button>
            </div>

            <div className="flex items-center justify-center mb-6">
              <Lock className="h-6 w-6 text-medical-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">
                {isLogin ? 'Secure Login' : 'Register Account'}
              </h2>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                <span className="text-red-700 text-sm">{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-green-700 text-sm">{success}</span>
              </div>
            )}

            {isBlocked && (
              <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center mb-2">
                  <Shield className="h-5 w-5 text-orange-500 mr-2" />
                  <span className="text-orange-800 font-medium">Security Lock Activated</span>
                </div>
                <p className="text-orange-700 text-sm">
                  Account temporarily blocked due to multiple failed attempts.
                  <br />Time remaining: {Math.floor(blockTimer / 60)}:{String(blockTimer % 60).padStart(2, '0')}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field - Registration Only */}
              {!isLogin && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={formInputClass}
                      placeholder="Enter your full name"
                      required
                      disabled={loading || isBlocked}
                    />
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={formInputClass}
                    placeholder="Enter your email"
                    required
                    disabled={loading || isBlocked}
                  />
                </div>
              </div>

              {/* Role-specific fields - Registration Only */}
              {!isLogin && selectedRole === 'doctor' && (
                <>
                  <div>
                    <label htmlFor="licenseNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Medical License Number
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="licenseNumber"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleInputChange}
                        className={formInputClass}
                        placeholder="Enter license number"
                        required
                        disabled={loading || isBlocked}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-2">
                      Specialization
                    </label>
                    <div className="relative">
                      <Activity className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="specialization"
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleInputChange}
                        className={formInputClass}
                        placeholder="e.g., Cardiology, Pediatrics"
                        disabled={loading || isBlocked}
                      />
                    </div>
                  </div>
                </>
              )}

              {!isLogin && selectedRole === 'hospital-admin' && (
                <div>
                  <label htmlFor="hospitalName" className="block text-sm font-medium text-gray-700 mb-2">
                    Hospital Name
                  </label>
                  <div className="relative">
                    <Heart className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="hospitalName"
                      name="hospitalName"
                      value={formData.hospitalName}
                      onChange={handleInputChange}
                      className={formInputClass}
                      placeholder="Enter hospital name"
                      disabled={loading || isBlocked}
                    />
                  </div>
                </div>
              )}

              {!isLogin && selectedRole === 'clinic-admin' && (
                <div>
                  <label htmlFor="clinicName" className="block text-sm font-medium text-gray-700 mb-2">
                    Clinic Name
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="clinicName"
                      name="clinicName"
                      value={formData.clinicName}
                      onChange={handleInputChange}
                      className={formInputClass}
                      placeholder="Enter clinic name"
                      disabled={loading || isBlocked}
                    />
                  </div>
                </div>
              )}
              
              {!isLogin && selectedRole === 'diagnostic-center' && (
                <div>
                  <label htmlFor="centerName" className="block text-sm font-medium text-gray-700 mb-2">
                    Diagnostic Center Name
                  </label>
                  <div className="relative">
                    <FlaskConical className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="centerName"
                      name="centerName"
                      value={formData.centerName || ''}
                      onChange={handleInputChange}
                      className={formInputClass}
                      placeholder="Enter diagnostic center name"
                      disabled={loading || isBlocked}
                    />
                  </div>
                </div>
              )}
              
              {!isLogin && selectedRole === 'diagnostic-center' && (
                <div>
                  <label htmlFor="nablAccreditation" className="block text-sm font-medium text-gray-700 mb-2">
                    NABL Accreditation Number
                  </label>
                  <div className="relative">
                    <Microscope className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="nablAccreditation"
                      name="nablAccreditation"
                      value={formData.nablAccreditation || ''}
                      onChange={handleInputChange}
                      className={formInputClass}
                      placeholder="Enter NABL accreditation number (if available)"
                      disabled={loading || isBlocked}
                    />
                  </div>
                </div>
              )}

              {/* Phone Number - Registration Only */}
              {!isLogin && (
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Activity className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={formInputClass}
                      placeholder="Enter phone number"
                      disabled={loading || isBlocked}
                    />
                  </div>
                </div>
              )}

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`${formInputClass} pr-12`}
                    placeholder="Enter your password"
                    required
                    disabled={loading || isBlocked}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    disabled={loading || isBlocked}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field - Registration Only */}
              {!isLogin && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className={`${formInputClass} pr-12`}
                      placeholder="Confirm your password"
                      required
                      disabled={loading || isBlocked}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      disabled={loading || isBlocked}
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className={`h-4 w-4 ${colors.accent} ${focusRingClass} border-gray-300 rounded`}
                    disabled={loading || isBlocked}
                  />
                  <span className="ml-2 text-sm text-gray-600">Remember me (7 days)</span>
                </label>
                <button
                  type="button"
                  className={`text-sm ${colors.accent} hover:opacity-80 font-medium`}
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || isBlocked}
                className={`w-full bg-gradient-to-r ${colors.gradient} hover:opacity-90 text-white py-3 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center`}
              >
                {loading ? (
                  <Activity className="h-5 w-5 animate-spin mr-2" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                )}
                {loading 
                  ? (isLogin ? 'Authenticating...' : 'Creating Account...') 
                  : (isLogin ? 'Sign In Securely' : 'Create Account')}
              </button>
              
              {/* Demo credentials moved to the Demo Credentials section below */}

              {/* Toggle Login/Register */}
              <div className="text-center pt-4">
                <p className="text-sm text-gray-600">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button
                    type="button"
                    onClick={() => {
                      if (isLogin) {
                        // Redirect to appropriate registration form based on role
                        if (selectedRole === 'doctor') {
                          navigate('/register/doctor');
                        } else {
                          // Hospital, Clinic, Diagnostic Center use facility registration
                          const facilityType = selectedRole === 'hospital-admin' ? 'HOSPITAL' : 
                                              selectedRole === 'diagnostic-center' ? 'DIAGNOSTIC_CENTER' : 'CLINIC';
                          navigate('/register/facility', { state: { facilityType } });
                        }
                      } else {
                        setIsLogin(true);
                        setError('');
                        setSuccess('');
                      }
                    }}
                    className={`${colors.accent} hover:opacity-80 font-medium`}
                  >
                    {isLogin ? 'Register here (HFR/FHIR/ABDM Compliant)' : 'Login here'}
                  </button>
                </p>
              </div>
            </form>

            {/* Login Attempts Warning */}
            {loginAttempts > 0 && loginAttempts < 3 && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 mr-2" />
                  <span className="text-yellow-700 text-sm">
                    {3 - loginAttempts} login attempt{3 - loginAttempts !== 1 ? 's' : ''} remaining
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Demo Credentials */}
          <div className={`mt-6 p-4 bg-opacity-20 bg-${colors.accent.replace('text-', '')} rounded-lg border border-opacity-30 border-${colors.accent.replace('text-', '')}`}>
            <h3 className={`font-medium ${colors.accent} mb-3 text-center`}>Demo Credentials</h3>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {demoCredentials
                .filter(cred => {
                  if (selectedRole === 'hospital-admin' && cred.role === 'Hospital Management') return true;
                  if (selectedRole === 'doctor' && cred.role === 'Doctor Portal') return true;
                  if (selectedRole === 'clinic-admin' && cred.role === 'Clinic Admin') return true;
                  if (selectedRole === 'diagnostic-center' && cred.role === 'Diagnostic Center') return true;
                  return false;
                })
                .map((cred, index) => (
                  <div 
                    key={index} 
                    className="bg-white p-2 rounded border cursor-pointer hover:bg-gray-50"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        email: cred.email,
                        password: cred.password
                      });
                    }}
                  >
                    <div className="font-medium text-gray-700">{cred.role}</div>
                    <div className="text-gray-600">{cred.email} / {cred.password}</div>
                    <div className="text-xs text-gray-500 mt-1 italic">Click to autofill</div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Compliance Information */}
      <div className={`hidden lg:flex lg:w-1/2 bg-gradient-to-br ${colors.gradient} p-12 text-white`}>
        <div className="flex flex-col justify-center max-w-md mx-auto">
          <h2 className="text-3xl font-bold mb-6">Healthcare Compliance & Security</h2>
          <p className="text-lg mb-8 text-medical-100">
            Our platform ensures the highest standards of data protection and regulatory compliance for healthcare organizations across India.
          </p>

          <div className="space-y-6">
            {getComplianceFeatures().map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-medical-100">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 p-4 bg-white/10 rounded-lg">
            <h3 className="font-semibold mb-2">Security Features</h3>
            <ul className="text-sm text-medical-100 space-y-1">
              <li>• AES-256 end-to-end encryption</li>
              <li>• Multi-factor authentication</li>
              <li>• Comprehensive audit logging</li>
              <li>• Role-based access control</li>
              <li>• Session management & auto-logout</li>
              <li>• PBKDF2 password hashing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecureLogin;