# Medical Management System - Database Setup

## 📋 Overview

This directory contains the **complete and unified** database setup for the Medical Management System.

**Version 3.0** - All migration files have been **merged into one comprehensive schema file** for easier deployment and maintenance.

## 🎯 Single Source of Truth

**File:** `medical_management_system_complete.sql` (Version 3.0)

This unified file contains everything you need:
- Complete database schema setup
- Frontend-backend alignment updates
- **All facility management features merged:**
  - Operating hours support (start/end times)
  - Bed capacity tracking (total & ICU beds)
  - Geolocation support (latitude/longitude/geocode)
  - Haversine distance calculation function
  - Facility type as VARCHAR(50) for flexibility
  - Verification and registration system
- All necessary indexes, triggers, and constraints
- Compliance implementations
- User permissions
- Helper functions

**Optional File:** `fhir_sample_data.sql`
- Contains sample patient data for testing
- Run this AFTER the main schema file if you need test data

## ✅ Compliance Standards Implemented

- ✅ **ABDM** (Ayushman Bharat Digital Mission)
- ✅ **HPR** (Healthcare Professional Registry)
- ✅ **HFR** (Health Facility Registry)
- ✅ **FHIR R4** (Fast Healthcare Interoperability Resources)
- ✅ **NHCX** (National Health Claim Exchange)
- ✅ **NMC** (National Medical Commission)
- ✅ **NABH** (National Accreditation Board for Hospitals)
- ✅ **NABL** (National Accreditation Board for Laboratories)
- ✅ **DPDP Act 2023/2025** (Digital Personal Data Protection)
- ✅ **GDPR** Compliance

## 🚀 Quick Setup

### Prerequisites

- PostgreSQL 18 installed and running
- Database `medical_management_system` created
- psql command-line tool available

### One-Command Setup

**Step 1: Create the database schema**
```powershell
cd c:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\database
psql -U postgres -d medical_management_system -f medical_management_system_complete.sql
```

**Step 2 (Optional): Load sample FHIR data**
```powershell
psql -U postgres -d medical_management_system -f fhir_sample_data.sql
```

### What Gets Created

**8 Schemas:**
- `patient_portal` - Patient-related tables
- `healthcare_providers` - Doctors and facilities
- `appointments` - Appointment management
- `medical_records` - Patient medical records
- `billing` - Invoices and payments
- `notifications` - User notifications
- `audit` - Audit logs
- `security` - Authentication and credentials

**Main Tables:**
- ✅ `patient_portal.patients` - Patient records (ABDM compliant)
- ✅ `healthcare_providers.doctors` - Doctor profiles (HPR/NMC compliant)
- ✅ `healthcare_providers.facilities` - Healthcare facilities (HFR/NHCX compliant) **with geolocation**
- ✅ `security.users` - Unified authentication for all user types
- ✅ `appointments.appointments` - Appointment scheduling
- ✅ `billing.invoices` - Billing and payments
- ✅ `medical_records.patient_records` - Medical history
- ✅ `notifications.patient_notifications` - Notifications
- ✅ `patient_portal.consent_management` - DPDP Act compliance
- ✅ `patient_portal.data_audit_log` - DPDP Act audit trail

**Database Users:**
- `backend_app_user` (password: btplindia)
- `medical_app_user` (password: btplindia)

Both users have full permissions on all schemas.

**Utility Functions:**
- `convert_blood_group_from_frontend()` - Converts frontend blood group format to database format
- `calculate_distance()` - Haversine formula for geographic distance calculation (returns meters)
- `sync_postal_code()` - Auto-syncs pincode to postal_code field

## 📊 Database Schema Highlights

### Frontend-Backend Alignment

**Patient Registration** (21 fields)
- Personal info, address, ABHA ID
- DPDP consents (5 fields)
- Blood group format converter included

**Doctor Registration** (29 fields)
- Personal info, HPR/NMC compliance
- Work location details (hospital affiliation, HFR ID, work address)
- Emergency contact, preferred language
- DPDP consents (5 fields)

**Facility Registration** (38 fields) **[UPDATED - v3.0]**
- Basic info (name, type, email, phone)
- HFR/NHCX/FHIR R4 compliance fields
- NABH/NABL accreditation
- **Geolocation** (latitude, longitude, geocode) with validation
- **Operating hours** (start/end times)
- **Bed capacity** (total beds, ICU beds, available beds)
- Address with landmark and postal code
- **Registration number** (unique constraint)
- **Verification system** (is_verified, verification_status)
- Website, contact person details
- DPDP consents (5 fields)

