import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import LocationMapPicker from '../components/LocationMapPicker';

const FacilityRegistration = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        // Basic Information
        facilityName: '',
        facilityType: location.state?.facilityType || 'HOSPITAL',
        email: '',
        phone: '',
        
        // Address
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
        
        // Location (Geocode)
        latitude: null,
        longitude: null,
        geocode: '',
        
        // ABDM HFR Compliance
        hfrId: '',
        rohiniId: '',
        
        // NHCX Compliance
        nhcxProviderCode: '',
        
        // Accreditations
        nabhAccredited: false,
        nabhCertificateNumber: '',
        nablAccredited: false,
        nablCertificateNumber: '',
        
        // Services
        services: '',
        operatingHoursStart: '09:00',
        operatingHoursEnd: '18:00',
        emergencyServices: false,
        
        // Contact Person
        contactPersonName: '',
        contactPersonDesignation: '',
        contactPersonPhone: '',
        contactPersonEmail: '',
        
        // Password
        password: '',
        confirmPassword: '',
        
        // DPDP Act 2023/2025 Compliance
        consentHfrVerification: false,
        consentNhcxTerms: false,
        consentTermsAccepted: false,
        consentDataSharing: false,
        dataRetentionConsent: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleLocationSelect = (locationData) => {
        setFormData({
            ...formData,
            latitude: locationData.latitude,
            longitude: locationData.longitude,
            geocode: locationData.geocode
        });
    };

    const validateForm = () => {
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }
        if (!formData.consentTermsAccepted) {
            setError('You must accept the Terms & Conditions');
            return false;
        }
        if (!formData.consentDataSharing) {
            setError('Data sharing consent is required for healthcare facilities');
            return false;
        }
        if (formData.phone.length !== 10) {
            setError('Phone number must be 10 digits');
            return false;
        }
        if (!formData.latitude || !formData.longitude) {
            setError('Please select facility location on the map');
            return false;
        }
        if (formData.facilityType === 'DIAGNOSTIC_CENTER' && !formData.nablAccredited) {
            console.warn('Diagnostic centers should ideally be NABL accredited');
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!validateForm()) return;
        
        setLoading(true);

        // Only send fields that backend expects
        const registrationData = {
    // Basic Info
    facilityName: formData.facilityName,
    facilityType: formData.facilityType,
    email: formData.email,
    phone: formData.phone,

    // Address
    addressLine1: formData.addressLine1,
    addressLine2: formData.addressLine2,
    city: formData.city,
    state: formData.state,
    pincode: formData.pincode,

    // Geolocation
    latitude: formData.latitude,
    longitude: formData.longitude,
    geocode: formData.geocode,

    // ABDM + NHCX
    hfrId: formData.hfrId,
    rohiniId: formData.rohiniId,
    nhcxProviderCode: formData.nhcxProviderCode,

    // Accreditations
    nabhAccredited: formData.nabhAccredited,
    nabhCertificateNumber: formData.nabhCertificateNumber,
    nablAccredited: formData.nablAccredited,
    nablCertificateNumber: formData.nablCertificateNumber,

    // Services & Hours
    services: formData.services,
    operatingHoursStart: formData.operatingHoursStart,
    operatingHoursEnd: formData.operatingHoursEnd,
    emergencyServices: formData.emergencyServices,

    // Contact Person (REQUIRED in DB)
    contactPersonName: formData.contactPersonName,
    contactPersonDesignation: formData.contactPersonDesignation,
    contactPersonPhone: formData.contactPersonPhone,
    contactPersonEmail: formData.contactPersonEmail,

    // Password (REQUIRED in DB)
    password: formData.password,

    // Consent (maps to backend columns)
    consentTerms: formData.consentTermsAccepted,
    consentDataSharing: formData.consentDataSharing,
    consentHfr: formData.consentHfrVerification,
    consentNhcx: formData.consentNhcxTerms,
    consentDataRetention: formData.dataRetentionConsent
};


        console.log('Sending registration data:', registrationData);

        try {
            const response = await axios.post(
                'http://localhost:8080/api/v1/diagnostic/register',
                registrationData
            );

            console.log('Registration response:', response.data);

            if (response.data.success) {
                alert('Registration successful! Your facility is under verification. You will be notified once approved.');
                navigate('/');
            } else {
                setError(response.data.message || 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Registration error:', error);
            console.error('Error response:', error.response?.data);
            const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please try again.';
            setError(errorMessage);
            alert('Error: ' + errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const getFacilityIcon = () => {
        switch (formData.facilityType) {
            case 'HOSPITAL': return '🏥';
            case 'CLINIC': return '🏨';
            case 'DIAGNOSTIC_CENTER': return '🔬';
            default: return '🏥';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="text-6xl mb-3">{getFacilityIcon()}</div>
                        <h1 className="text-4xl font-extrabold text-gray-900">Healthcare Facility Registration</h1>
                        <p className="text-gray-600 mt-2">ABDM HFR, NHCX & DPDP Act 2023/2025 Compliant</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Information Section */}
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">🏢 Basic Information</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Facility Type *
                                    </label>
                                    <select
                                        name="facilityType"
                                        value={formData.facilityType}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="HOSPITAL">Hospital</option>
                                        <option value="CLINIC">Clinic</option>
                                        <option value="DIAGNOSTIC_CENTER">Diagnostic Center</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Facility Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="facilityName"
                                        value={formData.facilityName}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone (10 digits) *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        pattern="[0-9]{10}"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* ABDM HFR & NHCX Compliance Section */}
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">🏥 ABDM HFR & NHCX Registration</h2>
                            {formData.facilityType === 'CLINIC' && (
                                <p className="text-sm text-blue-700 mb-4 bg-blue-100 p-3 rounded">
                                    ℹ️ For small clinics, these fields are optional but recommended for ABDM integration and insurance claims.
                                </p>
                            )}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        HFR ID (Health Facility Registry) {formData.facilityType === 'CLINIC' ? '(Optional)' : '(Recommended)'}
                                    </label>
                                    <input
                                        type="text"
                                        name="hfrId"
                                        value={formData.hfrId}
                                        onChange={handleChange}
                                        placeholder="ABDM Health Facility Registry ID"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        ROHINI ID {formData.facilityType === 'CLINIC' ? '(Optional)' : ''}
                                    </label>
                                    <input
                                        type="text"
                                        name="rohiniId"
                                        value={formData.rohiniId}
                                        onChange={handleChange}
                                        placeholder="Registry of Hospitals IN India"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        NHCX Provider Code {formData.facilityType === 'CLINIC' ? '(Optional - for insurance claims)' : ''}
                                    </label>
                                    <input
                                        type="text"
                                        name="nhcxProviderCode"
                                        value={formData.nhcxProviderCode}
                                        onChange={handleChange}
                                        placeholder="National Health Claim Exchange Code"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Accreditation Section */}
                        <div className="bg-green-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">🏆 Accreditations</h2>
                            {formData.facilityType === 'CLINIC' && (
                                <p className="text-sm text-green-700 mb-4 bg-green-100 p-3 rounded">
                                    ℹ️ For small clinics, accreditations are optional. They help build patient trust and may be required for empanelment with insurance providers.
                                </p>
                            )}
                            <div className="space-y-4">
                                <label className="flex items-center space-x-3">
                                    <input
                                        type="checkbox"
                                        name="nabhAccredited"
                                        checked={formData.nabhAccredited}
                                        onChange={handleChange}
                                        className="h-5 w-5 text-green-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        NABH (National Accreditation Board for Hospitals) Accredited {formData.facilityType === 'CLINIC' && '(Optional)'}
                                    </span>
                                </label>
                                {formData.nabhAccredited && (
                                    <div className="ml-8">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            NABH Certificate Number *
                                        </label>
                                        <input
                                            type="text"
                                            name="nabhCertificateNumber"
                                            value={formData.nabhCertificateNumber}
                                            onChange={handleChange}
                                            required={formData.nabhAccredited}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>
                                )}
                                
                                <label className="flex items-center space-x-3">
                                    <input
                                        type="checkbox"
                                        name="nablAccredited"
                                        checked={formData.nablAccredited}
                                        onChange={handleChange}
                                        className="h-5 w-5 text-green-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        NABL (National Accreditation Board for Testing) Accredited {formData.facilityType === 'DIAGNOSTIC_CENTER' && '(Recommended for Diagnostic Centers)'}
                                    </span>
                                </label>
                                {formData.nablAccredited && (
                                    <div className="ml-8">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            NABL Certificate Number *
                                        </label>
                                        <input
                                            type="text"
                                            name="nablCertificateNumber"
                                            value={formData.nablCertificateNumber}
                                            onChange={handleChange}
                                            required={formData.nablAccredited}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Services & Operations Section */}
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">🩺 Services & Operations</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Services Offered * (comma-separated)
                                    </label>
                                    <textarea
                                        name="services"
                                        value={formData.services}
                                        onChange={handleChange}
                                        placeholder="e.g., General Consultation, X-Ray, Blood Test, Surgery"
                                        required
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Operating Hours Start *
                                        </label>
                                        <input
                                            type="time"
                                            name="operatingHoursStart"
                                            value={formData.operatingHoursStart}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Operating Hours End *
                                        </label>
                                        <input
                                            type="time"
                                            name="operatingHoursEnd"
                                            value={formData.operatingHoursEnd}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                                <label className="flex items-center space-x-3">
                                    <input
                                        type="checkbox"
                                        name="emergencyServices"
                                        checked={formData.emergencyServices}
                                        onChange={handleChange}
                                        className="h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        24/7 Emergency Services Available
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Address Section */}
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">📍 Facility Address</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Address Line 1 *
                                    </label>
                                    <input
                                        type="text"
                                        name="addressLine1"
                                        value={formData.addressLine1}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="grid md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            City *
                                        </label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            State *
                                        </label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Pincode *
                                        </label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            value={formData.pincode}
                                            onChange={handleChange}
                                            pattern="[0-9]{6}"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                {/* Location Map Picker */}
                                <div className="mt-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        📍 Pinpoint Facility Location on Map *
                                    </label>
                                    <LocationMapPicker 
                                        onLocationSelect={handleLocationSelect}
                                        initialPosition={formData.latitude && formData.longitude ? {
                                            lat: formData.latitude,
                                            lng: formData.longitude
                                        } : null}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Contact Person Section */}
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">👤 Contact Person Details</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Person Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="contactPersonName"
                                        value={formData.contactPersonName}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Designation *
                                    </label>
                                    <input
                                        type="text"
                                        name="contactPersonDesignation"
                                        value={formData.contactPersonDesignation}
                                        onChange={handleChange}
                                        placeholder="e.g., Administrator, Manager"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Phone *
                                    </label>
                                    <input
                                        type="tel"
                                        name="contactPersonPhone"
                                        value={formData.contactPersonPhone}
                                        onChange={handleChange}
                                        pattern="[0-9]{10}"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="contactPersonEmail"
                                        value={formData.contactPersonEmail}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Password Section */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password *
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    minLength={8}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Confirm Password *
                                </label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {/* DPDP Act Consent Section */}
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 space-y-4">
                            <h3 className="text-lg font-bold text-blue-900 mb-4">
                                🔒 Facility Consent & Data Protection (DPDP Act 2023/2025)
                            </h3>
                            
                            <div className="space-y-3">
                                <label className="flex items-start space-x-3">
                                    <input
                                        type="checkbox"
                                        name="consentTermsAccepted"
                                        checked={formData.consentTermsAccepted}
                                        onChange={handleChange}
                                        required
                                        className="mt-1 h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        <strong>* I accept the Terms & Conditions</strong> and Privacy Policy for healthcare facilities
                                    </span>
                                </label>

                                <label className="flex items-start space-x-3">
                                    <input
                                        type="checkbox"
                                        name="consentDataSharing"
                                        checked={formData.consentDataSharing}
                                        onChange={handleChange}
                                        required
                                        className="mt-1 h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        <strong>* I consent to share facility data</strong> with patients, healthcare professionals, and insurance providers (ABDM & NHCX compliant)
                                    </span>
                                </label>

                                <label className="flex items-start space-x-3">
                                    <input
                                        type="checkbox"
                                        name="consentHfrVerification"
                                        checked={formData.consentHfrVerification}
                                        onChange={handleChange}
                                        className="mt-1 h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        I consent to HFR (Health Facility Registry) verification with ABDM
                                    </span>
                                </label>

                                <label className="flex items-start space-x-3">
                                    <input
                                        type="checkbox"
                                        name="consentNhcxTerms"
                                        checked={formData.consentNhcxTerms}
                                        onChange={handleChange}
                                        className="mt-1 h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        I consent to NHCX (National Health Claim Exchange) terms and conditions
                                    </span>
                                </label>

                                <label className="flex items-start space-x-3">
                                    <input
                                        type="checkbox"
                                        name="dataRetentionConsent"
                                        checked={formData.dataRetentionConsent}
                                        onChange={handleChange}
                                        className="mt-1 h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">
                                        I consent to retention of facility records as per DPDP Act and healthcare regulations
                                    </span>
                                </label>
                            </div>

                            <div className="bg-white border border-blue-300 rounded-lg p-3 mt-4">
                                <p className="text-xs text-gray-600">
                                    <strong>Your Rights:</strong> You can update consent preferences, request data deletion, or export facility data anytime from your admin panel as per DPDP Act 2023/2025. Your facility credentials will be verified before account activation.
                                </p>
                            </div>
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
                            className={`w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg text-lg font-semibold text-white 
                                ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {loading ? 'Registering...' : `Register ${formData.facilityType.replace('_', ' ')}`}
                        </button>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="font-medium text-blue-600 hover:text-blue-500"
                                >
                                    Back to Login
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default FacilityRegistration;
