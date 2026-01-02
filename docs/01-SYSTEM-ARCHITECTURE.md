# MedMeeasy System Architecture

**Document Version:** 1.0  
**Last Updated:** October 25, 2025  
**Status:** Production Ready

---

## Table of Contents

1. [System Overview](#system-overview)
2. [Architecture Layers](#architecture-layers)
3. [Technology Stack](#technology-stack)
4. [Application Structure](#application-structure)
5. [Database Architecture](#database-architecture)
6. [Communication Flow](#communication-flow)

---

## System Overview

MedMeeasy is a **three-tier, microservices-ready** medical management system designed for Indian healthcare compliance.

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
├──────────────────────┬──────────────────────────────────────┤
│   Patient App        │    Management App                     │
│   (Port 3000)        │    (Port 3001)                        │
│   - React 18.3.1     │    - React 18.3.1                     │
│   - Patient Portal   │    - Admin Dashboard                  │
│   - Booking          │    - Doctor Dashboard                 │
│   - Registration     │    - Facility Management              │
└──────────────────────┴──────────────────────────────────────┘
                            ▼ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
├─────────────────────────────────────────────────────────────┤
│              Backend API (Port 8081)                         │
│              - Spring Boot 3.2.0                             │
│              - Java 21 LTS                                   │
│              - RESTful API                                   │
│              - JWT Authentication                            │
│              - FHIR R4 Support                               │
└─────────────────────────────────────────────────────────────┘
                            ▼ JDBC
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                              │
├─────────────────────────────────────────────────────────────┤
│              PostgreSQL 18 (Port 5432)                       │
│              - 8 Schemas (Multi-tenant ready)                │
│              - FHIR Resources Tables                         │
│              - Compliance Tables (ABDM, NHCX, DPDP)          │
└─────────────────────────────────────────────────────────────┘
```

---

## Architecture Layers

### 1. Presentation Layer (Frontend)

#### Patient App (`patient-app/`)
**Purpose:** Patient-facing portal for healthcare interactions

**Key Features:**
- Patient registration with ABHA ID
- Appointment booking
- Medical history viewing
- Doctor availability search
- Email verification workflow

**Entry Point:** `src/index.js` → `App.js`

**Routing:**
```javascript
/ (Home)
├── /register/patient (Patient Registration)
├── /register/doctor (Doctor Registration)
├── /register/facility (Facility Registration)
├── /dashboard (Patient Dashboard)
├── /book (Book Appointment)
├── /appointments (My Appointments)
├── /doctors (Doctor Availability)
├── /verify-email (Email Verification)
└── /verification-sent (Verification Confirmation)
```

**State Management:** React Hooks + Local Storage

**API Communication:** Axios (`src/utils/api.js`)

---

#### Management App (`management-app/`)
**Purpose:** Admin and healthcare provider management

**Key Features:**
- Role-based dashboards (Doctor, Hospital Admin, Clinic Admin)
- Staff management
- Facility registration (HFR compliant)
- Appointment management
- Patient monitoring

**Entry Point:** `src/index.js` → `App.js`

**Authentication:** Context API (`src/contexts/AuthContext.js`)

**Routing:**
```javascript
/ (Role Selection)
├── /login (Secure Login)
├── /register/doctor (Doctor Registration - HPR)
├── /register/facility (Facility Registration - HFR)
├── /doctor-dashboard (Doctor Dashboard)
├── /hospital-management (Hospital Admin)
├── /clinic-admin (Clinic Admin)
└── /diagnostic-center (Diagnostic Center)
```

**Role Types:**
- `DOCTOR` - Healthcare practitioners
- `HOSPITAL_ADMIN` - Hospital management
- `CLINIC_ADMIN` - Clinic operations
- `DIAGNOSTIC_CENTER` - Lab/diagnostic management

---

### 2. Application Layer (Backend)

#### Spring Boot Architecture

**Main Application Class:**
```
PatientPortalApplication.java
├── @SpringBootApplication
├── @EnableJpaAuditing (Database auditing)
├── @EnableAsync (Asynchronous processing)
├── @EnableScheduling (Scheduled tasks)
└── @EnableTransactionManagement
```

**Package Structure:**
```
com.medmeeasy.patientportal/
├── config/
│   ├── SecurityConfig.java (JWT, OAuth2)
│   ├── CorsConfig.java (Cross-origin)
│   └── AsyncConfig.java (Thread pools)
├── controller/
│   ├── PatientController.java
│   ├── DoctorController.java
│   ├── AppointmentController.java
│   ├── BillingController.java
│   ├── EmailVerificationController.java
│   └── FhirController.java
├── service/
│   ├── PatientService.java
│   ├── DoctorService.java
│   ├── AppointmentService.java
│   ├── EmailService.java
│   └── ConsentManagementService.java
├── repository/
│   ├── PatientRepository.java
│   ├── DoctorRepository.java
│   ├── AppointmentRepository.java
│   └── (JPA Repositories)
├── model/
│   ├── entity/ (JPA Entities)
│   ├── dto/ (Data Transfer Objects)
│   └── enums/ (Enumerations)
├── exception/
│   ├── GlobalExceptionHandler.java
│   ├── ResourceNotFoundException.java
│   └── BusinessException.java
└── integration/
    ├── adapter/ (External system adapters)
    ├── service/ (Integration managers)
    └── controller/ (Integration endpoints)

com.medmeeasy.fhir/
├── controller/
│   ├── FhirPatientController.java
│   ├── FhirPractitionerController.java
│   ├── FhirAppointmentController.java
│   ├── FhirObservationController.java
│   └── FhirCapabilityStatementController.java
├── service/
│   ├── FhirPatientService.java
│   ├── FhirPractitionerService.java
│   ├── FhirAppointmentService.java
│   └── FhirObservationService.java
├── repository/
│   ├── PatientRepository.java
│   ├── PractitionerRepository.java
│   ├── AppointmentRepository.java
│   └── ObservationRepository.java
├── entity/
│   ├── PatientEntity.java
│   ├── PractitionerEntity.java
│   ├── AppointmentEntity.java
│   └── ObservationEntity.java
├── mapper/
│   └── FhirPatientMapper.java
└── security/
    └── FhirSecurityConfig.java
```

---

### 3. Data Layer (Database)

#### PostgreSQL Schema Organization

**Database:** `medical_management_system`

**Schemas (8):**

```sql
1. patient_portal
   ├── patients (Main patient records)
   ├── patient_credentials (Authentication)
   ├── doctors (Healthcare providers)
   ├── facilities (Hospitals/Clinics)
   ├── appointments (Bookings)
   ├── medical_history (Patient history)
   ├── medications (Prescriptions)
   ├── allergies (Patient allergies)
   ├── billing_records (Billing)
   ├── payment_transactions (Payments)
   ├── notifications (Alerts)
   ├── consent_management (DPDP compliance)
   ├── data_audit_logs (Audit trail)
   └── email_verification_tokens (Email verification)

2. patient_portal.fhir_* (FHIR Resources)
   ├── fhir_patients (FHIR Patient entity)
   ├── fhir_practitioners (FHIR Practitioner)
   ├── fhir_appointments (FHIR Appointment)
   └── fhir_observations (FHIR Observation)

3. abdm_integration (ABDM Compliance)
   ├── abha_verifications
   ├── health_data_exchange
   └── consent_artifacts

4. nhcx_claims (NHCX Claims Processing)
   ├── claim_requests
   ├── claim_responses
   └── pre_authorizations

5. dpdp_compliance (Data Protection)
   ├── consent_records
   ├── data_access_logs
   └── breach_notifications

6. audit_logs (System Auditing)
   ├── user_activity_logs
   ├── api_access_logs
   └── security_events

7. workflow_engine (Clinical Workflows)
   ├── workflow_definitions
   ├── workflow_instances
   └── task_assignments

8. reporting_analytics (Reports)
   ├── appointment_analytics
   ├── revenue_reports
   └── patient_demographics
```

---

## Technology Stack

### Frontend Technologies

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Framework** | React | 18.3.1 | UI framework |
| **Routing** | React Router | 6.30.1 | Client-side routing |
| **HTTP Client** | Axios | 1.4.0 | API communication |
| **Styling** | Tailwind CSS | 3.3.0 | Utility-first CSS |
| **Icons** | Lucide React | 0.263.1 | Icon library |
| **State** | React Hooks | 18.3.1 | State management |
| **Build Tool** | Create React App | 5.0.1 | Development tooling |

### Backend Technologies

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Language** | Java | 21 LTS | Programming language |
| **Framework** | Spring Boot | 3.2.0 | Application framework |
| **ORM** | Hibernate/JPA | 6.x | Database mapping |
| **Security** | Spring Security | 6.x | Authentication/Authorization |
| **JWT** | JJWT | 0.12.3 | Token generation |
| **FHIR** | HAPI FHIR R4 | 7.8.0 | Healthcare interoperability |
| **API Docs** | SpringDoc OpenAPI | 2.3.0 | Swagger/OpenAPI |
| **Build** | Maven | 3.9.11 | Build automation |
| **Validation** | Hibernate Validator | 8.x | Input validation |
| **Caching** | Spring Data Redis | 3.x | Caching layer |
| **WebSocket** | Spring WebSocket | 6.x | Real-time communication |

### Database Technologies

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Database** | PostgreSQL | 18 | Relational database |
| **Pooling** | HikariCP | 5.x | Connection pooling |
| **Extensions** | uuid-ossp | - | UUID generation |
| **Extensions** | pgcrypto | - | Encryption |
| **Extensions** | pg_trgm | - | Full-text search |

---

## Application Structure

### Frontend File Structure

```
patient-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── FormComponents.js
│   │   ├── LoadingSpinner.js
│   │   ├── ErrorMessage.js
│   │   ├── SuccessMessage.js
│   │   ├── ABDMIntegration.js
│   │   ├── OnlinePayment.js
│   │   ├── Login.jsx
│   │   └── RegistrationSelection.jsx
│   ├── pages/               # Page components
│   │   ├── Home.js
│   │   ├── Dashboard.js
│   │   ├── PatientRegistration.js
│   │   ├── DoctorRegistration.js
│   │   ├── FacilityRegistration.js
│   │   ├── BookAppointment.js
│   │   ├── IntegratedBookAppointment.js
│   │   ├── MyAppointments.js
│   │   ├── EnhancedMyAppointments.js
│   │   ├── DoctorAvailability.js
│   │   ├── VerifyEmail.js
│   │   └── VerificationEmailSent.js
│   ├── utils/               # Utility functions
│   │   ├── api.js          # API client
│   │   ├── formValidation.js
│   │   └── socket.js       # WebSocket
│   ├── App.js              # Main app component
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
└── postcss.config.js       # PostCSS configuration
```

### Backend File Structure

```
backend-api/
├── src/main/
│   ├── java/com/medmeeasy/
│   │   ├── patientportal/
│   │   │   ├── PatientPortalApplication.java (Main)
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── model/
│   │   │   ├── dto/
│   │   │   └── exception/
│   │   ├── fhir/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── entity/
│   │   │   ├── mapper/
│   │   │   └── security/
│   │   └── integration/
│   │       ├── adapter/
│   │       ├── service/
│   │       ├── controller/
│   │       ├── config/
│   │       └── core/
│   └── resources/
│       ├── application.properties (Configuration)
│       ├── application-dev.properties
│       ├── application-prod.properties
│       └── static/
├── src/test/
│   └── java/com/medmeeasy/ (Unit tests)
├── pom.xml                 # Maven dependencies
└── target/                 # Build output
```

---

## Database Architecture

### Entity Relationship Overview

```
PATIENTS (Core)
    ├── 1:N → APPOINTMENTS
    ├── 1:N → MEDICAL_HISTORY
    ├── 1:N → MEDICATIONS
    ├── 1:N → ALLERGIES
    ├── 1:N → BILLING_RECORDS
    ├── 1:N → CONSENT_MANAGEMENT
    └── 1:1 → PATIENT_CREDENTIALS

DOCTORS (Core)
    ├── 1:N → APPOINTMENTS
    ├── 1:N → MEDICAL_HISTORY
    └── N:1 → FACILITIES

FACILITIES (Core)
    └── 1:N → DOCTORS

APPOINTMENTS (Transactional)
    ├── N:1 → PATIENTS
    ├── N:1 → DOCTORS
    ├── 1:N → BILLING_RECORDS
    └── 1:N → NOTIFICATIONS

BILLING_RECORDS (Financial)
    ├── N:1 → APPOINTMENTS
    └── 1:N → PAYMENT_TRANSACTIONS

FHIR_PATIENTS (Interoperability)
    ├── Maps to → PATIENTS
    └── FHIR R4 Standard Fields

FHIR_PRACTITIONERS (Interoperability)
    ├── Maps to → DOCTORS
    └── FHIR R4 Standard Fields

FHIR_APPOINTMENTS (Interoperability)
    ├── Maps to → APPOINTMENTS
    ├── N:1 → FHIR_PATIENTS
    └── N:1 → FHIR_PRACTITIONERS
```

---

## Communication Flow

### Request Flow (Patient Booking Appointment)

```
1. USER ACTION (Frontend)
   └─> Patient clicks "Book Appointment" button
       └─> IntegratedBookAppointment.js

2. FRONTEND PROCESSING
   └─> Form validation (formValidation.js)
       └─> API call via Axios (api.js)
           └─> POST /api/appointments

3. BACKEND ENTRY
   └─> AppointmentController.java
       └─> @PostMapping("/appointments")
           └─> bookAppointment(AppointmentDTO)

4. SERVICE LAYER
   └─> AppointmentService.java
       ├─> Validate patient exists (PatientService)
       ├─> Validate doctor exists (DoctorService)
       ├─> Check doctor availability
       ├─> Check slot conflicts
       └─> Create appointment entity

5. REPOSITORY LAYER
   └─> AppointmentRepository.java (Spring Data JPA)
       └─> save(Appointment)
           └─> JPA → Hibernate

6. DATABASE OPERATION
   └─> PostgreSQL
       ├─> INSERT INTO patient_portal.appointments
       ├─> UPDATE doctor availability
       └─> INSERT notification

7. RESPONSE CHAIN
   └─> Database → JPA → Repository → Service → Controller
       └─> ResponseEntity<ApiResponse<Appointment>>

8. FRONTEND UPDATE
   └─> Axios response → Component state update
       └─> Navigate to /appointments
           └─> Display success message
```

### FHIR External Integration Flow

```
1. EXTERNAL SYSTEM (Epic/Practo/Cerner)
   └─> GET https://medmeeasy.com/api/fhir/r4/Patient?name=John

2. FHIR CONTROLLER
   └─> FhirPatientController.java
       └─> searchPatients(name, birthdate, gender)

3. FHIR SERVICE
   └─> FhirPatientService.java
       └─> searchPatients(Map<String, String> params)

4. FHIR REPOSITORY
   └─> PatientRepository.java (FHIR)
       └─> Custom queries (findByNameContaining, etc.)

5. ENTITY TO RESOURCE MAPPING
   └─> FhirPatientMapper.java
       ├─> PatientEntity → FHIR Patient Resource
       └─> Create FHIR Bundle (JSON)

6. RESPONSE
   └─> FHIR R4 JSON Bundle
       └─> {
             "resourceType": "Bundle",
             "type": "searchset",
             "total": 1,
             "entry": [...]
           }
```

---

## Next Documents

- **02-DATABASE-SCHEMA.md** - Detailed database structure
- **03-API-ENDPOINTS.md** - Complete API reference
- **04-FRONTEND-COMPONENTS.md** - React component details
- **05-BACKEND-SERVICES.md** - Service layer architecture
- **06-INTEGRATION-FLOWS.md** - External system integration
- **07-SECURITY-COMPLIANCE.md** - Security and compliance details

---

**End of Document**
