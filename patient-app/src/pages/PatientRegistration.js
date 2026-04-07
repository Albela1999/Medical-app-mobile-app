import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    InputField,
    SelectField,
    CheckboxField,
    LoadingButton,
    FormSection,
    Alert
} from '../components/FormComponents';
import {
    validateEmail,
    validatePhone,
    validatePassword,
    validatePincode,
    getPasswordStrength,
    getValidationMessage
} from '../utils/formValidation';

const PatientRegistration = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState({ show: false, type: '', message: '' });
    
    const [formData, setFormData] = useState({
        // Personal Information
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'MALE',
        bloodGroup: 'O_POSITIVE',
        
        // Address
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India',
        
        // Security
        password: '',
        confirmPassword: '',
        
        // ABDM (Optional)
        abhaId: '',
        
        // DPDP Act 2023/2025 Compliance
        consentDataSharing: false,
        consentAbdmLinking: false,
        consentTermsAccepted: false,
        dataRetentionConsent: false,
        marketingConsent: false
    });

    const [fieldErrors, setFieldErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;
        
        setFormData({
            ...formData,
            [name]: newValue
        });

        // Clear field error when user starts typing
        if (fieldErrors[name]) {
            setFieldErrors({
                ...fieldErrors,
                [name]: ''
            });
        }

        // Real-time validation for specific fields
        if (touched[name]) {
            validateField(name, newValue);
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({
            ...touched,
            [name]: true
        });
        validateField(name, value);
    };

    const validateField = (name, value) => {
        let error = '';

        switch (name) {
            case 'email':
                if (value && !validateEmail(value)) {
                    error = getValidationMessage('email', value);
                }
                break;
            case 'phone':
                if (value && !validatePhone(value)) {
                    error = getValidationMessage('phone', value);
                }
                break;
            case 'password':
                if (value && !validatePassword(value)) {
                    error = getValidationMessage('password', value);
                }
                break;
            case 'confirmPassword':
                if (value && value !== formData.password) {
                    error = 'Passwords do not match';
                }
                break;
            case 'pincode':
                if (value && !validatePincode(value)) {
                    error = getValidationMessage('pincode', value);
                }
                break;
            default:
                break;
        }

        setFieldErrors({
            ...fieldErrors,
            [name]: error
        });

        return error === '';
    };

    const validateForm = () => {
        const errors = {};

        // Required fields
        if (!formData.firstName.trim()) errors.firstName = 'First name is required';
        if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
        if (!formData.email.trim()) errors.email = 'Email is required';
        else if (!validateEmail(formData.email)) errors.email = getValidationMessage('email', formData.email);
        
        if (!formData.phone.trim()) errors.phone = 'Phone number is required';
        else if (!validatePhone(formData.phone)) errors.phone = getValidationMessage('phone', formData.phone);
        
        if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
        if (!formData.addressLine1.trim()) errors.addressLine1 = 'Address is required';
        if (!formData.city.trim()) errors.city = 'City is required';
        if (!formData.state.trim()) errors.state = 'State is required';
        
        if (!formData.pincode.trim()) errors.pincode = 'PIN code is required';
        else if (!validatePincode(formData.pincode)) errors.pincode = getValidationMessage('pincode', formData.pincode);
        
        if (!formData.password) errors.password = 'Password is required';
        else if (!validatePassword(formData.password)) errors.password = getValidationMessage('password', formData.password);
        
        if (!formData.confirmPassword) errors.confirmPassword = 'Please confirm your password';
        else if (formData.password !== formData.confirmPassword) errors.confirmPassword = 'Passwords do not match';
        
        // DPDP Compliance - Required consents
        if (!formData.consentTermsAccepted) {
            errors.consentTermsAccepted = 'You must accept the Terms & Conditions';
        }
        if (!formData.consentDataSharing) {
            errors.consentDataSharing = 'Data sharing consent is required for healthcare services';
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ show: false, type: '', message: '' });

    if (!validateForm()) {
        setAlert({
            show: true,
            type: 'error',
            message: 'Please fix all errors before submitting'
        });
        return;
    }

    setLoading(true);

    const registrationData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,
        addressLine1: formData.addressLine1,
        addressLine2: formData.addressLine2,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        abhaId: formData.abhaId,

        // 🔥 IMPORTANT
        consentForDataProcessing: formData.consentDataSharing,
        dataSharingConsent: formData.consentDataSharing,
        consentTermsAccepted: formData.consentTermsAccepted,
        consentAbdmLinking: formData.consentAbdmLinking,
        marketingConsent: formData.marketingConsent,

        consentTimestamp: new Date().toISOString(),
        gdprCompliant: true,
        dpdpCompliant: true
    };

    try {
        const response = await axios.post(
            "http://localhost:8080/patients/register", // ✅ FIXED URL
            registrationData
        );

        setAlert({
            show: true,
            type: 'success',
            message: 'Registration successful!'
        });

        console.log("SUCCESS:", response.data);

        setTimeout(() => navigate('/book'), 2000);

    } catch (error) {
        console.error(error);

        setAlert({
            show: true,
            type: 'error',
            message:
                error.response?.data?.message ||
                "Backend not running or wrong URL"
        });
    } finally {
        setLoading(false);
    }
};

    const passwordStrength = formData.password ? getPasswordStrength(formData.password) : null;

    const genderOptions = [
        { value: 'MALE', label: 'Male' },
        { value: 'FEMALE', label: 'Female' },
        { value: 'OTHER', label: 'Other' }
    ];

    const bloodGroupOptions = [
        { value: 'A_POSITIVE', label: 'A+' },
        { value: 'A_NEGATIVE', label: 'A-' },
        { value: 'B_POSITIVE', label: 'B+' },
        { value: 'B_NEGATIVE', label: 'B-' },
        { value: 'O_POSITIVE', label: 'O+' },
        { value: 'O_NEGATIVE', label: 'O-' },
        { value: 'AB_POSITIVE', label: 'AB+' },
        { value: 'AB_NEGATIVE', label: 'AB-' }
    ];

    const indianStates = [
        { value: '', label: 'Select State' },
        { value: 'Andhra Pradesh', label: 'Andhra Pradesh' },
        { value: 'Arunachal Pradesh', label: 'Arunachal Pradesh' },
        { value: 'Assam', label: 'Assam' },
        { value: 'Bihar', label: 'Bihar' },
        { value: 'Chhattisgarh', label: 'Chhattisgarh' },
        { value: 'Goa', label: 'Goa' },
        { value: 'Gujarat', label: 'Gujarat' },
        { value: 'Haryana', label: 'Haryana' },
        { value: 'Himachal Pradesh', label: 'Himachal Pradesh' },
        { value: 'Jharkhand', label: 'Jharkhand' },
        { value: 'Karnataka', label: 'Karnataka' },
        { value: 'Kerala', label: 'Kerala' },
        { value: 'Madhya Pradesh', label: 'Madhya Pradesh' },
        { value: 'Maharashtra', label: 'Maharashtra' },
        { value: 'Manipur', label: 'Manipur' },
        { value: 'Meghalaya', label: 'Meghalaya' },
        { value: 'Mizoram', label: 'Mizoram' },
        { value: 'Nagaland', label: 'Nagaland' },
        { value: 'Odisha', label: 'Odisha' },
        { value: 'Punjab', label: 'Punjab' },
        { value: 'Rajasthan', label: 'Rajasthan' },
        { value: 'Sikkim', label: 'Sikkim' },
        { value: 'Tamil Nadu', label: 'Tamil Nadu' },
        { value: 'Telangana', label: 'Telangana' },
        { value: 'Tripura', label: 'Tripura' },
        { value: 'Uttar Pradesh', label: 'Uttar Pradesh' },
        { value: 'Uttarakhand', label: 'Uttarakhand' },
        { value: 'West Bengal', label: 'West Bengal' },
        { value: 'Delhi', label: 'Delhi' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Patient Registration</h1>
                        <p className="text-gray-600">ABDM & DPDP Act 2023/2025 Compliant</p>
                    </div>

                    {/* Alert */}
                    {alert.show && (
                        <Alert
                            type={alert.type}
                            message={alert.message}
                            onClose={() => setAlert({ show: false, type: '', message: '' })}
                        />
                    )}

                    <form onSubmit={handleSubmit} noValidate>
                        {/* Personal Information */}
                        <FormSection
                            title="Personal Information"
                            description="Please provide your basic details"
                        >
                            <div className="grid md:grid-cols-2 gap-4">
                                <InputField
                                    label="First Name"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.firstName}
                                    required
                                    autoComplete="given-name"
                                    placeholder="Enter your first name"
                                />

                                <InputField
                                    label="Last Name"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.lastName}
                                    required
                                    autoComplete="family-name"
                                    placeholder="Enter your last name"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <InputField
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.email}
                                    required
                                    autoComplete="email"
                                    placeholder="your.email@example.com"
                                    helperText="We'll never share your email with anyone"
                                />

                                <InputField
                                    label="Phone Number"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.phone}
                                    required
                                    pattern="[6-9][0-9]{9}"
                                    maxLength="10"
                                    autoComplete="tel"
                                    placeholder="9876543210"
                                    helperText="10-digit Indian mobile number"
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                                <InputField
                                    label="Date of Birth"
                                    name="dateOfBirth"
                                    type="date"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.dateOfBirth}
                                    required
                                    autoComplete="bday"
                                />

                                <SelectField
                                    label="Gender"
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    options={genderOptions}
                                    required
                                />

                                <SelectField
                                    label="Blood Group"
                                    name="bloodGroup"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                    options={bloodGroupOptions}
                                    helperText="Optional"
                                />
                            </div>
                        </FormSection>

                        {/* Address Information */}
                        <FormSection
                            title="Address Information"
                            description="Your residential address details"
                        >
                            <InputField
                                label="Address Line 1"
                                name="addressLine1"
                                value={formData.addressLine1}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={fieldErrors.addressLine1}
                                required
                                autoComplete="address-line1"
                                placeholder="House/Flat No., Building Name, Street"
                            />

                            <InputField
                                label="Address Line 2"
                                name="addressLine2"
                                value={formData.addressLine2}
                                onChange={handleChange}
                                autoComplete="address-line2"
                                placeholder="Locality, Landmark (Optional)"
                            />

                            <div className="grid md:grid-cols-3 gap-4">
                                <InputField
                                    label="City"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.city}
                                    required
                                    autoComplete="address-level2"
                                    placeholder="City name"
                                />

                                <SelectField
                                    label="State"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    options={indianStates}
                                    error={fieldErrors.state}
                                    required
                                />

                                <InputField
                                    label="PIN Code"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.pincode}
                                    required
                                    pattern="[1-9][0-9]{5}"
                                    maxLength="6"
                                    autoComplete="postal-code"
                                    placeholder="110001"
                                    helperText="6-digit PIN code"
                                />
                            </div>
                        </FormSection>

                        {/* ABDM Integration (Optional) */}
                        <FormSection
                            title="ABDM Integration"
                            description="Link your Ayushman Bharat Health Account (Optional)"
                        >
                            <InputField
                                label="ABHA ID"
                                name="abhaId"
                                value={formData.abhaId}
                                onChange={handleChange}
                                placeholder="XX-XXXX-XXXX-XXXX"
                                helperText="14-digit ABHA number (Optional - can be linked later)"
                            />
                        </FormSection>

                        {/* Security */}
                        <FormSection
                            title="Account Security"
                            description="Create a strong password for your account"
                        >
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <InputField
                                        label="Password"
                                        name="password"
                                        type="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={fieldErrors.password}
                                        required
                                        autoComplete="new-password"
                                        placeholder="Create a strong password"
                                        helperText="Min 8 chars, uppercase, lowercase, number, special char"
                                    />
                                    {passwordStrength && (
                                        <div className="mt-2">
                                            <div className="flex items-center justify-between text-sm mb-1">
                                                <span>Password Strength:</span>
                                                <span style={{ color: passwordStrength.color }} className="font-semibold">
                                                    {passwordStrength.text}
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="h-2 rounded-full transition-all"
                                                    style={{
                                                        width: `${passwordStrength.level === 'weak' ? '33%' : passwordStrength.level === 'medium' ? '66%' : '100%'}`,
                                                        backgroundColor: passwordStrength.color
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <InputField
                                    label="Confirm Password"
                                    name="confirmPassword"
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={fieldErrors.confirmPassword}
                                    required
                                    autoComplete="new-password"
                                    placeholder="Re-enter your password"
                                />
                            </div>
                        </FormSection>

                        {/* DPDP Act 2023/2025 Consent Management */}
                        <FormSection
                            title="Data Privacy & Consent (DPDP Act 2023/2025)"
                            description="Please review and provide your consent"
                        >
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                                <p className="text-sm text-blue-800">
                                    <strong>Your Privacy Matters:</strong> We are committed to protecting your personal health information
                                    in accordance with the Digital Personal Data Protection Act 2023/2025.
                                </p>
                            </div>

                            <CheckboxField
                                label="I accept the Terms & Conditions and Privacy Policy"
                                name="consentTermsAccepted"
                                checked={formData.consentTermsAccepted}
                                onChange={handleChange}
                                error={fieldErrors.consentTermsAccepted}
                                required
                                helperText="You must agree to our terms to create an account"
                            />

                            <CheckboxField
                                label="I consent to data sharing for healthcare services"
                                name="consentDataSharing"
                                checked={formData.consentDataSharing}
                                onChange={handleChange}
                                error={fieldErrors.consentDataSharing}
                                required
                                helperText="Required to provide medical consultations and treatments"
                            />

                            <CheckboxField
                                label="I consent to link my ABHA (Ayushman Bharat Health Account)"
                                name="consentAbdmLinking"
                                checked={formData.consentAbdmLinking}
                                onChange={handleChange}
                                helperText="Optional - Enables digital health record access across India"
                            />

                            <CheckboxField
                                label="I acknowledge data retention policies"
                                name="dataRetentionConsent"
                                checked={formData.dataRetentionConsent}
                                onChange={handleChange}
                                helperText="Optional - Your data will be retained as per legal requirements"
                            />

                            <CheckboxField
                                label="I consent to receive marketing communications"
                                name="marketingConsent"
                                checked={formData.marketingConsent}
                                onChange={handleChange}
                                helperText="Optional - Health tips, offers, and updates (you can unsubscribe anytime)"
                            />
                        </FormSection>

                        {/* Submit Button */}
                        <div className="mt-8 flex gap-4">
                            <LoadingButton
                                type="button"
                                variant="secondary"
                                onClick={() => navigate(-1)}
                                disabled={loading}
                            >
                                Back
                            </LoadingButton>

                            <LoadingButton
                                type="submit"
                                variant="primary"
                                loading={loading}
                                fullWidth
                            >
                                Register Account
                            </LoadingButton>
                        </div>

                        <p className="text-center text-sm text-gray-600 mt-6">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/book')}
                                className="text-blue-600 hover:text-blue-700 font-semibold"
                            >
                                Sign In
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PatientRegistration;