### Special Features

✅ **Auto-Update Triggers** - All tables automatically update `updated_at` timestamp  
✅ **Blood Group Converter** - Function to convert frontend format (O_POSITIVE) to DB format (O+)  
✅ **Haversine Distance Calculator** - Geographic distance calculation in meters  
✅ **Postal Code Auto-Sync** - Automatically syncs pincode to postal_code  
✅ **Authentication Views** - 3 views combining entity data with auth status  
✅ **Geospatial Indexes** - Optimized for nearby facility search  
✅ **Comprehensive Indexes** - Optimized for fast queries  
✅ **DPDP Compliance** - Full consent management and audit logging  

## 🗺️ Geolocation Features

The system includes full support for location-based facility search:

**Database Functions:**
- `calculate_distance(lat1, lon1, lat2, lon2)` - Returns distance in meters using Haversine formula

**Facility Location Fields:**
- `latitude` DECIMAL(10,8) - Valid range: -90 to 90
- `longitude` DECIMAL(11,8) - Valid range: -180 to 180
- `geocode` VARCHAR(50) - Optional geocode reference

**Example Query - Find Nearby Facilities:**
```sql
SELECT 
    facility_name,
    facility_type,
    city,
    calculate_distance(19.0760, 72.8777, latitude, longitude) as distance_meters
FROM healthcare_providers.facilities
WHERE 
    is_active = true 
    AND is_verified = true
    AND latitude IS NOT NULL 
    AND longitude IS NOT NULL
ORDER BY distance_meters
LIMIT 10;
```

## 🔧 Verification

After running the setup, verify the installation:

```sql
-- Check if all schemas exist
SELECT schema_name FROM information_schema.schemata 
WHERE schema_name IN ('patient_portal', 'healthcare_providers', 'appointments', 
                      'medical_records', 'billing', 'notifications', 'audit', 'security');

-- Check if main tables exist
SELECT table_schema, table_name 
FROM information_schema.tables 
WHERE table_schema IN ('patient_portal', 'healthcare_providers', 'security')
ORDER BY table_schema, table_name;

-- Check if users exist
SELECT usename FROM pg_user WHERE usename IN ('backend_app_user', 'medical_app_user');

-- Test blood group converter function
SELECT convert_blood_group_to_db('O_POSITIVE'); -- Should return 'O+'

-- Test distance calculator function
SELECT calculate_distance(19.0760, 72.8777, 28.6139, 77.2090); -- Mumbai to Delhi: ~1146km

-- Verify facility table has all new columns
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'healthcare_providers' 
  AND table_name = 'facilities'
ORDER BY ordinal_position;
```

## 📝 Migration Notes

### Changes from Previous Versions

**Merged Files:**
- ❌ `complete_database_setup.sql` (old)
- ❌ `frontend_backend_alignment_update.sql` (old)
- ✅ `medical_management_system_complete.sql` (new - contains everything)

**New Features in v2.0:**
- ✅ Unified authentication table (`security.users`)
- ✅ 11 new fields in doctors table (work location, contacts)
- ✅ Blood group format conversion function
- ✅ 3 authentication views for easy queries
- ✅ Enhanced DPDP compliance fields

## 🔐 Security Notes

**Password Security:**
- Default passwords should be changed in production
- Use environment variables for sensitive data
- Enable SSL for database connections

**DPDP Act Compliance:**
- All user consents are tracked
- Audit logs capture all data access
- Right to be forgotten supported
- Data retention policies enforced

## 📚 Related Documentation

- `/FRONTEND_BACKEND_FIELD_MAPPING.md` - Complete field mapping
- `/FRONTEND_BACKEND_ALIGNMENT_ACTION_PLAN.md` - Implementation guide

## 🆘 Troubleshooting

### Issue: Permission Denied
```sql
-- Re-grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA patient_portal TO backend_app_user;
```

### Issue: User Already Exists
The script handles this automatically with `IF NOT EXISTS` checks.

### Issue: Database Already Exists
The script uses `CREATE ... IF NOT EXISTS` so it's safe to re-run.

## 📞 Support

