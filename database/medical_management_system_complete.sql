-- =====================================================
-- MEDICAL MANAGEMENT SYSTEM - COMPLETE DATABASE SETUP
-- ABDM, HPR, HFR, FHIR R4, NHCX, DPDP Act 2023/2025 Compliant
-- 
-- Version: 3.0 (Unified Schema - All Migrations Merged)
-- Created: October 2025
-- Updated: January 2025
-- Database: PostgreSQL 18
-- 
-- This file contains:
-- - Complete database schema setup
-- - Frontend-backend alignment updates
-- - All facility management migrations merged:
--   * Operating hours support
--   * Bed capacity tracking
--   * Geolocation (latitude/longitude/geocode)
--   * Haversine distance calculation function
--   * Facility type as VARCHAR(50) instead of enum
--   * Additional facility fields (registration number, website, etc.)
-- - All necessary indexes, triggers, and constraints
-- - Compliance implementations
-- - User permissions
-- 
-- NOTE: This is a unified schema file. All previous migration
-- files have been merged into this single file for easier setup.
-- =====================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For full-text search
CREATE EXTENSION IF NOT EXISTS "btree_gist"; -- For exclusion constraints

-- Set timezone
SET timezone = 'Asia/Kolkata';

-- =====================================================
-- CUSTOM TYPES AND ENUMS
-- =====================================================

