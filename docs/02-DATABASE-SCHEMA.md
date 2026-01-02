# Database Schema Deep Dive

**Document Version:** 1.0  
**Last Updated:** October 25, 2025  
**Database:** PostgreSQL 18

---

## Table of Contents

1. [Schema Overview](#schema-overview)
2. [Core Tables](#core-tables)
3. [FHIR Tables](#fhir-tables)
4. [Compliance Tables](#compliance-tables)
5. [Table Relationships](#table-relationships)
6. [Indexes and Constraints](#indexes-and-constraints)

---

## Schema Overview

### Database: `medical_management_system`

**Total Schemas:** 8  
**Total Tables:** 45+  
**Character Set:** UTF-8  
**Timezone:** Asia/Kolkata

### Custom Types (Enums)

```sql
-- User Roles
user_role_enum: 'patient', 'doctor', 'admin', 'facility_admin', 'guest'

-- Gender Types
gender_enum: 'MALE', 'FEMALE', 'OTHER'

-- Blood Groups
blood_group_enum: 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'

-- Appointment Status
appointment_status_enum: 
  'pending', 'confirmed', 'in_progress', 'completed', 
  'cancelled', 'no_show', 'rescheduled'

-- Appointment Types
appointment_type_enum: 
  'consultation', 'follow_up', 'new_visit', 'emergency', 'routine_checkup'

-- Payment Status
payment_status_enum: 
  'pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled'

-- Payment Methods
payment_method_enum: 
  'upi', 'card', 'netbanking', 'wallet', 'cash', 'hospital_counter'

-- Facility Types
facility_type_enum: 'HOSPITAL', 'CLINIC', 'DIAGNOSTIC_CENTER'

-- Severity
severity_enum: 'mild', 'moderate', 'severe', 'critical'

-- Notification Types
notification_type_enum: 
  'appointment_reminder', 'appointment_confirmed', 'queue_update', 
  'payment_received', 'test_result_ready', 'general'
```

---

## Core Tables

### 1. `patient_portal.patients`

**Purpose:** Core patient demographic and health information

**Structure:**
```sql
CREATE TABLE patient_portal.patients (
    patient_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Personal Information
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    date_of_birth DATE NOT NULL,
    gender gender_enum NOT NULL,
    blood_group blood_group_enum DEFAULT 'Unknown',
    
    -- ABDM Compliance
    abha_id VARCHAR(50) UNIQUE,
    abha_address VARCHAR(100),
    
    -- Address
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'India',
    
    -- Emergency Contact
    emergency_contact_name VARCHAR(200),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relationship VARCHAR(50),
    
    -- Health Information
    height_cm DECIMAL(5,2),
    weight_kg DECIMAL(5,2),
    
    -- Account Status
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    profile_completed BOOLEAN DEFAULT FALSE,
    
    -- Audit Fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(100),
    updated_by VARCHAR(100),
    
    -- Constraints
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT phone_format CHECK (phone_number ~* '^\+?[0-9]{10,15}$'),
    CONSTRAINT age_check CHECK (date_of_birth <= CURRENT_DATE - INTERVAL '1 day')
);

-- Indexes
CREATE INDEX idx_patients_email ON patient_portal.patients(email);
CREATE INDEX idx_patients_phone ON patient_portal.patients(phone_number);
CREATE INDEX idx_patients_abha ON patient_portal.patients(abha_id);
CREATE INDEX idx_patients_name ON patient_portal.patients(first_name, last_name);
CREATE INDEX idx_patients_dob ON patient_portal.patients(date_of_birth);

-- Trigger for updated_at
CREATE TRIGGER update_patients_timestamp 
BEFORE UPDATE ON patient_portal.patients
FOR EACH ROW EXECUTE FUNCTION update_timestamp();
```

**Fields Explained:**
- `patient_id`: UUID primary key for security
- `abha_id`: Ayushman Bharat Health Account ID (ABDM mandatory)
- `is_verified`: Email verification status
- `profile_completed`: Registration completion status

**Business Rules:**
- Email must be unique and verified
- Phone number must be verified
- ABHA ID optional but recommended for ABDM compliance
- Age must be > 0

---

### 2. `patient_portal.patient_credentials`

**Purpose:** Secure authentication credentials

**Structure:**
```sql
CREATE TABLE patient_portal.patient_credentials (
    credential_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL UNIQUE,
    
    -- Authentication
    password_hash VARCHAR(255) NOT NULL,
    password_salt VARCHAR(255),
    
    -- Security
    failed_login_attempts INT DEFAULT 0,
    account_locked BOOLEAN DEFAULT FALSE,
    locked_until TIMESTAMP,
    last_login_at TIMESTAMP,
    last_password_change TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- MFA
    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(255),
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) 
        REFERENCES patient_portal.patients(patient_id) 
        ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_credentials_patient ON patient_portal.patient_credentials(patient_id);
```

**Security Features:**
- BCrypt password hashing (Spring Security)
- Account lockout after 5 failed attempts
- Password expiry tracking
- MFA support (TOTP)

---

### 3. `patient_portal.doctors`

**Purpose:** Healthcare provider information

**Structure:**
```sql
CREATE TABLE patient_portal.doctors (
    doctor_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Personal Information
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    gender gender_enum,
    
    -- Professional Information
    specialization VARCHAR(100) NOT NULL,
    qualification VARCHAR(255) NOT NULL,
    experience_years INT,
    
    -- HPR Compliance (Health Professional Registry)
    hpr_id VARCHAR(50) UNIQUE,
    nmc_registration_number VARCHAR(50), -- National Medical Commission
    license_number VARCHAR(100),
    license_expiry_date DATE,
    
    -- Facility Association
    facility_id UUID,
    department VARCHAR(100),
    
    -- Consultation
    consultation_fee DECIMAL(10,2),
    consultation_duration_minutes INT DEFAULT 30,
    
    -- Availability
    available_days JSONB, -- ['Monday', 'Tuesday', ...]
    available_start_time TIME,
    available_end_time TIME,
    
    -- Status
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    is_available_for_booking BOOLEAN DEFAULT TRUE,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT fk_facility FOREIGN KEY (facility_id) 
        REFERENCES patient_portal.facilities(facility_id) 
        ON DELETE SET NULL
);

-- Indexes
CREATE INDEX idx_doctors_specialization ON patient_portal.doctors(specialization);
CREATE INDEX idx_doctors_facility ON patient_portal.doctors(facility_id);
CREATE INDEX idx_doctors_hpr ON patient_portal.doctors(hpr_id);
CREATE INDEX idx_doctors_email ON patient_portal.doctors(email);
```

**HPR Compliance:**
- `hpr_id`: Health Professional Registry ID (ABDM)
- `nmc_registration_number`: National Medical Commission registration
- License tracking and expiry validation

---

### 4. `patient_portal.facilities`

**Purpose:** Hospital, clinic, and diagnostic center information

**Structure:**
```sql
CREATE TABLE patient_portal.facilities (
    facility_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Information
    facility_name VARCHAR(255) NOT NULL,
    facility_type facility_type_enum NOT NULL,
    
    -- HFR Compliance (Health Facility Registry)
    hfr_id VARCHAR(50) UNIQUE,
    rohini_id VARCHAR(50),
    
    -- Contact
    email VARCHAR(255),
    phone_number VARCHAR(20),
    website VARCHAR(255),
    
    -- Address
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    
    -- Geolocation
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    
    -- Accreditation
    nabh_accredited BOOLEAN DEFAULT FALSE,
    nabl_accredited BOOLEAN DEFAULT FALSE,
    accreditation_expiry DATE,
    
    -- Services
    services_offered JSONB, -- ['Emergency', 'ICU', 'OPD', ...]
    specializations JSONB, -- ['Cardiology', 'Neurology', ...]
    
    -- Capacity
    bed_capacity INT,
    icu_capacity INT,
    emergency_capacity INT,
    
    -- Timings
    operational_hours JSONB, -- {mon: '9AM-9PM', ...}
    is_24x7 BOOLEAN DEFAULT FALSE,
    
    -- Status
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_facilities_type ON patient_portal.facilities(facility_type);
CREATE INDEX idx_facilities_city ON patient_portal.facilities(city, state);
CREATE INDEX idx_facilities_hfr ON patient_portal.facilities(hfr_id);
CREATE INDEX idx_facilities_location ON patient_portal.facilities(latitude, longitude);
```

**HFR Compliance:**
- `hfr_id`: Health Facility Registry ID (ABDM mandatory)
- `rohini_id`: Alternative facility identifier
- NABH/NABL accreditation tracking

---

### 5. `patient_portal.appointments`

**Purpose:** Patient-doctor appointment scheduling

**Structure:**
```sql
CREATE TABLE patient_portal.appointments (
    appointment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- References
    patient_id UUID NOT NULL,
    doctor_id UUID NOT NULL,
    facility_id UUID,
    
    -- Appointment Details
    appointment_type appointment_type_enum DEFAULT 'consultation',
    appointment_status appointment_status_enum DEFAULT 'pending',
    
    -- Scheduling
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    duration_minutes INT DEFAULT 30,
    
    -- Queue Management
    queue_number INT,
    estimated_wait_time_minutes INT,
    
    -- Reason
    reason_for_visit TEXT,
    symptoms TEXT,
    
    -- Follow-up
    is_follow_up BOOLEAN DEFAULT FALSE,
    previous_appointment_id UUID,
    
    -- Payment
    consultation_fee DECIMAL(10,2),
    payment_status payment_status_enum DEFAULT 'pending',
    
    -- Status Tracking
    confirmed_at TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT,
    
    -- Notifications
    reminder_sent BOOLEAN DEFAULT FALSE,
    reminder_sent_at TIMESTAMP,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID,
    
    -- Foreign Keys
    CONSTRAINT fk_appointment_patient FOREIGN KEY (patient_id) 
        REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    CONSTRAINT fk_appointment_doctor FOREIGN KEY (doctor_id) 
        REFERENCES patient_portal.doctors(doctor_id) ON DELETE CASCADE,
    CONSTRAINT fk_appointment_facility FOREIGN KEY (facility_id) 
        REFERENCES patient_portal.facilities(facility_id) ON DELETE SET NULL,
    
    -- Business Rules
    CONSTRAINT future_appointment CHECK (
        appointment_date >= CURRENT_DATE
    ),
    CONSTRAINT valid_time_slot CHECK (
        duration_minutes > 0 AND duration_minutes <= 480
    )
);

-- Indexes
CREATE INDEX idx_appointments_patient ON patient_portal.appointments(patient_id);
CREATE INDEX idx_appointments_doctor ON patient_portal.appointments(doctor_id);
CREATE INDEX idx_appointments_date ON patient_portal.appointments(appointment_date);
CREATE INDEX idx_appointments_status ON patient_portal.appointments(appointment_status);
CREATE INDEX idx_appointments_datetime ON patient_portal.appointments(appointment_date, appointment_time);

-- Composite Index for slot availability
CREATE INDEX idx_appointments_slot_check 
ON patient_portal.appointments(doctor_id, appointment_date, appointment_time, appointment_status);

-- Unique constraint to prevent double booking
CREATE UNIQUE INDEX idx_unique_doctor_slot 
ON patient_portal.appointments(doctor_id, appointment_date, appointment_time)
WHERE appointment_status NOT IN ('cancelled', 'no_show');
```

**Business Logic:**
- Prevents double-booking same doctor slot
- Queue number auto-generated
- Auto-cancellation after 48 hours if not confirmed
- Reminder sent 24 hours before appointment

---

## FHIR Tables

### 6. `patient_portal.fhir_patients`

**Purpose:** FHIR R4 compliant patient resource for external systems

**Structure:**
```sql
CREATE TABLE patient_portal.fhir_patients (
    id BIGSERIAL PRIMARY KEY,
    
    -- FHIR Identifier
    fhir_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- Identifiers (FHIR Identifier type)
    mrn VARCHAR(50) UNIQUE, -- Medical Record Number
    
    -- Name (HumanName)
    family_name VARCHAR(100),
    given_name VARCHAR(100),
    middle_name VARCHAR(100),
    prefix VARCHAR(20),
    suffix VARCHAR(20),
    
    -- Contact (ContactPoint)
    phone VARCHAR(20),
    email VARCHAR(255),
    
    -- Demographics
    birth_date DATE,
    gender VARCHAR(20), -- male, female, other, unknown
    
    -- Address (Address)
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    
    -- Marital Status (CodeableConcept)
    marital_status VARCHAR(50),
    
    -- Communication
    preferred_language VARCHAR(50),
    
    -- Emergency Contact
    emergency_contact_name VARCHAR(200),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relationship VARCHAR(50),
    
    -- FHIR Meta
    active BOOLEAN DEFAULT TRUE,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    version_id INT DEFAULT 1,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_fhir_patients_fhir_id ON patient_portal.fhir_patients(fhir_id);
CREATE INDEX idx_fhir_patients_mrn ON patient_portal.fhir_patients(mrn);
CREATE INDEX idx_fhir_patients_name ON patient_portal.fhir_patients(family_name, given_name);
CREATE INDEX idx_fhir_patients_email ON patient_portal.fhir_patients(email);
CREATE INDEX idx_fhir_patients_birthdate ON patient_portal.fhir_patients(birth_date);
```

**FHIR Mapping:**
- Maps to FHIR Patient resource (R4 spec)
- Used by FhirPatientController for external access
- Epic, Cerner, Practo can query this via FHIR API

---

### 7. `patient_portal.fhir_practitioners`

**Purpose:** FHIR R4 Practitioner resource

**Structure:**
```sql
CREATE TABLE patient_portal.fhir_practitioners (
    id BIGSERIAL PRIMARY KEY,
    
    -- FHIR Identifier
    fhir_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- Professional IDs
    license_number VARCHAR(100),
    npi_number VARCHAR(50), -- National Provider Identifier
    
    -- Name
    family_name VARCHAR(100),
    given_name VARCHAR(100),
    prefix VARCHAR(20),
    suffix VARCHAR(20),
    
    -- Contact
    phone VARCHAR(20),
    email VARCHAR(255),
    
    -- Qualifications (stored as JSONB)
    qualifications JSONB,
    
    -- Specialties (ElementCollection in JPA, JSONB in DB)
    specialties JSONB,
    
    -- Address
    address_line1 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    
    -- FHIR Meta
    active BOOLEAN DEFAULT TRUE,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_fhir_practitioners_fhir_id ON patient_portal.fhir_practitioners(fhir_id);
CREATE INDEX idx_fhir_practitioners_license ON patient_portal.fhir_practitioners(license_number);
CREATE INDEX idx_fhir_practitioners_specialties ON patient_portal.fhir_practitioners USING gin(specialties);
```

---

### 8. `patient_portal.fhir_appointments`

**Purpose:** FHIR R4 Appointment resource

**Structure:**
```sql
CREATE TABLE patient_portal.fhir_appointments (
    id BIGSERIAL PRIMARY KEY,
    
    -- FHIR Identifier
    fhir_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- References
    patient_fhir_id VARCHAR(100),
    practitioner_fhir_id VARCHAR(100),
    
    -- Status
    status VARCHAR(50), -- proposed, pending, booked, arrived, fulfilled, cancelled
    
    -- Timing
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    
    -- Type
    service_type VARCHAR(100),
    appointment_type VARCHAR(100),
    
    -- Reason
    reason_code VARCHAR(100),
    reason_reference TEXT,
    
    -- Description
    description TEXT,
    comment TEXT,
    
    -- Payment
    payment_required BOOLEAN DEFAULT FALSE,
    payment_amount DECIMAL(10,2),
    payment_status VARCHAR(50),
    
    -- FHIR Meta
    created TIMESTAMP,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT fk_fhir_appointment_patient FOREIGN KEY (patient_fhir_id) 
        REFERENCES patient_portal.fhir_patients(fhir_id),
    CONSTRAINT fk_fhir_appointment_practitioner FOREIGN KEY (practitioner_fhir_id) 
        REFERENCES patient_portal.fhir_practitioners(fhir_id)
);

-- Indexes
CREATE INDEX idx_fhir_appointments_patient ON patient_portal.fhir_appointments(patient_fhir_id);
CREATE INDEX idx_fhir_appointments_practitioner ON patient_portal.fhir_appointments(practitioner_fhir_id);
CREATE INDEX idx_fhir_appointments_datetime ON patient_portal.fhir_appointments(start_time);
```

---

### 9. `patient_portal.fhir_observations`

**Purpose:** Clinical observations (vitals, lab results)

**Structure:**
```sql
CREATE TABLE patient_portal.fhir_observations (
    id BIGSERIAL PRIMARY KEY,
    
    -- FHIR Identifier
    fhir_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- References
    patient_fhir_id VARCHAR(100),
    practitioner_fhir_id VARCHAR(100),
    appointment_fhir_id VARCHAR(100),
    
    -- Status
    status VARCHAR(50), -- registered, preliminary, final, amended
    
    -- Category
    category VARCHAR(100), -- vital-signs, laboratory, imaging, exam
    
    -- Code (LOINC)
    code VARCHAR(100), -- e.g., '85354-9' for Blood Pressure
    code_display VARCHAR(255), -- e.g., 'Blood Pressure'
    code_system VARCHAR(255), -- 'http://loinc.org'
    
    -- Value
    value_quantity DECIMAL(10,3),
    value_unit VARCHAR(50),
    value_string VARCHAR(255),
    value_boolean BOOLEAN,
    value_codeable_concept VARCHAR(255),
    
    -- Interpretation
    interpretation_code VARCHAR(50), -- H (High), L (Low), N (Normal)
    interpretation_text VARCHAR(255),
    
    -- Timing
    effective_date_time TIMESTAMP,
    issued TIMESTAMP,
    
    -- FHIR Meta
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT fk_fhir_observation_patient FOREIGN KEY (patient_fhir_id) 
        REFERENCES patient_portal.fhir_patients(fhir_id),
    CONSTRAINT fk_fhir_observation_practitioner FOREIGN KEY (practitioner_fhir_id) 
        REFERENCES patient_portal.fhir_practitioners(fhir_id),
    CONSTRAINT fk_fhir_observation_appointment FOREIGN KEY (appointment_fhir_id) 
        REFERENCES patient_portal.fhir_appointments(fhir_id)
);

-- Indexes
CREATE INDEX idx_fhir_observations_patient ON patient_portal.fhir_observations(patient_fhir_id);
CREATE INDEX idx_fhir_observations_category ON patient_portal.fhir_observations(category);
CREATE INDEX idx_fhir_observations_code ON patient_portal.fhir_observations(code);
CREATE INDEX idx_fhir_observations_datetime ON patient_portal.fhir_observations(effective_date_time);
```

**LOINC Codes (Examples):**
- `8480-6`: Systolic Blood Pressure
- `8462-4`: Diastolic Blood Pressure
- `8867-4`: Heart Rate
- `8310-5`: Body Temperature
- `2093-3`: Total Cholesterol

---

## Compliance Tables

### 10. `patient_portal.consent_management`

**Purpose:** DPDP Act 2023/2025 compliance - Data consent tracking

**Structure:**
```sql
CREATE TABLE patient_portal.consent_management (
    consent_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL,
    
    -- Consent Details
    purpose VARCHAR(255) NOT NULL, -- 'health_records', 'billing', 'research'
    consent_given BOOLEAN NOT NULL,
    consent_text TEXT NOT NULL,
    
    -- Timing
    consent_given_at TIMESTAMP,
    consent_expires_at TIMESTAMP,
    consent_withdrawn_at TIMESTAMP,
    
    -- Scope
    data_categories JSONB, -- ['demographics', 'medical_history', 'lab_results']
    third_party_sharing BOOLEAN DEFAULT FALSE,
    third_parties JSONB, -- ['epic', 'practo']
    
    -- Verification
    ip_address VARCHAR(50),
    user_agent TEXT,
    consent_method VARCHAR(50), -- 'web', 'mobile', 'in_person'
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Audit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_consent_patient FOREIGN KEY (patient_id) 
        REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_consent_patient ON patient_portal.consent_management(patient_id);
CREATE INDEX idx_consent_purpose ON patient_portal.consent_management(purpose);
CREATE INDEX idx_consent_active ON patient_portal.consent_management(is_active);
```

---

### 11. `patient_portal.data_audit_logs`

**Purpose:** DPDP Act - Track all data access

**Structure:**
```sql
CREATE TABLE patient_portal.data_audit_logs (
    log_id BIGSERIAL PRIMARY KEY,
    
    -- Who
    user_id UUID,
    user_type VARCHAR(50), -- 'patient', 'doctor', 'admin', 'external_system'
    user_email VARCHAR(255),
    
    -- What
    action VARCHAR(100) NOT NULL, -- 'CREATE', 'READ', 'UPDATE', 'DELETE', 'EXPORT'
    resource_type VARCHAR(100), -- 'patient', 'appointment', 'medical_history'
    resource_id UUID,
    
    -- When
    action_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Where
    ip_address VARCHAR(50),
    user_agent TEXT,
    endpoint VARCHAR(255),
    
    -- How
    method VARCHAR(10), -- 'GET', 'POST', 'PUT', 'DELETE'
    
    -- Changes
    old_value JSONB,
    new_value JSONB,
    
    -- Compliance
    consent_id UUID, -- Reference to consent record
    legal_basis VARCHAR(100), -- 'consent', 'legal_obligation', 'vital_interest'
    
    -- Result
    success BOOLEAN,
    error_message TEXT,
    
    -- Retention
    retention_expiry TIMESTAMP -- Auto-delete after 7 years (DPDP requirement)
);

-- Indexes
CREATE INDEX idx_audit_user ON patient_portal.data_audit_logs(user_id);
CREATE INDEX idx_audit_resource ON patient_portal.data_audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_timestamp ON patient_portal.data_audit_logs(action_timestamp DESC);
CREATE INDEX idx_audit_action ON patient_portal.data_audit_logs(action);

-- Partitioning by month for performance
-- CREATE TABLE data_audit_logs_y2025m10 PARTITION OF data_audit_logs
-- FOR VALUES FROM ('2025-10-01') TO ('2025-11-01');
```

---

### 12. `patient_portal.email_verification_tokens`

**Purpose:** Email verification workflow

**Structure:**
```sql
CREATE TABLE patient_portal.email_verification_tokens (
    token_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL,
    email VARCHAR(255) NOT NULL,
    
    -- Token
    verification_token VARCHAR(255) UNIQUE NOT NULL,
    
    -- Expiry
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    verified_at TIMESTAMP,
    
    -- Status
    is_used BOOLEAN DEFAULT FALSE,
    
    CONSTRAINT fk_verification_patient FOREIGN KEY (patient_id) 
        REFERENCES patient_portal.patients(patient_id) ON DELETE CASCADE,
    
    CONSTRAINT token_not_expired CHECK (expires_at > CURRENT_TIMESTAMP)
);

-- Indexes
CREATE INDEX idx_verification_token ON patient_portal.email_verification_tokens(verification_token);
CREATE INDEX idx_verification_patient ON patient_portal.email_verification_tokens(patient_id);
CREATE INDEX idx_verification_expiry ON patient_portal.email_verification_tokens(expires_at);
```

---

## Table Relationships

### ER Diagram (Simplified)

```
┌──────────────┐
│  PATIENTS    │
│  (Core)      │
└──────┬───────┘
       │ 1
       │
       │ N
┌──────▼───────────────────────────────────────┐
│                                              │
│  ┌─────────────┐  ┌──────────────┐         │
│  │APPOINTMENTS │  │MEDICAL       │         │
│  │             │  │HISTORY       │         │
│  └──────┬──────┘  └──────────────┘         │
│         │                                    │
│         │ N                                  │
│  ┌──────▼───────┐  ┌──────────────┐        │
│  │  BILLING     │  │  MEDICATIONS │        │
│  │  RECORDS     │  │              │        │
│  └──────┬───────┘  └──────────────┘        │
│         │                                    │
│         │ N                                  │
│  ┌──────▼───────┐                           │
│  │  PAYMENT     │                           │
│  │TRANSACTIONS  │                           │
│  └──────────────┘                           │
└────────────────────────────────────────────┘

┌──────────────┐
│   DOCTORS    │
│   (Core)     │
└──────┬───────┘
       │ N
       │
       │ 1
┌──────▼───────┐
│  FACILITIES  │
│  (HFR)       │
└──────────────┘

FHIR Layer (Parallel)
┌──────────────┐     ┌───────────────┐
│FHIR_PATIENTS │────>│FHIR_          │
│              │     │APPOINTMENTS   │
└──────────────┘     └───────────────┘
       │                     │
       │                     │
       ▼                     ▼
┌──────────────┐     ┌───────────────┐
│FHIR_         │     │FHIR_          │
│PRACTITIONERS │     │OBSERVATIONS   │
└──────────────┘     └───────────────┘
```

---

## Indexes and Constraints

### Performance Indexes

```sql
-- Patient Search (Full-text)
CREATE INDEX idx_patients_fulltext 
ON patient_portal.patients 
USING gin(to_tsvector('english', 
    first_name || ' ' || last_name || ' ' || email));

-- Doctor Search by Specialty
CREATE INDEX idx_doctors_specialty_trgm 
ON patient_portal.doctors 
USING gin(specialization gin_trgm_ops);

-- Appointment Date Range Queries
CREATE INDEX idx_appointments_date_range 
ON patient_portal.appointments(appointment_date, appointment_status)
WHERE appointment_status != 'cancelled';

-- FHIR Patient Name Search
CREATE INDEX idx_fhir_patients_name_trgm 
ON patient_portal.fhir_patients 
USING gin((family_name || ' ' || given_name) gin_trgm_ops);
```

### Data Integrity Constraints

```sql
-- Prevent booking in the past
ALTER TABLE patient_portal.appointments
ADD CONSTRAINT no_past_bookings CHECK (
    appointment_date >= CURRENT_DATE
);

-- Doctor license must be valid
ALTER TABLE patient_portal.doctors
ADD CONSTRAINT valid_license CHECK (
    license_expiry_date IS NULL OR license_expiry_date > CURRENT_DATE
);

-- Payment amount must be positive
ALTER TABLE patient_portal.billing_records
ADD CONSTRAINT positive_amount CHECK (
    total_amount > 0
);
```

---

## Next Documents

- **03-API-ENDPOINTS.md** - Complete API reference
- **04-FRONTEND-COMPONENTS.md** - React components
- **05-BACKEND-SERVICES.md** - Service layer
- **06-INTEGRATION-FLOWS.md** - External integrations

---

**End of Document**
