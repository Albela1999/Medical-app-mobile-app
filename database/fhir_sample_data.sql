-- =====================================================
-- FHIR Database Schema and Sample Data
-- MedMeeasy FHIR R4 Implementation
-- =====================================================

-- Create schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS patient_portal;

SET search_path TO patient_portal;

-- =====================================================
-- Sample Patients
-- =====================================================
-- Note: The JPA entities will create the tables automatically
-- This script just provides sample INSERT statements for testing

-- Sample Patient 1
INSERT INTO fhir_patients (
    fhir_id, family_name, given_name, medical_record_number,
    birth_date, gender, phone_number, mobile_number, email,
    address_line1, city, state, postal_code, country,
    active, created_at, updated_at, version
) VALUES (
    'PT-001', 'Smith', 'John', 'MRN-001',
    '1990-05-15', 'MALE', '555-0101', '555-0102', 'john.smith@example.com',
    '123 Main St', 'Mumbai', 'Maharashtra', '400001', 'India',
    true, NOW(), NOW(), 0
) ON CONFLICT (fhir_id) DO NOTHING;

-- Sample Patient 2
INSERT INTO fhir_patients (
    fhir_id, family_name, given_name, medical_record_number,
    birth_date, gender, mobile_number, email,
    address_line1, city, state, postal_code, country,
    active, created_at, updated_at, version
) VALUES (
    'PT-002', 'Johnson', 'Sarah', 'MRN-002',
    '1985-08-22', 'FEMALE', '555-0201', 'sarah.johnson@example.com',
    '456 Park Avenue', 'Delhi', 'Delhi', '110001', 'India',
    true, NOW(), NOW(), 0
) ON CONFLICT (fhir_id) DO NOTHING;

-- Sample Patient 3
INSERT INTO fhir_patients (
    fhir_id, family_name, given_name, medical_record_number,
    birth_date, gender, mobile_number, email,
    address_line1, city, state, postal_code, country,
    blood_group, active, created_at, updated_at, version
) VALUES (
    'PT-003', 'Patel', 'Raj', 'MRN-003',
    '1978-12-10', 'MALE', '555-0301', 'raj.patel@example.com',
    '789 Ring Road', 'Bangalore', 'Karnataka', '560001', 'India',
    'O+', true, NOW(), NOW(), 0
) ON CONFLICT (fhir_id) DO NOTHING;

-- =====================================================
-- Sample Practitioners
-- =====================================================

-- Sample Practitioner 1 - Cardiologist
INSERT INTO fhir_practitioners (
    fhir_id, family_name, given_name, prefix, employee_id, license_number,
    gender, phone_number, email, department, designation,
    active, created_at, updated_at, version
) VALUES (
    'DR-001', 'Williams', 'Robert', 'Dr.', 'EMP-001', 'LIC-CAR-001',
    'MALE', '555-1001', 'dr.williams@medmeeasy.com', 'Cardiology', 'Senior Consultant',
    true, NOW(), NOW(), 0
) ON CONFLICT (fhir_id) DO NOTHING;

-- Add specialties for DR-001
INSERT INTO practitioner_specialties (practitioner_id, specialty)
SELECT id, 'Cardiology'
FROM fhir_practitioners
WHERE fhir_id = 'DR-001'
ON CONFLICT DO NOTHING;

INSERT INTO practitioner_specialties (practitioner_id, specialty)
SELECT id, 'Interventional Cardiology'
FROM fhir_practitioners
WHERE fhir_id = 'DR-001'
ON CONFLICT DO NOTHING;

-- Add qualifications for DR-001
INSERT INTO practitioner_qualifications (practitioner_id, qualification)
SELECT id, 'MBBS'
FROM fhir_practitioners
WHERE fhir_id = 'DR-001'
ON CONFLICT DO NOTHING;

INSERT INTO practitioner_qualifications (practitioner_id, qualification)
SELECT id, 'MD (Cardiology)'
FROM fhir_practitioners
WHERE fhir_id = 'DR-001'
ON CONFLICT DO NOTHING;

-- Sample Practitioner 2 - General Physician
INSERT INTO fhir_practitioners (
    fhir_id, family_name, given_name, prefix, employee_id, license_number,
    gender, phone_number, email, department, designation,
    active, created_at, updated_at, version
) VALUES (
    'DR-002', 'Kumar', 'Priya', 'Dr.', 'EMP-002', 'LIC-GP-002',
    'FEMALE', '555-1002', 'dr.kumar@medmeeasy.com', 'General Medicine', 'Consultant',
    true, NOW(), NOW(), 0
) ON CONFLICT (fhir_id) DO NOTHING;

-- Add specialties for DR-002
INSERT INTO practitioner_specialties (practitioner_id, specialty)
SELECT id, 'General Practice'
FROM fhir_practitioners
WHERE fhir_id = 'DR-002'
ON CONFLICT DO NOTHING;