For issues or questions:
1. Check the verification queries above
2. Review the completion message in terminal output
3. Consult the field mapping documentation

---

**Version:** 2.0  
**Last Updated:** October 25, 2025  
**Status:** Production Ready ✅


   psql -U postgres -c "CREATE DATABASE medical_management_system;"├── patient_app_sample_data.sql        # Sample test data

   ```├── setup_database.ps1                 # Automated setup script (PowerShell)

├── healthcare_schema.sql              # Legacy schema (management app)

2. **Run the complete setup script**:├── security_audit_schema.sql          # Additional security schema

   ```bash└── sample_data.sql                    # Legacy sample data

   psql -U postgres -d medical_management_system -f complete_database_setup.sql```

   ```

---

### What Gets Created

## 🚀 Quick Start

#### Schemas

- `patient_portal` - Patient-related tables### Prerequisites

- `healthcare_providers` - Doctors and facilities- PostgreSQL 12.x or higher installed

- `appointments` - Appointment management- Administrative access to PostgreSQL

- `medical_records` - Patient medical records- PowerShell (Windows) or psql command-line tool

- `billing` - Invoices and payments

- `notifications` - Notification system### Option 1: Automated Setup (Recommended)

- `audit` - Audit logs

- `security` - Authentication and credentials**For Windows PowerShell:**



#### Key Tables```powershell

# Navigate to database directory

**Patient Portal:**cd C:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\database

- `patients` - Patient records with ABDM, FHIR, NHCX, DPDP compliance

- `consent_management` - DPDP Act 2023/2025 consent tracking# Run automated setup script

- `data_audit_log` - Complete audit trail for data access.\setup_database.ps1

- `email_verification_tokens` - Email verification system```



**Healthcare Providers:**The script will:

- `doctors` - Doctor profiles with HPR compliance1. ✅ Check PostgreSQL installation

- `facilities` - Healthcare facilities with HFR/NHCX compliance2. ✅ Verify service status

3. ✅ Create database

**Appointments:**4. ✅ Create users

- `appointments` - Appointment scheduling and management5. ✅ Install schema

6. ✅ Load sample data (optional)

**Medical Records:**7. ✅ Verify installation

- `patient_records` - Medical records with FHIR compliance

### Option 2: Manual Setup

**Billing:**

- `invoices` - Billing and payment tracking with NHCX```powershell

# Step 1: Navigate to PostgreSQL bin directory

**Notifications:**cd "C:\Program Files\PostgreSQL\16\bin"

- `patient_notifications` - Patient notification system

# Step 2: Connect to PostgreSQL

**Security:**.\psql.exe -U postgres

- `patient_credentials` - Authentication and session management

# Step 3: Create database

#### Database UserCREATE DATABASE medical_management_system;

- **Username:** `backend_app_user`

- **Password:** `btplindia`# Step 4: Exit and run schema

- **Permissions:** Full access to all schemas and tables\q



## Compliance Features# Step 5: Install schema

.\psql.exe -U postgres -d medical_management_system -f "C:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\database\patient_app_schema.sql"

### ABDM Integration

- ABHA Number (14-17 digit health ID)# Step 6: Load sample data (optional)

- ABHA Address.\psql.exe -U postgres -d medical_management_system -f "C:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\database\patient_app_sample_data.sql"

- HPR ID for doctors```

- HFR ID for facilities

---

### FHIR R4 Support

- Patient resource ID## 📊 Database Architecture

- Practitioner resource ID

- Organization resource ID### Schemas (8)

- Appointment resource ID

| Schema | Purpose | Tables |

### NHCX Compliance|--------|---------|--------|

- Beneficiary ID for patients| **patient_portal** | Patient profiles and registration | 2 |

- Provider Code for facilities| **healthcare_providers** | Doctors, facilities, schedules | 5 |

- Claim ID tracking| **appointments** | Appointment booking and management | 3 |

| **medical_records** | Medical history, allergies, medications | 3 |

### DPDP Act 2023/2025| **billing** | Invoices and payment processing | 2 |

- Granular consent management| **notifications** | Patient notification system | 1 |

- Right to be forgotten| **audit** | Activity and access logging | 2 |

- Data portability| **security** | Authentication and credentials | 1 |

- Complete audit trail

- Purpose-based data access### Key Features



## Schema Overview#### 1. Security & Compliance

- **Row-Level Security (RLS)**: Patients can only access their own data

```- **Optimistic Locking**: Prevents concurrent update conflicts using version control

