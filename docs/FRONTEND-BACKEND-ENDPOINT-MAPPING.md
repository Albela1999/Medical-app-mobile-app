# Frontend-Backend Endpoint Mapping

## Overview
This document maps all API endpoints used by the **Patient App** (port 3000) and **Management App** (port 3001) to their corresponding backend endpoints (port 8081).

---

## API Base Configuration

Both frontend apps use the same base API URL:
```javascript
const API_BASE_URL = 'http://localhost:8081/api'
```

Backend base path: `/api` (configured in `application.properties`)

---

## Patient App (Port 3000) - Endpoints

### Patient-Specific Features

#### 1. Patient Registration
- **Frontend**: `PatientRegistration.js`
- **Method**: `POST`
- **Endpoint**: `/patients/register`
- **Full URL**: `http://localhost:8081/api/patients/register`
- **Backend Controller**: `PatientController.java`
- **Database**: `patient_portal.patients`
- **CORS**: ✅ Enabled for `localhost:3000`, `localhost:3001`
- **Request Body**:
```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string",
  "dateOfBirth": "YYYY-MM-DD",
  "gender": "MALE|FEMALE|OTHER",
  "bloodGroup": "A+|B+|O+|AB+|A-|B-|O-|AB-",
  "abhaNumber": "string",
  "password": "string"
}
```

#### 2. Get Patient Profile
- **Frontend**: `patientAPI.getById()`, `patientAPI.getByEmail()`
- **Endpoints**: 
  - `GET /patients/{id}`
  - `GET /patients/email/{email}`
  - `GET /patients/phone/{phoneNumber}`
  - `GET /patients/abha/{abhaId}`
- **Usage**: Patient dashboard, profile management

#### 3. Update Patient Profile
- **Frontend**: `patientAPI.update()`
- **Method**: `PUT`
- **Endpoint**: `/patients/{id}`
- **Usage**: Edit patient information

#### 4. Patient Appointments
- **Frontend**: `appointmentAPI.getPatientAppointments()`
- **Method**: `GET`
- **Endpoint**: `/appointments/patient/{patientId}`
- **Usage**: View patient's appointment history
- **Pagination**: `?page=0&size=20`

#### 5. Book Appointment
- **Frontend**: `appointmentAPI.book()`
- **Method**: `POST`
- **Endpoint**: `/appointments/book`
- **Parameters**: `patientId`, `doctorId`, `facilityId`, `appointmentDate`, `appointmentTime`, `appointmentType`, `reasonForVisit`

#### 6. Search Doctors
- **Frontend**: `doctorAPI.searchBySpecialization()`, `doctorAPI.searchByName()`
- **Endpoints**:
  - `GET /doctors/search/specialization/{specialization}`
  - `GET /doctors/search/name?firstName=x&lastName=y`
  - `GET /doctors/accepting-patients`
- **Usage**: Find doctors for booking appointments

#### 7. Nearby Facilities Map
- **Frontend**: `NearbyFacilitiesMap.js`
- **Method**: `GET`
- **Endpoint**: `/api/v1/facilities/nearby`
- **Full URL**: `http://localhost:8081/api/v1/facilities/nearby`
- **Parameters**: `latitude`, `longitude`, `radiusMeters`
- **Backend Controller**: `FacilityController.java`
- **Database**: PostGIS query on `healthcare_providers.facilities`
- **Example**:
```javascript
fetch(`http://localhost:8081/api/v1/facilities/nearby?latitude=28.7041&longitude=77.1025&radiusMeters=5000`)
```

#### 8. Patient Billing
- **Frontend**: `billingAPI.getPatientBillings()`, `billingAPI.getUnpaidBills()`
- **Endpoints**:
  - `GET /billing/patient/{patientId}`
  - `GET /billing/patient/{patientId}/unpaid`
  - `GET /billing/patient/{patientId}/outstanding`
- **Usage**: View invoices and outstanding payments

#### 9. Email Verification
- **Frontend**: `emailVerificationAPI.verify()`, `emailVerificationAPI.resendVerificationEmail()`
- **Endpoints**:
  - `GET /email-verification/verify?token={token}`
  - `POST /email-verification/resend?email={email}`
- **Backend Controller**: `EmailVerificationController.java`

---

## Management App (Port 3001) - Endpoints

### Admin/Management-Specific Features

#### 1. Doctor Registration
- **Frontend**: `DoctorRegistration.js` (management-app)
- **Method**: `POST`
- **Endpoint**: `/doctors/register`
- **Full URL**: `http://localhost:8081/api/doctors/register`
- **Backend Controller**: `DoctorController.java`
- **Database**: `healthcare_providers.doctors`
- **CORS**: ✅ Enabled for `localhost:3000`, `localhost:3001`
- **Request Body**:
```json
{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "specialization": "string",
  "registrationNumber": "string",
  "qualifications": "string",
  "experience": "number",
  "consultationFee": "number"
}
```