INSERT INTO practitioner_qualifications (practitioner_id, qualification)
SELECT id, 'MBBS'
FROM fhir_practitioners
WHERE fhir_id = 'DR-002'
ON CONFLICT DO NOTHING;

-- =====================================================
-- Sample Appointments
-- =====================================================

-- Appointment 1
INSERT INTO fhir_appointments (
    fhir_id, patient_id, practitioner_id, status,
    appointment_date_time, duration_minutes, appointment_type,
    description, reason_for_visit, priority,
    location_name, room_number, consultation_fee, paid,
    created_at, updated_at, version
)
SELECT 
    'APT-001',
    (SELECT id FROM fhir_patients WHERE fhir_id = 'PT-001'),
    (SELECT id FROM fhir_practitioners WHERE fhir_id = 'DR-001'),
    'BOOKED',
    NOW() + INTERVAL '2 days', 30, 'Follow-up',
    'Cardiac check-up', 'Chest pain and irregular heartbeat', 'ROUTINE',
    'Cardiology Wing', 'C-101', 1500, false,
    NOW(), NOW(), 0
ON CONFLICT (fhir_id) DO NOTHING;

-- Appointment 2
INSERT INTO fhir_appointments (
    fhir_id, patient_id, practitioner_id, status,
    appointment_date_time, duration_minutes, appointment_type,
    description, reason_for_visit, priority,
    location_name, room_number, consultation_fee, paid,
    created_at, updated_at, version
)
SELECT 
    'APT-002',
    (SELECT id FROM fhir_patients WHERE fhir_id = 'PT-002'),
    (SELECT id FROM fhir_practitioners WHERE fhir_id = 'DR-002'),
    'BOOKED',
    NOW() + INTERVAL '1 day', 20, 'New Patient',
    'General consultation', 'Fever and cold', 'ROUTINE',
    'OPD', 'O-201', 800, false,
    NOW(), NOW(), 0
ON CONFLICT (fhir_id) DO NOTHING;

-- =====================================================
-- Sample Observations
-- =====================================================

-- Blood Pressure for PT-001
INSERT INTO fhir_observations (
    fhir_id, patient_id, practitioner_id, status, category,
    code, code_system, display, value_string, value_quantity, value_unit,
    interpretation_code, effective_date_time,
    created_at, updated_at, version
)
SELECT 
    'OBS-001',
    (SELECT id FROM fhir_patients WHERE fhir_id = 'PT-001'),
    (SELECT id FROM fhir_practitioners WHERE fhir_id = 'DR-001'),
    'FINAL', 'vital-signs',
    '85354-9', 'http://loinc.org', 'Blood Pressure', '120/80', 120, 'mm[Hg]',
    'NORMAL', NOW() - INTERVAL '1 day',
    NOW(), NOW(), 0
ON CONFLICT (fhir_id) DO NOTHING;

-- Heart Rate for PT-001
INSERT INTO fhir_observations (
    fhir_id, patient_id, practitioner_id, status, category,
    code, code_system, display, value_quantity, value_unit,
    interpretation_code, effective_date_time,
    created_at, updated_at, version
)
SELECT 
    'OBS-002',
    (SELECT id FROM fhir_patients WHERE fhir_id = 'PT-001'),
    (SELECT id FROM fhir_practitioners WHERE fhir_id = 'DR-001'),
    'FINAL', 'vital-signs',
    '8867-4', 'http://loinc.org', 'Heart Rate', 72, 'beats/min',
    'NORMAL', NOW() - INTERVAL '1 day',
    NOW(), NOW(), 0
ON CONFLICT (fhir_id) DO NOTHING;

-- Body Temperature for PT-002
INSERT INTO fhir_observations (
    fhir_id, patient_id, practitioner_id, status, category,
    code, code_system, display, value_quantity, value_unit,
    interpretation_code, effective_date_time,
    created_at, updated_at, version
)
SELECT 
    'OBS-003',
    (SELECT id FROM fhir_patients WHERE fhir_id = 'PT-002'),
    (SELECT id FROM fhir_practitioners WHERE fhir_id = 'DR-002'),
    'FINAL', 'vital-signs',
    '8310-5', 'http://loinc.org', 'Body Temperature', 38.5, 'Cel',
    'HIGH', NOW(),
    NOW(), NOW(), 0
ON CONFLICT (fhir_id) DO NOTHING;

-- =====================================================
-- Verification Query
-- =====================================================
-- Uncomment to verify the data

-- SELECT 'Patients' as table_name, COUNT(*) as count FROM fhir_patients
-- UNION ALL
-- SELECT 'Practitioners', COUNT(*) FROM fhir_practitioners
-- UNION ALL
-- SELECT 'Appointments', COUNT(*) FROM fhir_appointments
-- UNION ALL
-- SELECT 'Observations', COUNT(*) FROM fhir_observations;