medical_management_system- **Audit Logging**: Comprehensive tracking for HIPAA compliance

├── patient_portal- **Data Encryption**: Secure password hashing and sensitive data encryption

│   ├── patients (ABDM, FHIR, DPDP compliant)- **Access Control**: Role-based permissions (patient_app_user, patient_app_admin)

│   ├── consent_management

│   ├── data_audit_log#### 2. Data Integrity

│   └── email_verification_tokens- **Foreign Key Constraints**: Maintain referential integrity

├── healthcare_providers- **Check Constraints**: Validate data at database level

│   ├── doctors (HPR compliant)- **Triggers**: Automatic timestamp updates, version control

│   └── facilities (HFR/NHCX compliant)- **Unique Constraints**: Prevent duplicate records

├── appointments- **Generated Columns**: Calculated fields for consistency

│   └── appointments

├── medical_records#### 3. Performance Optimization

│   └── patient_records (FHIR compliant)- **40+ Indexes**: Strategic indexing for fast queries

├── billing- **Partial Indexes**: Optimize common query patterns

│   └── invoices (NHCX compliant)- **Full-Text Search**: Using pg_trgm extension

├── notifications- **Materialized Views**: Pre-computed summaries (planned)

│   └── patient_notifications- **Connection Pooling**: Support for application-level pooling

└── security

    └── patient_credentials#### 4. ABDM Integration

```- **ABHA ID**: Ayushman Bharat Health Account integration

- **Health Facility Registry (HFR)**: Facility registration

## Key Fields by Entity- **Healthcare Professional Registry (HPR)**: Doctor registration

- **HIU/HIP Support**: Health Information User/Provider interfaces

### Patients

- Basic info: name, email, phone, DOB, gender, blood group---

- ABDM: abha_id, abha_number, abha_address

- FHIR: fhir_patient_id## 🗂️ Core Entities

- NHCX: insurance_provider, nhcx_beneficiary_id

- DPDP: consent fields, right_to_be_forgotten, data_portability### Patients

**Primary entity for patient information**

### Doctors- Demographics (name, DOB, gender, blood group)

- Professional: specialization, qualification, experience- Contact details (email, phone, address)

- HPR: hpr_id, nmc_registration, state_medical_council, license_number- Emergency contacts

- FHIR: fhir_practitioner_id- ABHA ID integration

- DPDP: consent fields- Insurance information

- Medical profile (height, weight)

### Facilities

- Type: HOSPITAL, CLINIC, DIAGNOSTIC_CENTER### Doctors

- HFR: hfr_id, rohini_id**Healthcare provider information**

- NHCX: nhcx_provider_code- Professional details (specialty, qualification, experience)

- Accreditation: nabh_accredited, nabl_accredited- Registration (NMC number, HPR ID)

- FHIR: fhir_organization_id- Ratings and reviews

- DPDP: consent fields- Consultation fees

- Availability schedules

## Maintenance- Multi-facility support



### Backup### Facilities

```bash**Healthcare facilities (Hospitals, Clinics)**

pg_dump -U postgres medical_management_system > backup_$(date +%Y%m%d).sql- Facility information

```- Location and contact details

- Accreditation status (NABH, NABL)

### Restore- ABDM facility ID

```bash- Operating hours

psql -U postgres medical_management_system < backup_20251023.sql- Emergency services availability

```

### Appointments

## Security Notes**Appointment booking and management**

- Patient-Doctor-Facility relationship

1. **Change default password** for `backend_app_user` in production- Date and time scheduling

2. **Enable SSL** for database connections- Queue management

3. **Configure firewall** to restrict database access- Status tracking (pending, confirmed, completed, cancelled)

4. **Regular backups** recommended (daily minimum)- Consultation notes

5. **Audit log retention** as per DPDP Act requirements (minimum 3 years)- Follow-up management

- Rescheduling support

## Support

### Billing & Payments

For issues or questions:**Financial transactions**

- Check PostgreSQL logs: `/var/log/postgresql/`- Invoice generation

- Backend application logs: `medical-app-repo/backend-api/logs/`- Multiple charge types (consultation, lab, medicine)

- Review compliance documentation: `medical-app-repo/Compliance and Standards.txt`- GST calculation (18%)

- Payment methods (UPI, Card, Net Banking, Wallet, Cash)

## Version History- Payment gateway integration (Razorpay, Paytm)

- Insurance claim tracking

- **v1.0** (October 2025) - Initial consolidated setup with full compliance- Refund management


---

## 🔌 Connection String

### Node.js (with pg library)

```javascript
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'medical_management_system',
  user: 'patient_app_user',
  password: 'SecurePassword123!',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
