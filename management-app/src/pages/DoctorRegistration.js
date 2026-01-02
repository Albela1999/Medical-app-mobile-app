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
    validateHPRId,
    validateLicenseNumber,
    validateNMCRegistration,
    validatePincode,
    getPasswordStrength,
    getValidationMessage 
} from '../utils/formValidation';

/**
 * Doctor Registration Form
 * Compliant with: HPR (Health Professional Registry), NMC, ABDM, DPDP Act 2023/2025
 */
const DoctorRegistration = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [passwordStrength, setPasswordStrength] = useState(null);
    
    const [formData, setFormData] = useState({
        // Personal Information
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'MALE',
        password: '',
        confirmPassword: '',
        
        // Professional Information (HPR Compliant)
        hprId: '', // Health Professional Registry ID (Optional but recommended)
        nmcRegistrationNumber: '', // National Medical Commission (Mandatory)
        stateMedicalCouncil: '', // State Medical Council Name (Mandatory)
        councilRegistrationYear: '', // Year of registration (Mandatory)
        licenseNumber: '', // Medical Practice License (Mandatory)
        licenseValidUntil: '', // License expiry date (Mandatory)
        
        // Specialization & Qualifications
        specialization: '',
        qualification: '', // e.g., MBBS, MD, MS
        experience: '', // Years of experience
        consultationFee: '',
        
        // Work Location
        hospitalAffiliation: '', // Facility name
        hfrId: '', // Health Facility Registry ID (if applicable)
        workAddressLine1: '',
        workAddressLine2: '',
        workCity: '',
        workState: '',
        workPincode: '',
        
        // Contact & Availability
        emergencyContact: '',
        preferredLanguage: 'English',
        
        // DPDP Act 2023/2025 Compliance
        consentTermsAccepted: false,
        consentCodeOfConduct: false,
        consentDataSharing: false,
        consentAbdmLinking: false,
        dataRetentionAcknowledged: false
    });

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

        // Real-time password strength check
        if (name === 'password') {
            setPasswordStrength(getPasswordStrength(value));
        }

        // Real-time validation
        if (value && !checked) {
            const errorMsg = getValidationMessage(name, value);
            if (errorMsg) {
                setFieldErrors({
                    ...fieldErrors,
                    [name]: errorMsg
                });
            }
        }
    };

    const validateForm = () => {
        const errors = {};
        
        // Basic field validation
        if (!formData.firstName.trim()) {
            errors.firstName = 'First name is required';
        }
        
        if (!formData.lastName.trim()) {
            errors.lastName = 'Last name is required';
        }
        
        // Email validation
        if (!validateEmail(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }
        
        // Phone validation
        if (!validatePhone(formData.phone)) {
            errors.phone = 'Please enter a valid 10-digit phone number starting with 6-9';
        }
        
        // Password validation
        if (!validatePassword(formData.password)) {
            errors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
        }
        
        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }
        
        // HPR ID validation (optional but if provided, must be valid)
        if (formData.hprId && !validateHPRId(formData.hprId)) {
            errors.hprId = 'Please enter a valid HPR ID';
        }
        
        // NMC Registration validation (mandatory)
        if (!validateNMCRegistration(formData.nmcRegistrationNumber)) {
            errors.nmcRegistrationNumber = 'NMC Registration Number is required';
        }
        
        // License Number validation (mandatory)
        if (!validateLicenseNumber(formData.licenseNumber)) {
            errors.licenseNumber = 'Valid medical license number is required';
        }
        
        // Mandatory fields
        if (!formData.stateMedicalCouncil) {
            errors.stateMedicalCouncil = 'State Medical Council is required';
        }
        
        if (!formData.councilRegistrationYear || formData.councilRegistrationYear > new Date().getFullYear()) {
            errors.councilRegistrationYear = 'Valid registration year is required';
        }
        
        if (!formData.licenseValidUntil) {
            errors.licenseValidUntil = 'License validity date is required';
        }
        
        if (!formData.specialization) {
            errors.specialization = 'Specialization is required';
        }
        
        if (!formData.qualification) {
            errors.qualification = 'Medical qualification is required';
        }
        
        // Work Pincode validation
        if (formData.workPincode && !validatePincode(formData.workPincode)) {
            errors.workPincode = 'Please enter a valid 6-digit PIN code';
        }
        
        // Consent validations (DPDP Act)
        if (!formData.consentTermsAccepted) {
            errors.consentTermsAccepted = 'You must accept the Terms & Conditions';
        }
        
        if (!formData.consentCodeOfConduct) {
            errors.consentCodeOfConduct = 'You must accept the Medical Code of Conduct';
        }
        
        if (!formData.consentDataSharing) {
            errors.consentDataSharing = 'Data sharing consent is required for professional registration';
        }
        
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        if (!validateForm()) {
            setError('Please fix the errors in the form before submitting');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        
        setLoading(true);

        const registrationData = {
            ...formData,
            consentTimestamp: new Date().toISOString(),
            dpdpCompliant: true,
            hprCompliant: true,
            nmcCompliant: true,
            practitionerRole: 'doctor'
        };
        delete registrationData.confirmPassword;

        try {
            const response = await axios.post(
                'http://localhost:8080/api/doctors/register',
                registrationData
            );

            if (response.data.success || response.status === 200 || response.status === 201) {
                setSuccess('Registration successful! Your account is pending verification by the medical council. You will receive an email notification once approved.');
                setTimeout(() => navigate('/'), 3000);
            }
        } catch (error) {
            console.error('Registration error:', error);
            setError(error.response?.data?.message || 'Registration failed. Please try again or contact support.');
        } finally {
            setLoading(false);
        }
    };

    const specializationOptions = [
        { value: '', label: 'Select Specialization' },
        { value: 'GENERAL_MEDICINE', label: 'General Medicine' },
        { value: 'CARDIOLOGY', label: 'Cardiology' },
        { value: 'ORTHOPEDICS', label: 'Orthopedics' },
        { value: 'PEDIATRICS', label: 'Pediatrics' },
        { value: 'GYNECOLOGY', label: 'Gynecology & Obstetrics' },
        { value: 'DERMATOLOGY', label: 'Dermatology' },
        { value: 'NEUROLOGY', label: 'Neurology' },
        { value: 'PSYCHIATRY', label: 'Psychiatry' },
        { value: 'RADIOLOGY', label: 'Radiology' },
        { value: 'ANESTHESIOLOGY', label: 'Anesthesiology' },
        { value: 'SURGERY', label: 'General Surgery' },
        { value: 'OPHTHALMOLOGY', label: 'Ophthalmology' },
        { value: 'ENT', label: 'ENT (Ear, Nose, Throat)' },
        { value: 'DENTISTRY', label: 'Dentistry' },
        { value: 'PULMONOLOGY', label: 'Pulmonology' },
        { value: 'NEPHROLOGY', label: 'Nephrology' },
        { value: 'GASTROENTEROLOGY', label: 'Gastroenterology' },
        { value: 'ENDOCRINOLOGY', label: 'Endocrinology' },
        { value: 'ONCOLOGY', label: 'Oncology' },
        { value: 'OTHER', label: 'Other' }
    ];

    const stateMedicalCouncils = [
        { value: '', label: 'Select State Medical Council' },
        { value: 'MAHARASHTRA', label: 'Maharashtra Medical Council' },
        { value: 'DELHI', label: 'Delhi Medical Council' },
        { value: 'KARNATAKA', label: 'Karnataka Medical Council' },
        { value: 'TAMIL_NADU', label: 'Tamil Nadu Medical Council' },
        { value: 'WEST_BENGAL', label: 'West Bengal Medical Council' },
        { value: 'GUJARAT', label: 'Gujarat Medical Council' },
        { value: 'RAJASTHAN', label: 'Rajasthan Medical Council' },
        { value: 'UTTAR_PRADESH', label: 'Uttar Pradesh Medical Council' },
        { value: 'KERALA', label: 'Kerala Medical Council' },
        { value: 'ANDHRA_PRADESH', label: 'Andhra Pradesh Medical Council' },
        { value: 'TELANGANA', label: 'Telangana Medical Council' },
        { value: 'MADHYA_PRADESH', label: 'Madhya Pradesh Medical Council' },
        { value: 'PUNJAB', label: 'Punjab Medical Council' },
        { value: 'HARYANA', label: 'Haryana Medical Council' },
        { value: 'BIHAR', label: 'Bihar Medical Council' },
        { value: 'ODISHA', label: 'Odisha Council of Medical Registration' },
        { value: 'ASSAM', label: 'Assam Medical Council' },
        { value: 'JHARKHAND', label: 'Jharkhand Medical Council' },
        { value: 'CHHATTISGARH', label: 'Chhattisgarh Medical Council' },
        { value: 'UTTARAKHAND', label: 'Uttarakhand Medical Council' },
        { value: 'HIMACHAL_PRADESH', label: 'Himachal Pradesh Medical Council' },
        { value: 'GOA', label: 'Goa Medical Council' },
        { value: 'OTHER', label: 'Other State Council' }
    ];

    const genderOptions = [
        { value: 'MALE', label: 'Male' },
        { value: 'FEMALE', label: 'Female' },
        { value: 'OTHER', label: 'Other' }
    ];

    const languageOptions = [
        { value: 'English', label: 'English' },
        { value: 'Hindi', label: 'Hindi' },
        { value: 'Marathi', label: 'Marathi' },
        { value: 'Tamil', label: 'Tamil' },
        { value: 'Telugu', label: 'Telugu' },
        { value: 'Kannada', label: 'Kannada' },
        { value: 'Malayalam', label: 'Malayalam' },
        { value: 'Bengali', label: 'Bengali' },
        { value: 'Gujarati', label: 'Gujarati' },
        { value: 'Punjabi', label: 'Punjabi' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-extrabold text-gray-900">Doctor Registration</h1>
                        <p className="text-gray-600 mt-2">HPR, NMC & DPDP Act 2023/2025 Compliant</p>
                        <p className="text-sm text-blue-600 mt-1">Register with Health Professional Registry</p>
                    </div>

                    {error && <Alert type="error" message={error} onClose={() => setError('')} />}
                    {success && <Alert type="success" message={success} />}

                    <form onSubmit={handleSubmit}>
                        {/* Personal Information */}
                        <FormSection 
                            title="Personal Information" 
                            description="Basic details as per government-issued ID"
                        >
                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField
                                    label="First Name"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    error={fieldErrors.firstName}
                                    required
                                    autoComplete="given-name"
                                />
                                <InputField
                                    label="Last Name"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    error={fieldErrors.lastName}
                                    required
                                    autoComplete="family-name"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    error={fieldErrors.email}
                                    required
                                    autoComplete="email"
                                    helperText="Professional email address"
                                />
                                <InputField
                                    label="Phone"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    error={fieldErrors.phone}
                                    required
                                    pattern="[6-9][0-9]{9}"
                                    maxLength="10"
                                    autoComplete="tel"
                                    helperText="10-digit mobile number"
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <InputField
                                    label="Date of Birth"
                                    name="dateOfBirth"
                                    type="date"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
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
                                    error={fieldErrors.gender}
                                    required
                                />
                                <InputField
                                    label="Emergency Contact"
                                    name="emergencyContact"
                                    type="tel"
                                    value={formData.emergencyContact}
                                    onChange={handleChange}
                                    error={fieldErrors.emergencyContact}
                                    pattern="[6-9][0-9]{9}"
                                    maxLength="10"
                                />
                            </div>
                        </FormSection>

                        {/* Professional Credentials (HPR & NMC Compliant) */}
                        <FormSection 
                            title="Professional Credentials" 
                            description="Registration details as per National Medical Commission (NMC) and Health Professional Registry (HPR)"
                        >
                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField
                                    label="HPR ID (Health Professional Registry)"
                                    name="hprId"
                                    value={formData.hprId}
                                    onChange={handleChange}
                                    error={fieldErrors.hprId}
                                    helperText="Optional but recommended for ABDM integration"
                                    placeholder="e.g., HPR-IN-1234567890"
                                />
                                <InputField
                                    label="NMC Registration Number"
                                    name="nmcRegistrationNumber"
                                    value={formData.nmcRegistrationNumber}
                                    onChange={handleChange}
                                    error={fieldErrors.nmcRegistrationNumber}
                                    required
                                    helperText="National Medical Commission registration"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <SelectField
                                    label="State Medical Council"
                                    name="stateMedicalCouncil"
                                    value={formData.stateMedicalCouncil}
                                    onChange={handleChange}
                                    options={stateMedicalCouncils}
                                    error={fieldErrors.stateMedicalCouncil}
                                    required
                                />
                                <InputField
                                    label="Council Registration Year"
                                    name="councilRegistrationYear"
                                    type="number"
                                    value={formData.councilRegistrationYear}
                                    onChange={handleChange}
                                    error={fieldErrors.councilRegistrationYear}
                                    required
                                    min="1950"
                                    max={new Date().getFullYear()}
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField
                                    label="Medical License Number"
                                    name="licenseNumber"
                                    value={formData.licenseNumber}
                                    onChange={handleChange}
                                    error={fieldErrors.licenseNumber}
                                    required
                                    helperText="Current valid medical practice license"
                                />
                                <InputField
                                    label="License Valid Until"
                                    name="licenseValidUntil"
                                    type="date"
                                    value={formData.licenseValidUntil}
                                    onChange={handleChange}
                                    error={fieldErrors.licenseValidUntil}
                                    required
                                    helperText="License expiration date"
                                />
                            </div>
                        </FormSection>

                        {/* Specialization & Qualifications */}
                        <FormSection 
                            title="Specialization & Qualifications" 
                            description="Professional expertise and educational background"
                        >
                            <div className="grid md:grid-cols-2 gap-6">
                                <SelectField
                                    label="Specialization"
                                    name="specialization"
                                    value={formData.specialization}
                                    onChange={handleChange}
                                    options={specializationOptions}
                                    error={fieldErrors.specialization}
                                    required
                                />
                                <InputField
                                    label="Qualification"
                                    name="qualification"
                                    value={formData.qualification}
                                    onChange={handleChange}
                                    error={fieldErrors.qualification}
                                    required
                                    placeholder="e.g., MBBS, MD, MS, DNB"
                                    helperText="Highest medical degree"
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <InputField
                                    label="Years of Experience"
                                    name="experience"
                                    type="number"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    error={fieldErrors.experience}
                                    min="0"
                                    max="60"
                                    helperText="Total years in medical practice"
                                />
                                <InputField
                                    label="Consultation Fee (₹)"
                                    name="consultationFee"
                                    type="number"
                                    value={formData.consultationFee}
                                    onChange={handleChange}
                                    error={fieldErrors.consultationFee}
                                    min="0"
                                    placeholder="e.g., 500"
                                />
                                <SelectField
                                    label="Preferred Language"
                                    name="preferredLanguage"
                                    value={formData.preferredLanguage}
                                    onChange={handleChange}
                                    options={languageOptions}
                                    error={fieldErrors.preferredLanguage}
                                />
                            </div>
                        </FormSection>

                        {/* Work Location & Facility Details */}
                        <FormSection 
                            title="Work Location" 
                            description="Primary practice location and facility affiliation"
                        >
                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField
                                    label="Hospital/Clinic Affiliation"
                                    name="hospitalAffiliation"
                                    value={formData.hospitalAffiliation}
                                    onChange={handleChange}
                                    error={fieldErrors.hospitalAffiliation}
                                    placeholder="Name of primary practice facility"
                                />
                                <InputField
                                    label="HFR ID (Health Facility Registry)"
                                    name="hfrId"
                                    value={formData.hfrId}
                                    onChange={handleChange}
                                    error={fieldErrors.hfrId}
                                    helperText="If facility is registered with HFR"
                                />
                            </div>

                            <InputField
                                label="Work Address Line 1"
                                name="workAddressLine1"
                                value={formData.workAddressLine1}
                                onChange={handleChange}
                                error={fieldErrors.workAddressLine1}
                                placeholder="Building/Street"
                            />

                            <InputField
                                label="Work Address Line 2"
                                name="workAddressLine2"
                                value={formData.workAddressLine2}
                                onChange={handleChange}
                                error={fieldErrors.workAddressLine2}
                                placeholder="Area/Locality (Optional)"
                            />

                            <div className="grid md:grid-cols-3 gap-6">
                                <InputField
                                    label="City"
                                    name="workCity"
                                    value={formData.workCity}
                                    onChange={handleChange}
                                    error={fieldErrors.workCity}
                                />
                                <InputField
                                    label="State"
                                    name="workState"
                                    value={formData.workState}
                                    onChange={handleChange}
                                    error={fieldErrors.workState}
                                />
                                <InputField
                                    label="PIN Code"
                                    name="workPincode"
                                    value={formData.workPincode}
                                    onChange={handleChange}
                                    error={fieldErrors.workPincode}
                                    pattern="[1-9][0-9]{5}"
                                    maxLength="6"
                                />
                            </div>
                        </FormSection>

                        {/* Security */}
                        <FormSection title="Account Security" description="Create a strong password for your account">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <InputField
                                        label="Password"
                                        name="password"
                                        type="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        error={fieldErrors.password}
                                        required
                                        autoComplete="new-password"
                                        helperText="Min 8 characters, 1 uppercase, 1 number, 1 special character"
                                    />
                                    {passwordStrength && formData.password && (
                                        <div className="mt-2">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-sm text-gray-600">Password Strength:</span>
                                                <span className={`text-sm font-semibold text-${passwordStrength.color}-600`}>
                                                    {passwordStrength.text}
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div 
                                                    className={`bg-${passwordStrength.color}-600 h-2 rounded-full transition-all`}
                                                    style={{ width: `${passwordStrength.level === 'weak' ? '33%' : passwordStrength.level === 'medium' ? '66%' : '100%'}` }}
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
                                    error={fieldErrors.confirmPassword}
                                    required
                                    autoComplete="new-password"
                                />
                            </div>
                        </FormSection>

                        {/* DPDP Act 2023/2025 Consent Management */}
                        <FormSection 
                            title="Consent & Data Privacy (DPDP Act 2023/2025)" 
                            description="Your consent is required for data processing and professional registration"
                        >
                            <div className="space-y-4 bg-blue-50 p-6 rounded-lg border border-blue-200">
                                <CheckboxField
                                    label="I accept the Terms & Conditions and Privacy Policy"
                                    name="consentTermsAccepted"
                                    checked={formData.consentTermsAccepted}
                                    onChange={handleChange}
                                    error={fieldErrors.consentTermsAccepted}
                                    required
                                    helperText="You must read and accept our terms to proceed"
                                />
                                
                                <CheckboxField
                                    label="I agree to abide by the Medical Code of Conduct and Professional Ethics"
                                    name="consentCodeOfConduct"
                                    checked={formData.consentCodeOfConduct}
                                    onChange={handleChange}
                                    error={fieldErrors.consentCodeOfConduct}
                                    required
                                    helperText="Required for medical professional registration"
                                />
                                
                                <CheckboxField
                                    label="I consent to sharing my professional data with regulatory bodies (NMC, State Medical Council, HPR)"
                                    name="consentDataSharing"
                                    checked={formData.consentDataSharing}
                                    onChange={handleChange}
                                    error={fieldErrors.consentDataSharing}
                                    required
                                    helperText="Required for verification and compliance"
                                />
                                
                                <CheckboxField
                                    label="I consent to link my profile with ABDM (Ayushman Bharat Digital Mission) for digital health records"
                                    name="consentAbdmLinking"
                                    checked={formData.consentAbdmLinking}
                                    onChange={handleChange}
                                    helperText="Optional but recommended for digital health ecosystem integration"
                                />
                                
                                <CheckboxField
                                    label="I acknowledge the data retention policy (7 years as per medical records regulations)"
                                    name="dataRetentionAcknowledged"
                                    checked={formData.dataRetentionAcknowledged}
                                    onChange={handleChange}
                                    helperText="Your data will be retained as per legal requirements"
                                />

                                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
                                    <p className="text-sm text-yellow-800">
                                        <strong>Note:</strong> As per DPDP Act 2023/2025, you have the right to:
                                        withdraw consent, access your data, request corrections, and data portability.
                                    </p>
                                </div>
                            </div>
                        </FormSection>

                        {/* Submit Button */}
                        <div className="mt-8">
                            <LoadingButton
                                type="submit"
                                loading={loading}
                                disabled={loading}
                                fullWidth
                                variant="primary"
                            >
                                Register as Healthcare Professional
                            </LoadingButton>
                            
                            <p className="text-center text-sm text-gray-600 mt-4">
                                Already have an account?{' '}
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="text-blue-600 hover:text-blue-700 font-medium"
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

export default DoctorRegistration;
