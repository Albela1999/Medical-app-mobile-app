/**
 * Form Validation Utilities
 * Provides reusable validation functions for registration forms
 */

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePhone = (phone) => {
    // Indian phone number: 10 digits
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
};

export const validatePassword = (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special char
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
};

export const validatePincode = (pincode) => {
    // Indian pincode: 6 digits
    const pincodeRegex = /^[1-9][0-9]{5}$/;
    return pincodeRegex.test(pincode);
};

export const validateABHAId = (abhaId) => {
    if (!abhaId) return true; // Optional field
    // ABHA format: 14 digits (XX-XXXX-XXXX-XXXX)
    const abhaRegex = /^\d{2}-\d{4}-\d{4}-\d{4}$|^\d{14}$/;
    return abhaRegex.test(abhaId);
};

export const validateHPRId = (hprId) => {
    if (!hprId) return true; // Optional field
    // HPR ID format validation (if known)
    return hprId.length >= 10;
};

export const validateLicenseNumber = (licenseNumber) => {
    if (!licenseNumber) return false;
    // Basic validation: alphanumeric, 5-20 characters
    const licenseRegex = /^[A-Z0-9]{5,20}$/i;
    return licenseRegex.test(licenseNumber);
};

export const validateNMCRegistration = (nmcNumber) => {
    if (!nmcNumber) return false;
    // NMC registration number validation
    return nmcNumber.length >= 5;
};

export const validatePANCard = (pan) => {
    if (!pan) return true; // Optional
    // PAN format: AAAAA9999A
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
};

export const validateGSTIN = (gstin) => {
    if (!gstin) return true; // Optional
    // GSTIN format: 15 characters
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstinRegex.test(gstin);
};

export const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[@$!%*?&]/.test(password)) strength++;
    
    if (strength < 3) return { level: 'weak', color: 'red', text: 'Weak' };
    if (strength < 5) return { level: 'medium', color: 'yellow', text: 'Medium' };
    return { level: 'strong', color: 'green', text: 'Strong' };
};

export const getValidationMessage = (field, value) => {
    switch (field) {
        case 'email':
            if (!validateEmail(value)) return 'Please enter a valid email address';
            break;
        case 'phone':
            if (!validatePhone(value)) return 'Please enter a valid 10-digit phone number starting with 6-9';
            break;
        case 'password':
            if (!validatePassword(value)) return 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
            break;
        case 'pincode':
            if (!validatePincode(value)) return 'Please enter a valid 6-digit PIN code';
            break;
        case 'abhaId':
            if (!validateABHAId(value)) return 'Please enter a valid ABHA ID (14 digits)';
            break;
        case 'hprId':
            if (!validateHPRId(value)) return 'Please enter a valid HPR ID';
            break;
        case 'licenseNumber':
            if (!validateLicenseNumber(value)) return 'Please enter a valid license number (5-20 alphanumeric characters)';
            break;
        case 'nmcRegistration':
            if (!validateNMCRegistration(value)) return 'Please enter a valid NMC registration number';
            break;
        case 'pan':
            if (!validatePANCard(value)) return 'Please enter a valid PAN card number (AAAAA9999A)';
            break;
        case 'gstin':
            if (!validateGSTIN(value)) return 'Please enter a valid GSTIN (15 characters)';
            break;
        default:
            return '';
    }
    return '';
};