```

### Python (with psycopg2)

```python
import psycopg2

conn = psycopg2.connect(
    host="localhost",
    port=5432,
    database="medical_management_system",
    user="patient_app_user",
    password="SecurePassword123!"
)
```

### Standard PostgreSQL URI

```
postgresql://patient_app_user:SecurePassword123!@localhost:5432/medical_management_system
```

---

## 📈 Sample Data

The `patient_app_sample_data.sql` file includes:

| Entity | Count | Details |
|--------|-------|---------|
| Patients | 5 | Various demographics and medical histories |
| Doctors | 6 | Multiple specialties and facilities |
| Facilities | 4 | Hospitals and clinics across cities |
| Appointments | 5 | Past, current, and future appointments |
| Billing Records | 3 | Various payment statuses |
| Medical History | 5 | Chronic conditions |
| Allergies | 6 | Medication and food allergies |
| Medications | 5 | Current prescriptions |
| Notifications | 4 | Different notification types |

### Sample Users

| Name | Email | Role | Password |
|------|-------|------|----------|
| Rajesh Kumar | rajesh.kumar@example.com | Patient | Password123! |
| Priya Sharma | priya.sharma@example.com | Patient | Password123! |
| Mohammed Ali | mohammed.ali@example.com | Patient | Password123! |
| Ananya Iyer | ananya.iyer@example.com | Patient | Password123! |
| Amit Patel | amit.patel@example.com | Patient | Password123! |

---

## 🔍 Common Queries

### Find Available Doctors

```sql
SELECT doctor_name, specialty, facility_name, city, 
       day_of_week, start_time, end_time
FROM healthcare_providers.doctor_availability_view
WHERE city = 'Mumbai' 
  AND specialty = 'Cardiology'
ORDER BY average_rating DESC;
```

### Patient Dashboard Summary

```sql
SELECT * FROM patient_portal.patient_dashboard_summary
WHERE patient_id = '550e8400-e29b-41d4-a716-446655440001';
```

### Upcoming Appointments

```sql
SELECT booking_reference, patient_name, doctor_name, 
       appointment_date, appointment_time, status
FROM appointments.appointment_details_view
WHERE patient_id = '550e8400-e29b-41d4-a716-446655440001'
  AND appointment_date >= CURRENT_DATE
ORDER BY appointment_date, appointment_time;
```

### Pending Payments

```sql
SELECT invoice_number, invoice_date, total_amount, 
       paid_amount, balance_amount
FROM billing.billing_records
WHERE patient_id = '550e8400-e29b-41d4-a716-446655440001'
  AND payment_status != 'completed'
ORDER BY invoice_date DESC;
```

---

## 🛠️ Maintenance

### Daily Tasks

```sql
-- Vacuum and analyze for performance
VACUUM ANALYZE;

-- Check database size
SELECT pg_size_pretty(pg_database_size('medical_management_system'));
```

### Weekly Tasks

```sql
-- Reindex for optimal performance
REINDEX DATABASE medical_management_system;

-- Update statistics
ANALYZE;
```

### Backup

```powershell
# Create backup
& "C:\Program Files\PostgreSQL\16\bin\pg_dump.exe" `
  -U postgres `
  -d medical_management_system `
  -F c `
  -b `
  -v `
  -f "C:\Backups\MedicalDB\backup_$(Get-Date -Format 'yyyyMMdd_HHmmss').backup"

# Restore backup
& "C:\Program Files\PostgreSQL\16\bin\pg_restore.exe" `
  -U postgres `
  -d medical_management_system `
  -v `
  "C:\Backups\MedicalDB\backup.backup"
```

---

## 🔒 Security Best Practices

### 1. Row-Level Security

```sql
-- Set patient context before queries
SET app.current_patient_id = '550e8400-e29b-41d4-a716-446655440001';