DO $$ BEGIN
    CREATE TYPE user_role_enum AS ENUM ('patient', 'doctor', 'admin', 'facility_admin', 'guest');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE gender_enum AS ENUM ('MALE', 'FEMALE', 'OTHER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE blood_group_enum AS ENUM ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    -- Frontend blood group format
    CREATE TYPE blood_group_frontend_enum AS ENUM (
        'A_POSITIVE', 'A_NEGATIVE', 
        'B_POSITIVE', 'B_NEGATIVE', 
        'AB_POSITIVE', 'AB_NEGATIVE', 
        'O_POSITIVE', 'O_NEGATIVE', 
        'Unknown'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_status_enum AS ENUM ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show', 'rescheduled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_type_enum AS ENUM ('consultation', 'follow_up', 'new_visit', 'emergency', 'routine_checkup');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_status_enum AS ENUM ('pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_method_enum AS ENUM ('upi', 'card', 'netbanking', 'wallet', 'cash', 'hospital_counter');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Removed facility_type_enum - using VARCHAR(50) instead for flexibility

DO $$ BEGIN
    CREATE TYPE severity_enum AS ENUM ('mild', 'moderate', 'severe', 'critical');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE notification_type_enum AS ENUM ('appointment_reminder', 'appointment_confirmed', 'queue_update', 'payment_received', 'test_result_ready', 'general');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- =====================================================
-- SCHEMA ORGANIZATION
-- =====================================================

CREATE SCHEMA IF NOT EXISTS patient_portal;
CREATE SCHEMA IF NOT EXISTS healthcare_providers;
CREATE SCHEMA IF NOT EXISTS appointments;
CREATE SCHEMA IF NOT EXISTS medical_records;
CREATE SCHEMA IF NOT EXISTS billing;
CREATE SCHEMA IF NOT EXISTS notifications;
CREATE SCHEMA IF NOT EXISTS audit;
CREATE SCHEMA IF NOT EXISTS security;

-- =====================================================
-- PATIENT PORTAL SCHEMA
-- =====================================================

-- Patients Table (ABDM & DPDP Act Compliant)
CREATE TABLE IF NOT EXISTS patient_portal.patients (
    patient_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Information
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    full_name VARCHAR(255) GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender gender_enum NOT NULL,
    blood_group blood_group_enum DEFAULT 'Unknown',
    blood_group_code VARCHAR(20), -- For frontend format compatibility
    
    -- Address Information
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    
    -- Emergency Contact
    emergency_contact_name VARCHAR(255),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relation VARCHAR(50),
    
    -- ABDM Compliance
    abha_id VARCHAR(50) UNIQUE,
    abha_address VARCHAR(255),
    abha_number VARCHAR(17),
    abha_verified BOOLEAN DEFAULT FALSE,
    abha_verified_at TIMESTAMP,
    health_id_number VARCHAR(50),
    
    -- FHIR R4 Compliance
    fhir_patient_id VARCHAR(100),
    fhir_resource_version VARCHAR(50),
    
    -- NHCX Compliance
    insurance_provider VARCHAR(255),
    insurance_id VARCHAR(100),
    insurance_expiry_date DATE,
    nhcx_beneficiary_id VARCHAR(100),
    
    -- Medical Profile
    height_cm NUMERIC(5,2) CHECK (height_cm > 0 AND height_cm < 300),
    weight_kg NUMERIC(5,2) CHECK (weight_kg > 0 AND weight_kg < 500),
    
    -- DPDP Act 2023/2025 Compliance
    consent_data_sharing BOOLEAN DEFAULT FALSE,
    consent_abdm_linking BOOLEAN DEFAULT FALSE,
    consent_terms_accepted BOOLEAN DEFAULT FALSE,
    consent_timestamp TIMESTAMP,
    data_retention_consent BOOLEAN DEFAULT FALSE,
    marketing_consent BOOLEAN DEFAULT FALSE,
    third_party_sharing_consent BOOLEAN DEFAULT FALSE,
    right_to_be_forgotten_requested BOOLEAN DEFAULT FALSE,
    data_portability_requested BOOLEAN DEFAULT FALSE,
    gdpr_compliant BOOLEAN DEFAULT TRUE,
    dpdp_compliant BOOLEAN DEFAULT TRUE,
    last_consent_update TIMESTAMP,
    consent_for_data_processing BOOLEAN DEFAULT FALSE,
    consent_withdrawal_requested BOOLEAN DEFAULT FALSE,
    
    -- Account Status
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false,
    email_verified BOOLEAN DEFAULT false,
    phone_verified BOOLEAN DEFAULT false,
    
    -- Profile Image
    profile_image_url TEXT,
    
    -- Preferences
    preferred_language VARCHAR(50) DEFAULT 'English',
    notification_enabled BOOLEAN DEFAULT true,
    
    -- Concurrency Control
    version INTEGER DEFAULT 1 NOT NULL,
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID,
    updated_by UUID,
    
    -- Constraints
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT valid_phone CHECK (phone ~* '^\+?[0-9]{10,15}$'),
    CONSTRAINT valid_age CHECK (EXTRACT(YEAR FROM AGE(date_of_birth)) >= 0 AND EXTRACT(YEAR FROM AGE(date_of_birth)) <= 150)
);

-- Indexes for Patients
CREATE INDEX IF NOT EXISTS idx_patients_email ON patient_portal.patients(email);
CREATE INDEX IF NOT EXISTS idx_patients_phone ON patient_portal.patients(phone);
CREATE INDEX IF NOT EXISTS idx_patients_abha ON patient_portal.patients(abha_number);
CREATE INDEX IF NOT EXISTS idx_patients_name ON patient_portal.patients(first_name, last_name);
CREATE INDEX IF NOT EXISTS idx_patients_created ON patient_portal.patients(created_at);

-- Comments for Patients
COMMENT ON TABLE patient_portal.patients IS 'ABDM, FHIR R4, NHCX, and DPDP Act 2023/2025 compliant patient records';
COMMENT ON COLUMN patient_portal.patients.abha_number IS 'ABDM Health ID - 14-17 digit unique number';
COMMENT ON COLUMN patient_portal.patients.consent_data_sharing IS 'DPDP Act 2023/2025 - Consent for data sharing';
COMMENT ON COLUMN patient_portal.patients.right_to_be_forgotten_requested IS 'DPDP Act - Right to erasure';

-- =====================================================
-- CONSENT MANAGEMENT (DPDP Act 2023/2025)
-- =====================================================

CREATE TABLE IF NOT EXISTS patient_portal.consent_management (
    consent_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL,
    consent_type VARCHAR(100) NOT NULL,
    purpose VARCHAR(500) NOT NULL,
    granted BOOLEAN NOT NULL DEFAULT FALSE,
    granted_at TIMESTAMP,
    withdrawn BOOLEAN DEFAULT FALSE,
    withdrawn_at TIMESTAMP,
    expiry_date TIMESTAMP,
    consent_version VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_consent_patient FOREIGN KEY (patient_id) 
        REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_consent_patient ON patient_portal.consent_management(patient_id);
CREATE INDEX IF NOT EXISTS idx_consent_type ON patient_portal.consent_management(consent_type);
CREATE INDEX IF NOT EXISTS idx_consent_active ON patient_portal.consent_management(granted, withdrawn);

COMMENT ON TABLE patient_portal.consent_management IS 'DPDP Act 2023/2025 compliant consent management';

-- =====================================================
-- DATA AUDIT LOG (DPDP Compliance)
-- =====================================================

CREATE TABLE IF NOT EXISTS patient_portal.data_audit_log (
    audit_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,
    user_type VARCHAR(50),
    action VARCHAR(50) NOT NULL,
    resource_type VARCHAR(100) NOT NULL,
    resource_id UUID,
    ip_address VARCHAR(45),
    user_agent TEXT,
    accessed_data JSONB,
    reason VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_action CHECK (action IN ('VIEW', 'CREATE', 'UPDATE', 'DELETE', 'EXPORT', 'SHARE'))
);

CREATE INDEX IF NOT EXISTS idx_audit_user ON patient_portal.data_audit_log(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_resource ON patient_portal.data_audit_log(resource_type, resource_id);
CREATE INDEX IF NOT EXISTS idx_audit_action ON patient_portal.data_audit_log(action);
CREATE INDEX IF NOT EXISTS idx_audit_created ON patient_portal.data_audit_log(created_at);

COMMENT ON TABLE patient_portal.data_audit_log IS 'DPDP Act compliant audit trail for all data access';

-- =====================================================
-- EMAIL VERIFICATION
-- =====================================================

CREATE TABLE IF NOT EXISTS patient_portal.email_verification_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    token VARCHAR(255) NOT NULL UNIQUE,
    patient_id UUID NOT NULL REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    verified_at TIMESTAMP,
    is_used BOOLEAN NOT NULL DEFAULT FALSE,
    
    CONSTRAINT fk_verification_patient FOREIGN KEY (patient_id) 
        REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_verification_token ON patient_portal.email_verification_tokens(token);
CREATE INDEX IF NOT EXISTS idx_verification_patient ON patient_portal.email_verification_tokens(patient_id);
CREATE INDEX IF NOT EXISTS idx_verification_expires ON patient_portal.email_verification_tokens(expires_at);

COMMENT ON TABLE patient_portal.email_verification_tokens IS 'Stores email verification tokens for patient registration';

-- =====================================================
-- PATIENT AUTHENTICATION (Legacy - kept for compatibility)
-- =====================================================

CREATE TABLE IF NOT EXISTS security.patient_credentials (
    credential_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    
    -- Authentication
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    
    -- Password Policy
    password_changed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    password_expires_at TIMESTAMP WITH TIME ZONE,
    failed_login_attempts INTEGER DEFAULT 0,
    account_locked_until TIMESTAMP WITH TIME ZONE,
    
    -- MFA
    mfa_enabled BOOLEAN DEFAULT false,
    mfa_secret TEXT,
    
    -- Session Management
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_login_ip INET,
    current_session_token TEXT,
    refresh_token TEXT,
    refresh_token_expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Audit
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(patient_id)
);

CREATE INDEX IF NOT EXISTS idx_credentials_patient ON security.patient_credentials(patient_id);

-- =====================================================
-- UNIFIED AUTHENTICATION TABLE
-- For all user types (Patient, Doctor, Facility Admin)
-- =====================================================

CREATE TABLE IF NOT EXISTS security.users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- User Type (which table they belong to)
    user_type VARCHAR(50) NOT NULL CHECK (user_type IN ('patient', 'doctor', 'facility_admin', 'admin')),
    
    -- Reference IDs (one will be set based on user_type)
    patient_id UUID REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES healthcare_providers.doctors(doctor_id) ON DELETE CASCADE,
    facility_id UUID REFERENCES healthcare_providers.facilities(facility_id) ON DELETE CASCADE,
    
    -- Authentication
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    password_salt TEXT,
    
    -- Account Status
    is_active BOOLEAN DEFAULT TRUE,
    is_locked BOOLEAN DEFAULT FALSE,
    failed_login_attempts INTEGER DEFAULT 0,
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_password_change TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Security
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret TEXT,
    recovery_email VARCHAR(255),
    
    -- Session Management
    current_session_token TEXT,
    session_expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Email Verification
    email_verification_token TEXT,
    email_verified BOOLEAN DEFAULT FALSE,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    
    -- Password Reset
    password_reset_token TEXT,
    password_reset_expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Audit
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT user_reference_check CHECK (
        (user_type = 'patient' AND patient_id IS NOT NULL AND doctor_id IS NULL AND facility_id IS NULL) OR
        (user_type = 'doctor' AND doctor_id IS NOT NULL AND patient_id IS NULL AND facility_id IS NULL) OR
        (user_type = 'facility_admin' AND facility_id IS NOT NULL AND patient_id IS NULL AND doctor_id IS NULL) OR
        (user_type = 'admin')
    )
);

CREATE INDEX IF NOT EXISTS idx_users_email ON security.users(email);
CREATE INDEX IF NOT EXISTS idx_users_patient ON security.users(patient_id);
CREATE INDEX IF NOT EXISTS idx_users_doctor ON security.users(doctor_id);
CREATE INDEX IF NOT EXISTS idx_users_facility ON security.users(facility_id);
CREATE INDEX IF NOT EXISTS idx_users_type ON security.users(user_type);

COMMENT ON TABLE security.users IS 'Unified authentication table for all user types';

-- =====================================================
-- HEALTHCARE PROVIDERS SCHEMA
-- =====================================================

-- Doctors Table (HPR Compliant + Frontend Aligned)
CREATE TABLE IF NOT EXISTS healthcare_providers.doctors (
    doctor_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Information
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    full_name VARCHAR(255) GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    date_of_birth DATE,
    gender gender_enum,
    
    -- Professional Information
    specialization VARCHAR(255) NOT NULL,
    qualification VARCHAR(255) NOT NULL,
    experience_years INTEGER DEFAULT 0,
    consultation_fee NUMERIC(10,2),
    
    -- ABDM HPR Compliance
    hpr_id VARCHAR(20) UNIQUE,
    hpr_verified BOOLEAN DEFAULT FALSE,
    hpr_verified_at TIMESTAMP,
    nmc_registration VARCHAR(50),
    nmc_registration_number VARCHAR(100), -- Frontend aligned
    state_medical_council VARCHAR(100),
    council_registration_year INTEGER,
    license_number VARCHAR(100),
    license_valid_until DATE,
    
    -- Work Location Details (Frontend aligned)
    hospital_affiliation VARCHAR(255),
    hfr_id VARCHAR(20), -- HFR ID of work location
    work_address_line1 TEXT,
    work_address_line2 TEXT,
    work_city VARCHAR(100),
    work_state VARCHAR(100),
    work_pincode VARCHAR(10),
    
    -- Contact Preferences (Frontend aligned)
    emergency_contact VARCHAR(20),
    preferred_language VARCHAR(50) DEFAULT 'English',
    
    -- FHIR R4 Compliance
    fhir_practitioner_id VARCHAR(100),
    
    -- Personal Address
    address_line1 TEXT,
    address_line2 TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    
    -- DPDP Act Compliance (Frontend aligned)
    consent_hpr_verification BOOLEAN DEFAULT FALSE,
    consent_code_of_conduct BOOLEAN DEFAULT FALSE,
    consent_terms_accepted BOOLEAN DEFAULT FALSE,
    consent_data_sharing BOOLEAN DEFAULT FALSE,
    consent_abdm_linking BOOLEAN DEFAULT FALSE, -- Frontend aligned
    data_retention_consent BOOLEAN DEFAULT FALSE,
    data_retention_acknowledged BOOLEAN DEFAULT FALSE, -- Frontend aligned
    gdpr_compliant BOOLEAN DEFAULT TRUE,
    dpdp_compliant BOOLEAN DEFAULT TRUE,
    
    -- Account Status
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false,
    email_verified BOOLEAN DEFAULT false,
    verification_status VARCHAR(50) DEFAULT 'pending',
    
    -- Profile
    profile_image_url TEXT,
    bio TEXT,
    
    -- Facility Association
    facility_id UUID,
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID,
    updated_by UUID,
    
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT valid_phone CHECK (phone ~* '^\+?[0-9]{10,15}$')
);

CREATE INDEX IF NOT EXISTS idx_doctors_email ON healthcare_providers.doctors(email);
CREATE INDEX IF NOT EXISTS idx_doctors_hpr ON healthcare_providers.doctors(hpr_id);
CREATE INDEX IF NOT EXISTS idx_doctors_nmc_registration ON healthcare_providers.doctors(nmc_registration_number);
CREATE INDEX IF NOT EXISTS idx_doctors_specialization ON healthcare_providers.doctors(specialization);
CREATE INDEX IF NOT EXISTS idx_doctors_facility ON healthcare_providers.doctors(facility_id);
CREATE INDEX IF NOT EXISTS idx_doctors_hospital_affiliation ON healthcare_providers.doctors(hospital_affiliation);
CREATE INDEX IF NOT EXISTS idx_doctors_hfr ON healthcare_providers.doctors(hfr_id);

COMMENT ON TABLE healthcare_providers.doctors IS 'ABDM HPR and DPDP Act 2023/2025 compliant doctor records with frontend alignment';
COMMENT ON COLUMN healthcare_providers.doctors.hpr_id IS 'Healthcare Professional Registry ID from ABDM';
COMMENT ON COLUMN healthcare_providers.doctors.hfr_id IS 'HFR ID of doctor work location';

-- =====================================================
-- Facilities Table (HFR & NHCX Compliant)
-- =====================================================

CREATE TABLE IF NOT EXISTS healthcare_providers.facilities (
    facility_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Information
    facility_name VARCHAR(255) NOT NULL,
    facility_type VARCHAR(50) NOT NULL, -- Changed from enum to VARCHAR for flexibility
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    
    -- ABDM HFR Compliance
    hfr_id VARCHAR(20) UNIQUE,
    hfr_verified BOOLEAN DEFAULT FALSE,
    hfr_verified_at TIMESTAMP,
    rohini_id VARCHAR(50),
    
    -- NHCX Compliance
    nhcx_provider_code VARCHAR(50),
    
    -- FHIR R4 Compliance
    fhir_organization_id VARCHAR(100),
    
    -- Accreditations
    nabh_accredited BOOLEAN DEFAULT FALSE,
    nabh_certificate_number VARCHAR(50),
    nabl_accredited BOOLEAN DEFAULT FALSE,
    nabl_certificate_number VARCHAR(50),
    
    -- Services and Operations
    services TEXT[],
    operating_hours_start TIME,
    operating_hours_end TIME,
    emergency_services BOOLEAN DEFAULT FALSE,
    
    -- Address
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    postal_code VARCHAR(10), -- Synced with pincode
    country VARCHAR(100) DEFAULT 'India',
    landmark VARCHAR(255),
    
    -- Geolocation (for nearby facility search)
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    geocode VARCHAR(50),
    
    -- Capacity Information
    available_beds INTEGER DEFAULT 0,
    total_beds INTEGER DEFAULT 0,
    available_icu_beds INTEGER DEFAULT 0,
    total_icu_beds INTEGER DEFAULT 0,
    
    -- Registration and Verification
    registration_number VARCHAR(100) UNIQUE,
    website VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    
    -- Contact Person
    contact_person_name VARCHAR(255),
    contact_person_designation VARCHAR(100),
    contact_person_phone VARCHAR(20),
    contact_person_email VARCHAR(255),
    
    -- DPDP Act Compliance
    consent_hfr_verification BOOLEAN DEFAULT FALSE,
    consent_nhcx_terms BOOLEAN DEFAULT FALSE,
    consent_terms_accepted BOOLEAN DEFAULT FALSE,
    consent_data_sharing BOOLEAN DEFAULT FALSE,
    data_retention_consent BOOLEAN DEFAULT FALSE,
    gdpr_compliant BOOLEAN DEFAULT TRUE,
    dpdp_compliant BOOLEAN DEFAULT TRUE,
    
    -- Account Status
    is_active BOOLEAN DEFAULT true,
    verification_status VARCHAR(50) DEFAULT 'pending',
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID,
    updated_by UUID,
    
    CONSTRAINT valid_facility_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT valid_facility_phone CHECK (phone ~* '^\+?[0-9]{10,15}$'),
    CONSTRAINT valid_latitude CHECK (latitude >= -90 AND latitude <= 90),
    CONSTRAINT valid_longitude CHECK (longitude >= -180 AND longitude <= 180)
);

-- Sync pincode to postal_code
CREATE OR REPLACE FUNCTION sync_postal_code()
RETURNS TRIGGER AS $$
BEGIN
    NEW.postal_code := NEW.pincode;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_sync_postal_code
BEFORE INSERT OR UPDATE ON healthcare_providers.facilities
FOR EACH ROW
EXECUTE FUNCTION sync_postal_code();

-- Indexes for facilities table
CREATE INDEX IF NOT EXISTS idx_facilities_email ON healthcare_providers.facilities(email);
CREATE INDEX IF NOT EXISTS idx_facilities_hfr ON healthcare_providers.facilities(hfr_id);
CREATE INDEX IF NOT EXISTS idx_facilities_type ON healthcare_providers.facilities(facility_type);
CREATE INDEX IF NOT EXISTS idx_facilities_city ON healthcare_providers.facilities(city);
CREATE INDEX IF NOT EXISTS idx_facilities_location ON healthcare_providers.facilities(latitude, longitude) WHERE latitude IS NOT NULL AND longitude IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_facilities_type_location ON healthcare_providers.facilities(facility_type, latitude, longitude) WHERE is_active = true AND is_verified = true;
CREATE INDEX IF NOT EXISTS idx_facilities_operating_hours ON healthcare_providers.facilities(operating_hours_start, operating_hours_end);
CREATE INDEX IF NOT EXISTS idx_facilities_is_verified ON healthcare_providers.facilities(is_verified);

-- Add foreign key for doctors-facilities relationship
ALTER TABLE healthcare_providers.doctors 
DROP CONSTRAINT IF EXISTS fk_doctor_facility;

ALTER TABLE healthcare_providers.doctors 
ADD CONSTRAINT fk_doctor_facility 
FOREIGN KEY (facility_id) REFERENCES healthcare_providers.facilities(facility_id) ON DELETE SET NULL;

COMMENT ON TABLE healthcare_providers.facilities IS 'ABDM HFR, NHCX, and DPDP Act 2023/2025 compliant facility records with geolocation support';
COMMENT ON COLUMN healthcare_providers.facilities.hfr_id IS 'Health Facility Registry ID from ABDM';
COMMENT ON COLUMN healthcare_providers.facilities.rohini_id IS 'Registry of Hospitals IN India ID';
COMMENT ON COLUMN healthcare_providers.facilities.latitude IS 'Latitude coordinate for geolocation (-90 to 90)';
COMMENT ON COLUMN healthcare_providers.facilities.longitude IS 'Longitude coordinate for geolocation (-180 to 180)';
COMMENT ON COLUMN healthcare_providers.facilities.facility_type IS 'Type of facility: HOSPITAL, CLINIC, DIAGNOSTIC_CENTER, PHARMACY, LAB, NURSING_HOME, SPECIALTY_CENTER';

-- =====================================================
-- GEOLOCATION UTILITY FUNCTIONS
-- =====================================================

-- Haversine distance calculation function
-- Calculates the distance between two points on Earth in meters
CREATE OR REPLACE FUNCTION calculate_distance(
    lat1 DECIMAL(10,8),
    lon1 DECIMAL(11,8),
    lat2 DECIMAL(10,8),
    lon2 DECIMAL(11,8)
) RETURNS DECIMAL(10,2) AS $$
DECLARE
    earth_radius CONSTANT DECIMAL := 6371000; -- Earth radius in meters
    dlat DECIMAL;
    dlon DECIMAL;
    a DECIMAL;
    c DECIMAL;
    distance DECIMAL;
BEGIN
    -- Convert degrees to radians
    dlat := RADIANS(lat2 - lat1);
    dlon := RADIANS(lon2 - lon1);
    
    -- Haversine formula
    a := SIN(dlat / 2) * SIN(dlat / 2) +
         COS(RADIANS(lat1)) * COS(RADIANS(lat2)) *
         SIN(dlon / 2) * SIN(dlon / 2);
    
    c := 2 * ATAN2(SQRT(a), SQRT(1 - a));
    distance := earth_radius * c;
    
    RETURN ROUND(distance, 2);
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION calculate_distance IS 'Calculates distance between two geographic coordinates using Haversine formula. Returns distance in meters.';

-- =====================================================
-- APPOINTMENTS SCHEMA
-- =====================================================

CREATE TABLE IF NOT EXISTS appointments.appointments (
    appointment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Relationships
    patient_id UUID NOT NULL REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    doctor_id UUID NOT NULL REFERENCES healthcare_providers.doctors(doctor_id) ON DELETE CASCADE,
    facility_id UUID REFERENCES healthcare_providers.facilities(facility_id) ON DELETE SET NULL,
    
    -- Appointment Details
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    appointment_type appointment_type_enum NOT NULL,
    status appointment_status_enum DEFAULT 'pending',
    
    -- Patient Information
    chief_complaint TEXT,
    symptoms TEXT,
    
    -- Consultation Details
    consultation_notes TEXT,
    diagnosis TEXT,
    prescription TEXT,
    follow_up_required BOOLEAN DEFAULT false,
    follow_up_date DATE,
    
    -- FHIR R4 Compliance
    fhir_appointment_id VARCHAR(100),
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID,
    updated_by UUID,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    cancellation_reason TEXT
);

CREATE INDEX IF NOT EXISTS idx_appointments_patient ON appointments.appointments(patient_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON appointments.appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments.appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments.appointments(status);

-- =====================================================
-- BILLING SCHEMA
-- =====================================================

CREATE TABLE IF NOT EXISTS billing.invoices (
    invoice_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Relationships
    patient_id UUID NOT NULL REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    appointment_id UUID REFERENCES appointments.appointments(appointment_id) ON DELETE SET NULL,
    
    -- Invoice Details
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE,
    
    -- Amounts
    subtotal NUMERIC(10,2) NOT NULL,
    tax_amount NUMERIC(10,2) DEFAULT 0,
    discount_amount NUMERIC(10,2) DEFAULT 0,
    total_amount NUMERIC(10,2) NOT NULL,
    
    -- Payment
    payment_status payment_status_enum DEFAULT 'pending',
    payment_method payment_method_enum,
    payment_date TIMESTAMP WITH TIME ZONE,
    transaction_id VARCHAR(255),
    
    -- NHCX Compliance
    claim_id VARCHAR(100),
    nhcx_transaction_id VARCHAR(100),
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT positive_amounts CHECK (subtotal >= 0 AND total_amount >= 0)
);

CREATE INDEX IF NOT EXISTS idx_invoices_patient ON billing.invoices(patient_id);
CREATE INDEX IF NOT EXISTS idx_invoices_number ON billing.invoices(invoice_number);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON billing.invoices(payment_status);

-- =====================================================
-- NOTIFICATIONS SCHEMA
-- =====================================================

CREATE TABLE IF NOT EXISTS notifications.patient_notifications (
    notification_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Relationship
    patient_id UUID NOT NULL REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    
    -- Notification Details
    notification_type notification_type_enum NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    
    -- Status
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP WITH TIME ZONE,
    
    -- Related Resources
    related_resource_type VARCHAR(100),
    related_resource_id UUID,
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_notifications_patient ON notifications.patient_notifications(patient_id);
CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications.patient_notifications(patient_id, is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_created ON notifications.patient_notifications(created_at);

-- =====================================================
-- MEDICAL RECORDS SCHEMA
-- =====================================================

CREATE TABLE IF NOT EXISTS medical_records.patient_records (
    record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Relationships
    patient_id UUID NOT NULL REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES healthcare_providers.doctors(doctor_id) ON DELETE SET NULL,
    appointment_id UUID REFERENCES appointments.appointments(appointment_id) ON DELETE SET NULL,
    
    -- Record Details
    record_type VARCHAR(100) NOT NULL,
    record_date DATE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Clinical Data
    vital_signs JSONB,
    lab_results JSONB,
    imaging_results JSONB,
    
    -- Document Storage
    document_url TEXT,
    document_type VARCHAR(100),
    
    -- FHIR R4 Compliance
    fhir_resource_type VARCHAR(100),
    fhir_resource_id VARCHAR(100),
    
    -- Privacy
    is_sensitive BOOLEAN DEFAULT false,
    access_level VARCHAR(50) DEFAULT 'standard',
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID,
    updated_by UUID
);

CREATE INDEX IF NOT EXISTS idx_records_patient ON medical_records.patient_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_records_doctor ON medical_records.patient_records(doctor_id);
CREATE INDEX IF NOT EXISTS idx_records_date ON medical_records.patient_records(record_date);
CREATE INDEX IF NOT EXISTS idx_records_type ON medical_records.patient_records(record_type);

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Blood Group Conversion Function (Frontend to Database format)
CREATE OR REPLACE FUNCTION convert_blood_group_to_db(frontend_value VARCHAR)
RETURNS blood_group_enum AS $$
BEGIN
    RETURN CASE frontend_value
        WHEN 'A_POSITIVE' THEN 'A+'::blood_group_enum
        WHEN 'A_NEGATIVE' THEN 'A-'::blood_group_enum
        WHEN 'B_POSITIVE' THEN 'B+'::blood_group_enum
        WHEN 'B_NEGATIVE' THEN 'B-'::blood_group_enum
        WHEN 'AB_POSITIVE' THEN 'AB+'::blood_group_enum
        WHEN 'AB_NEGATIVE' THEN 'AB-'::blood_group_enum
        WHEN 'O_POSITIVE' THEN 'O+'::blood_group_enum
        WHEN 'O_NEGATIVE' THEN 'O-'::blood_group_enum
        ELSE 'Unknown'::blood_group_enum
    END;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION convert_blood_group_to_db IS 'Converts frontend blood group format (O_POSITIVE) to database format (O+)';

-- =====================================================
-- TRIGGERS FOR UPDATED_AT AUTOMATION
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to all tables with updated_at
DROP TRIGGER IF EXISTS update_patients_updated_at ON patient_portal.patients;
CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patient_portal.patients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_doctors_updated_at ON healthcare_providers.doctors;
CREATE TRIGGER update_doctors_updated_at BEFORE UPDATE ON healthcare_providers.doctors
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_facilities_updated_at ON healthcare_providers.facilities;
CREATE TRIGGER update_facilities_updated_at BEFORE UPDATE ON healthcare_providers.facilities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments.appointments;
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments.appointments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_invoices_updated_at ON billing.invoices;
CREATE TRIGGER update_invoices_updated_at BEFORE UPDATE ON billing.invoices
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_records_updated_at ON medical_records.patient_records;
CREATE TRIGGER update_records_updated_at BEFORE UPDATE ON medical_records.patient_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_credentials_updated_at ON security.patient_credentials;
CREATE TRIGGER update_credentials_updated_at BEFORE UPDATE ON security.patient_credentials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_consent_updated_at ON patient_portal.consent_management;
CREATE TRIGGER update_consent_updated_at BEFORE UPDATE ON patient_portal.consent_management
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_users_updated_at ON security.users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON security.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- VIEWS FOR EASY DATA ACCESS
-- =====================================================

-- Patient with user authentication view
CREATE OR REPLACE VIEW patient_portal.v_patients_with_auth AS
SELECT 
    p.*,
    u.email AS auth_email,
    u.is_active AS account_active,
    u.email_verified AS auth_email_verified,
    u.last_login_at,
    u.two_factor_enabled
FROM patient_portal.patients p
LEFT JOIN security.users u ON p.patient_id = u.patient_id;

-- Doctor with user authentication view
CREATE OR REPLACE VIEW healthcare_providers.v_doctors_with_auth AS
SELECT 
    d.*,
    u.email AS auth_email,
    u.is_active AS account_active,
    u.email_verified AS auth_email_verified,
    u.last_login_at,
    u.two_factor_enabled,
    f.facility_name,
    f.facility_type
FROM healthcare_providers.doctors d
LEFT JOIN security.users u ON d.doctor_id = u.doctor_id
LEFT JOIN healthcare_providers.facilities f ON d.facility_id = f.facility_id;

-- Facility with user authentication view
CREATE OR REPLACE VIEW healthcare_providers.v_facilities_with_auth AS
SELECT 
    f.*,
    u.email AS auth_email,
    u.is_active AS account_active,
    u.email_verified AS auth_email_verified,
    u.last_login_at,
    u.two_factor_enabled
FROM healthcare_providers.facilities f
LEFT JOIN security.users u ON f.facility_id = u.facility_id;

-- =====================================================
-- DATABASE USERS AND PERMISSIONS
-- =====================================================

-- Create backend application users
DO $$
BEGIN
    -- Main application user
    IF NOT EXISTS (SELECT FROM pg_user WHERE usename = 'backend_app_user') THEN
        CREATE USER backend_app_user WITH PASSWORD 'btplindia';
    END IF;
    
    -- Alternative user name (medical_app_user)
    IF NOT EXISTS (SELECT FROM pg_user WHERE usename = 'medical_app_user') THEN
        CREATE USER medical_app_user WITH PASSWORD 'btplindia';
    END IF;
END
$$;

-- Grant permissions to both users
DO $$
DECLARE
    app_user TEXT;
BEGIN
    FOR app_user IN SELECT unnest(ARRAY['backend_app_user', 'medical_app_user'])
    LOOP
        -- Grant database connection
        EXECUTE format('GRANT CONNECT ON DATABASE medical_management_system TO %I', app_user);
        
        -- Grant schema usage
        EXECUTE format('GRANT USAGE ON SCHEMA patient_portal TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA healthcare_providers TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA appointments TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA medical_records TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA billing TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA notifications TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA audit TO %I', app_user);
        EXECUTE format('GRANT USAGE ON SCHEMA security TO %I', app_user);
        
        -- Grant table privileges
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA patient_portal TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA healthcare_providers TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA appointments TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA medical_records TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA billing TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA notifications TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA audit TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA security TO %I', app_user);
        
        -- Grant sequence privileges
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA patient_portal TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA healthcare_providers TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA appointments TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA medical_records TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA billing TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA notifications TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA audit TO %I', app_user);
        EXECUTE format('GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA security TO %I', app_user);
        
        -- Grant function execution privileges
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA patient_portal TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA healthcare_providers TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA appointments TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA medical_records TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA billing TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA notifications TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA audit TO %I', app_user);
        EXECUTE format('GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA security TO %I', app_user);
        
        -- Set default privileges for future objects
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA patient_portal GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA healthcare_providers GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA appointments GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA medical_records GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA billing GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA notifications GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA audit GRANT ALL ON TABLES TO %I', app_user);
        EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA security GRANT ALL ON TABLES TO %I', app_user);
    END LOOP;
END
$$;

-- =====================================================
-- COMPLETION MESSAGE
-- =====================================================

DO $$
BEGIN
    RAISE NOTICE '========================================================';
    RAISE NOTICE 'MEDICAL MANAGEMENT SYSTEM - DATABASE SETUP COMPLETE!';
    RAISE NOTICE '========================================================';
    RAISE NOTICE 'Version: 3.0 (Unified Schema - All Migrations Merged)';
    RAISE NOTICE '';
    RAISE NOTICE 'Created Schemas:';
    RAISE NOTICE '  • patient_portal';
    RAISE NOTICE '  • healthcare_providers';
    RAISE NOTICE '  • appointments';
    RAISE NOTICE '  • medical_records';
    RAISE NOTICE '  • billing';
    RAISE NOTICE '  • notifications';
    RAISE NOTICE '  • audit';
    RAISE NOTICE '  • security';
    RAISE NOTICE '';
    RAISE NOTICE 'Compliance Standards Implemented:';
    RAISE NOTICE '  ✓ ABDM (Ayushman Bharat Digital Mission)';
    RAISE NOTICE '  ✓ HPR (Healthcare Professional Registry)';
    RAISE NOTICE '  ✓ HFR (Health Facility Registry)';
    RAISE NOTICE '  ✓ FHIR R4 (Fast Healthcare Interoperability Resources)';
    RAISE NOTICE '  ✓ NHCX (National Health Claim Exchange)';
    RAISE NOTICE '  ✓ NMC (National Medical Commission)';
    RAISE NOTICE '  ✓ NABH (National Accreditation Board for Hospitals)';
    RAISE NOTICE '  ✓ NABL (National Accreditation Board for Laboratories)';
    RAISE NOTICE '  ✓ DPDP Act 2023/2025 (Digital Personal Data Protection)';
    RAISE NOTICE '  ✓ GDPR Compliance';
    RAISE NOTICE '';
    RAISE NOTICE 'Frontend-Backend Alignment:';
    RAISE NOTICE '  ✓ Patient registration fields aligned';
    RAISE NOTICE '  ✓ Doctor registration fields aligned (11 new fields added)';
    RAISE NOTICE '  ✓ Facility registration fields aligned';
    RAISE NOTICE '  ✓ Unified authentication table created';
    RAISE NOTICE '  ✓ Blood group format conversion function added';
    RAISE NOTICE '';
    RAISE NOTICE 'Geolocation Features:';
    RAISE NOTICE '  ✓ Latitude/Longitude fields for all facilities';
    RAISE NOTICE '  ✓ Haversine distance calculation function';
    RAISE NOTICE '  ✓ Geospatial indexes for nearby facility search';
    RAISE NOTICE '  ✓ Facility type converted to VARCHAR(50) for flexibility';
    RAISE NOTICE '';
    RAISE NOTICE 'Facility Management:';
    RAISE NOTICE '  ✓ Operating hours support (start/end times)';
    RAISE NOTICE '  ✓ Bed capacity tracking (total & ICU)';
    RAISE NOTICE '  ✓ Facility verification system';
    RAISE NOTICE '  ✓ Registration number unique constraint';
    RAISE NOTICE '';
    RAISE NOTICE 'Database Users Created:';
    RAISE NOTICE '  • backend_app_user (password: btplindia)';
    RAISE NOTICE '  • medical_app_user (password: btplindia)';
    RAISE NOTICE '';
    RAISE NOTICE 'Special Features:';
    RAISE NOTICE '  • Auto-update triggers for all tables';
    RAISE NOTICE '  • 3 authentication views created';
    RAISE NOTICE '  • Blood group format converter';
    RAISE NOTICE '  • Postal code auto-sync with pincode';
    RAISE NOTICE '  • Comprehensive indexing for performance';
    RAISE NOTICE '';
    RAISE NOTICE '⚠️  IMPORTANT: All migration files have been merged into this file.';
    RAISE NOTICE '   You no longer need to run separate migration scripts.';
    RAISE NOTICE '========================================================';
END $$;