#### 2. Facility Registration
- **Frontend**: `FacilityRegistration.js` (management-app)
- **Method**: `POST`
- **Endpoint**: `/api/v1/facilities/register`
- **Full URL**: `http://localhost:8081/api/v1/facilities/register`
- **Backend Controller**: `FacilityController.java`
- **Database**: `healthcare_providers.facilities`
- **CORS**: ✅ Enabled for `localhost:3000`, `localhost:3001`
- **Request Body**:
```json
{
  "name": "string",
  "facilityType": "HOSPITAL|CLINIC|DIAGNOSTIC_CENTER|PHARMACY",
  "address": "string",
  "city": "string",
  "state": "string",
  "pincode": "string",
  "phone": "string",
  "email": "string",
  "latitude": "number",
  "longitude": "number",
  "geocode": "string"
}
```

#### 3. Manage Doctors
- **Frontend**: `doctorAPI.update()`, `doctorAPI.deactivate()`, `doctorAPI.reactivate()`
- **Endpoints**:
  - `PUT /doctors/{id}` - Update doctor profile
  - `PUT /doctors/{id}/deactivate` - Deactivate doctor
  - `PUT /doctors/{id}/reactivate` - Reactivate doctor
  - `PUT /doctors/{id}/toggle-accepting-patients` - Toggle accepting patients
  - `PUT /doctors/{id}/rating` - Update rating
- **Usage**: Admin control over doctor accounts

#### 4. Manage Patients
- **Frontend**: `patientAPI.update()`, `patientAPI.deactivate()`, `patientAPI.reactivate()`
- **Endpoints**:
  - `PUT /patients/{id}` - Update patient profile
  - `PUT /patients/{id}/deactivate` - Deactivate patient
  - `PUT /patients/{id}/reactivate` - Reactivate patient
  - `PUT /patients/{id}/verify-email` - Verify email
  - `PUT /patients/{id}/verify-phone` - Verify phone
- **Usage**: Admin management of patient accounts

#### 5. Appointment Management
- **Frontend**: `appointmentAPI.getDoctorAppointments()`, `appointmentAPI.getByStatus()`
- **Endpoints**:
  - `GET /appointments/doctor/{doctorId}` - Doctor's appointments
  - `GET /appointments/status/{status}` - Appointments by status
  - `GET /appointments/doctor/{doctorId}/today` - Today's appointments
  - `GET /appointments/date-range` - Appointments in date range
  - `PUT /appointments/{id}/confirm` - Confirm appointment
  - `PUT /appointments/{id}/cancel` - Cancel appointment
  - `PUT /appointments/{id}/check-in` - Check-in patient
  - `PUT /appointments/{id}/complete` - Complete appointment
- **Usage**: Clinic staff managing appointments

#### 6. Billing Management
- **Frontend**: `billingAPI.create()`, `billingAPI.recordPayment()`
- **Endpoints**:
  - `POST /billing` - Create billing record
  - `GET /billing/{id}` - Get billing record
  - `GET /billing/invoice/{invoiceNumber}` - Get by invoice number
  - `PUT /billing/{id}/payment` - Record payment
  - `PUT /billing/{id}/late-fee` - Apply late fee
  - `PUT /billing/{id}/insurance-claim` - Process insurance
  - `GET /billing/overdue` - Get overdue bills
  - `GET /billing/status/{status}` - Get by payment status
  - `DELETE /billing/{id}` - Cancel billing record