-- Now queries are automatically filtered
SELECT * FROM patient_portal.patients;  -- Only returns current patient
```

### 2. Optimistic Locking

```javascript
// Always check version when updating
const updatePatient = async (patientId, updates, currentVersion) => {
  const query = `
    UPDATE patient_portal.patients 
    SET email = $1, 
        version = version + 1,
        updated_at = CURRENT_TIMESTAMP
    WHERE patient_id = $2 
      AND version = $3
    RETURNING *;
  `;
  
  try {
    const result = await pool.query(query, [
      updates.email, 
      patientId, 
      currentVersion
    ]);
    
    if (result.rowCount === 0) {
      throw new Error('Concurrent update detected. Please refresh.');
    }
    
    return result.rows[0];
  } catch (error) {
    console.error('Update failed:', error);
    throw error;
  }
};
```

### 3. Password Security

```javascript
const bcrypt = require('bcrypt');

// Hash password before storing
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(12);
  return await bcrypt.hash(password, salt);
};

// Verify password
const verifyPassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | Detailed installation and configuration guide |
| [ERD_DOCUMENTATION.md](./ERD_DOCUMENTATION.md) | Entity relationships and data flow diagrams |
| [patient_app_schema.sql](./patient_app_schema.sql) | Complete database schema with comments |

---

## 🧪 Testing

### Verify Installation

```sql
-- Check all schemas exist
SELECT schema_name 
FROM information_schema.schemata 
WHERE schema_name IN (
  'patient_portal', 'healthcare_providers', 'appointments', 
  'medical_records', 'billing', 'notifications', 'audit', 'security'
);

-- Count records in key tables
SELECT 
  'Patients' as table_name, COUNT(*) as count 
FROM patient_portal.patients
UNION ALL
SELECT 'Doctors', COUNT(*) FROM healthcare_providers.doctors
UNION ALL
SELECT 'Facilities', COUNT(*) FROM healthcare_providers.facilities
UNION ALL
SELECT 'Appointments', COUNT(*) FROM appointments.appointments;
```

### Test Triggers

```sql
-- Test updated_at trigger
UPDATE patient_portal.patients 
SET phone = '+919876543299' 
WHERE patient_id = '550e8400-e29b-41d4-a716-446655440001';

-- Verify updated_at changed
SELECT patient_id, phone, updated_at 
FROM patient_portal.patients 
WHERE patient_id = '550e8400-e29b-41d4-a716-446655440001';
```

---

## 🐛 Troubleshooting

### Issue: Cannot connect to database

```powershell
# Check PostgreSQL service
Get-Service -Name postgresql*

# Start service if stopped
Start-Service -Name postgresql-x64-16
```

### Issue: Permission denied

```sql
-- Grant necessary permissions
GRANT USAGE ON SCHEMA patient_portal TO patient_app_user;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA patient_portal TO patient_app_user;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA appointments TO patient_app_user;
```

### Issue: Extension not found

```sql
-- Install required extensions as superuser
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gist";
```

---

## 📊 Statistics

- **Database Size**: ~50 MB (with sample data)
- **Tables**: 25+
- **Views**: 3
- **Indexes**: 40+
- **Triggers**: 10+
- **Functions**: 8+
- **Constraints**: 100+
- **Sample Records**: 50+

---

## 🤝 Contributing

When modifying the schema:

1. Always create migrations scripts
2. Document changes in ERD
3. Update sample data if needed
4. Test thoroughly before deployment
5. Maintain backward compatibility

---

## 📞 Support

For issues or questions:

1. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for common solutions
2. Review [ERD_DOCUMENTATION.md](./ERD_DOCUMENTATION.md) for data structure
3. Examine SQL comments in schema files
4. Contact database administrator

---

## 📝 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Oct 16, 2025 | Initial release with patient app schema |

---

## ⚖️ License

This database schema is part of the Medical Management System project.  
All rights reserved.

---

## 🎯 Next Steps

After database setup:

1. ✅ Configure application connection strings
2. ✅ Set up automated backups
3. ✅ Configure monitoring and alerting
4. ✅ Review security policies
5. ✅ Train development team on schema
6. ✅ Plan for production deployment

---

**Database Architect**: Senior Level Design  
**Created**: October 16, 2025  
**PostgreSQL Version**: 12.x or higher  
**Status**: Production Ready ✅