- **Usage**: Admin/billing department

#### 7. Dashboard Statistics
- **Frontend**: `dashboardAPI.getOverallStats()`, `dashboardAPI.getDoctorDashboard()`
- **Endpoints**:
  - `GET /doctors/count/active` - Active doctor count
  - `GET /patients/count/active` - Active patient count
  - `GET /appointments/statistics` - Appointment statistics
  - `GET /appointments/doctor/{id}/count/{status}` - Appointment count by status
- **Usage**: Admin dashboard, analytics

---

## Common Endpoints (Used by Both Apps)

### Doctor Information (Read-Only for Patient App)
- **Frontend**: Both apps use `doctorAPI`
- **Endpoints**:
  - `GET /doctors` - All active doctors (paginated)
  - `GET /doctors/{id}` - Doctor details
  - `GET /doctors/search/specialization/{spec}` - Search by specialization
  - `GET /doctors/search/name` - Search by name
  - `GET /doctors/accepting-patients` - Doctors accepting new patients
  - `GET /doctors/search/rating/{minRating}` - By rating
  - `GET /doctors/search/experience` - By experience
  - `GET /doctors/available/{dayOfWeek}` - Available on day
  - `GET /doctors/search/advanced` - Advanced search

**Access Pattern**:
- **Patient App**: Read-only, for finding and booking doctors
- **Management App**: Full CRUD, for managing doctor records

### Appointment Information
- **Frontend**: Both apps use `appointmentAPI`
- **Common Endpoints**:
  - `GET /appointments/{id}` - Appointment details
  - `POST /appointments/book` - Book appointment
  - `PUT /appointments/{id}/reschedule` - Reschedule
  - `PUT /appointments/{id}/cancel` - Cancel

**Access Pattern**:
- **Patient App**: Patient-specific appointments (`/appointments/patient/{patientId}`)
- **Management App**: Doctor-specific and all appointments (`/appointments/doctor/{doctorId}`, `/appointments/status/{status}`)

### Facility Information
- **Frontend**: Both apps use facility endpoints
- **Endpoints**:
  - `GET /api/v1/facilities/nearby` - Nearby facilities (used by Patient App)
  - `GET /api/v1/facilities` - All facilities
  - `GET /api/v1/facilities/{id}` - Facility details
  - `GET /api/v1/facilities/type/{type}` - By type
  - `GET /api/v1/facilities/city/{city}` - By city

**Access Pattern**:
- **Patient App**: Search and view facilities (mainly `/nearby` endpoint)
- **Management App**: Full CRUD for facility management

---

## Backend Controllers Summary

| Controller | Base Path | Purpose | CORS Enabled |
|------------|-----------|---------|--------------|
| `PatientController` | `/patients` | Patient registration & management | ✅ |
| `DoctorController` | `/doctors` | Doctor registration & management | ✅ |
| `FacilityController` | `/api/v1/facilities` | Facility registration & nearby search | ✅ |
| `AppointmentController` | `/appointments` | Appointment booking & management | ❌ Need to add |
| `BillingController` | `/billing` | Billing & payment management | ❌ Need to add |
| `EmailVerificationController` | `/email-verification` | Email verification | ❌ Need to add |

---

## Database Tables

| Frontend Entity | Backend Table | Schema |
|----------------|---------------|--------|
| Patient | `patients` | `patient_portal` |
| Doctor | `doctors` | `healthcare_providers` |
| Facility | `facilities` | `healthcare_providers` |
| Appointment | `appointments` | `appointments` |
| Billing | `billing_records` | `billing` |

---

## Geospatial Features

### PostGIS Queries
- **Nearby Facilities**: Uses `ST_DWithin` and `ST_Distance` for radius-based search
- **Database Column**: `facilities.geocode` (geography type for accurate distance)
- **Frontend Map**: Leaflet with OpenStreetMap tiles
- **Components**: `LocationMapPicker`, `NearbyFacilitiesMap`

---

## Required Backend Updates

### 1. Add CORS to Additional Controllers

All controllers need CORS enabled for both frontend ports:

```java
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
```

**Controllers Needing CORS**:
- ✅ `PatientController` - Already added
- ✅ `DoctorController` - Already added
- ✅ `FacilityController` - Already added
- ❌ `AppointmentController` - **Need to add**
- ❌ `BillingController` - **Need to add**
- ❌ `EmailVerificationController` - **Need to add**

### 2. Missing Backend Endpoints

Based on frontend API calls, the following endpoints may need verification:

#### Appointment Statistics
- `GET /appointments/statistics` - Called by `dashboardAPI.getOverallStats()`
- `GET /appointments/doctor/{id}/count/{status}` - Called by `dashboardAPI.getDoctorDashboard()`

#### Patient Search
- `GET /patients/check-email/{email}` - Email availability check
- `GET /patients/check-phone/{phone}` - Phone availability check

---

## Testing Checklist

### Patient App (localhost:3000)
- [ ] Patient registration → `/api/patients/register`
- [ ] View nearby facilities → `/api/v1/facilities/nearby`
- [ ] Search doctors → `/api/doctors/search/*`
- [ ] Book appointment → `/api/appointments/book`
- [ ] View my appointments → `/api/appointments/patient/{id}`
- [ ] View my billing → `/api/billing/patient/{id}`
- [ ] Email verification → `/api/email-verification/*`

### Management App (localhost:3001)
- [ ] Doctor registration → `/api/doctors/register`
- [ ] Facility registration → `/api/v1/facilities/register`
- [ ] Manage doctor accounts → `/api/doctors/{id}/*`
- [ ] Manage patient accounts → `/api/patients/{id}/*`
- [ ] View all appointments → `/api/appointments/status/{status}`
- [ ] Manage doctor schedule → `/api/appointments/doctor/{id}`
- [ ] Create billing → `/api/billing`
- [ ] Process payments → `/api/billing/{id}/payment`
- [ ] View dashboard stats → Multiple endpoints

### Common Features
- [ ] Get doctor details → `/api/doctors/{id}`
- [ ] Get facility details → `/api/v1/facilities/{id}`
- [ ] Cancel appointment → `/api/appointments/{id}/cancel`
- [ ] Reschedule appointment → `/api/appointments/{id}/reschedule`

---

## Authentication & Authorization

### Current Implementation
- Frontend stores JWT token in `localStorage.getItem('authToken')`
- Axios interceptor adds `Authorization: Bearer {token}` header
- Backend handles 401 responses → redirect to login
- Frontend clears token and redirects on unauthorized

### Role-Based Access (Future Enhancement)
- Patient role: Access to patient-specific endpoints only
- Doctor role: Access to doctor dashboard and appointments
- Admin role: Full access to management features
- Clinic staff: Limited access to appointment and billing management

---

## Port Configuration

| Component | Port | URL |
|-----------|------|-----|
| Patient App | 3000 | http://localhost:3000 |
| Management App | 3001 | http://localhost:3001 |
| Backend API | 8081 | http://localhost:8081 |
| PostgreSQL | 5432 | jdbc:postgresql://localhost:5432/medical_management_system |

---

## Environment Variables

### Frontend (.env)
```bash
REACT_APP_API_BASE_URL=http://localhost:8081/api
```

### Backend (application.properties)
```properties
server.port=8081
server.servlet.context-path=/api
spring.datasource.url=jdbc:postgresql://localhost:5432/medical_management_system
spring.datasource.username=postgres
spring.datasource.password=btplindia
```

---

## Next Steps

1. **Add CORS to remaining controllers**:
   - AppointmentController
   - BillingController
   - EmailVerificationController

2. **Verify missing endpoints exist in backend**:
   - Appointment statistics endpoints
   - Patient email/phone check endpoints

3. **Test all registration flows**:
   - Patient registration from patient app
   - Doctor registration from management app
   - Facility registration from management app

4. **Test geospatial features**:
   - Nearby facilities map with various radius values
   - Facility registration with location picker

5. **Implement authentication/authorization**:
   - Role-based access control
   - JWT token validation
   - Secure endpoints based on user roles

---

## Maintenance Notes

- **Endpoint changes**: Update both frontend `api.js` files and this documentation
- **New features**: Add endpoints to appropriate app (patient vs management)
- **Database changes**: Update table mappings in this document
- **CORS updates**: Add new origins if deploying to different domains
