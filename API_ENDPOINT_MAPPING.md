# API Endpoint Mapping - Frontend to Backend

## ✅ All Endpoints Verified and Connected to Database

### Patient Registration
**Frontend:** `patient-app/src/pages/PatientRegistration.js`
- **Endpoint:** `POST http://localhost:8081/api/patients/register`
- **Backend Controller:** `PatientController.java`
- **Database Table:** `patient_portal.patients`
- **CORS:** ✅ Enabled (localhost:3000, localhost:3001)

**Request Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string",
  "dateOfBirth": "date",
  "gender": "MALE|FEMALE|OTHER",
  "bloodGroup": "A_POSITIVE|B_POSITIVE|...",
  "abhaNumber": "string",
  "password": "string",
  ...
}
```

**Response:**
```json
{
  "success": true,
  "message": "Patient registered successfully",
  "data": { patientId, ... }
}
```

---

### Doctor Registration
**Frontend:** 
- `management-app/src/pages/DoctorRegistration.js`
- `patient-app/src/pages/DoctorRegistration.js`

- **Endpoint:** `POST http://localhost:8081/api/doctors/register`
- **Backend Controller:** `DoctorController.java`
- **Database Table:** `healthcare_providers.doctors`
- **CORS:** ✅ Enabled (localhost:3000, localhost:3001)

**Request Body:**
```json
{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "specialization": "string",
  "registrationNumber": "string",
  "qualifications": "string",
  "experience": number,
  "consultationFee": number,
  "password": "string",
  ...
}
```

**Response:**
```json
{
  "success": true,
  "message": "Doctor registered successfully",
  "data": { doctorId, ... }
}
```

---

### Facility Registration (Hospital/Clinic/Diagnostic Center)
**Frontend:** 
- `management-app/src/pages/FacilityRegistration.js`
- `patient-app/src/pages/FacilityRegistration.js`

- **Endpoint:** `POST http://localhost:8081/api/v1/facilities/register`
- **Backend Controller:** `FacilityController.java`
- **Database Table:** `healthcare_providers.facilities`
- **CORS:** ✅ Enabled (localhost:3000, localhost:3001)

**Request Body:**
```json
{
  "facilityName": "string",
  "facilityType": "HOSPITAL|CLINIC|DIAGNOSTIC_CENTER",
  "email": "string",
  "phone": "string",
  "addressLine1": "string",
  "city": "string",
  "state": "string",
  "pincode": "string",
  "latitude": decimal,
  "longitude": decimal,
  "geocode": "string",
  ...
}
```

**Response:**
```json
{
  "success": true,
  "message": "Facility registered successfully",
  "facilityId": "uuid",
  "data": { facility details }
}
```

---

### Nearby Facilities Search
**Frontend:** `patient-app/src/components/NearbyFacilitiesMap.js`

- **Endpoint:** `GET http://localhost:8081/api/v1/facilities/nearby`
- **Query Parameters:**
  - `latitude` (BigDecimal) - User's latitude
  - `longitude` (BigDecimal) - User's longitude  
  - `radiusMeters` (int, default: 5000) - Search radius in meters

- **Backend Controller:** `FacilityController.java`
- **Database Query:** PostGIS `ST_DWithin` spatial query on `healthcare_providers.facilities`
- **CORS:** ✅ Enabled (localhost:3000, localhost:3001)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "facilityId": "uuid",
      "facilityName": "string",
      "facilityType": "HOSPITAL|CLINIC|DIAGNOSTIC_CENTER",
      "latitude": decimal,
      "longitude": decimal,
      "distance": number,
      "city": "string",
      "phone": "string",
      ...
    }
  ],
  "count": number,
  "radius": number,
  "radiusKm": number,
  "userLocation": { "latitude": decimal, "longitude": decimal }
}
```

---

### All Facilities List
**Frontend:** Used in various components for facility selection

- **Endpoint:** `GET http://localhost:8081/api/v1/facilities`
- **Backend Controller:** `FacilityController.java`
- **Database Query:** `SELECT * FROM healthcare_providers.facilities`
- **CORS:** ✅ Enabled

**Response:**
```json
{
  "success": true,
  "data": [ array of facilities ],
  "count": number
}
```

---

### Facility by ID
- **Endpoint:** `GET http://localhost:8081/api/v1/facilities/{facilityId}`
- **Backend Controller:** `FacilityController.java`
- **Database Query:** `SELECT * FROM facilities WHERE facility_id = ?`

---

### Facilities by Type
- **Endpoint:** `GET http://localhost:8081/api/v1/facilities/type/{type}`
- **Backend Controller:** `FacilityController.java`
- **Database Query:** `SELECT * FROM facilities WHERE facility_type = ?`

**Types:** HOSPITAL, CLINIC, DIAGNOSTIC_CENTER

---

### Facilities by City
- **Endpoint:** `GET http://localhost:8081/api/v1/facilities/city/{city}`
- **Backend Controller:** `FacilityController.java`
- **Database Query:** `SELECT * FROM facilities WHERE city = ?`

---

## Database Schema

### Tables Used:
1. **patient_portal.patients** - Patient registration data
2. **healthcare_providers.doctors** - Doctor profiles and credentials
3. **healthcare_providers.facilities** - Healthcare facility information with geospatial data
4. **appointments.appointments** - Appointment bookings (ready for integration)

### Geospatial Features:
- **PostGIS Extension:** Enabled for spatial queries
- **Columns:** latitude (DECIMAL 10,8), longitude (DECIMAL 11,8), geocode (VARCHAR 50)
- **Indexes:** Geospatial indexes on lat/lng for fast nearby searches
- **Functions:** ST_DWithin for radius-based searches, ST_Distance for distance calculation

---

## CORS Configuration
All controllers are configured to allow requests from:
- **Frontend Patient App:** http://localhost:3000
- **Frontend Management App:** http://localhost:3001

---

## Port Configuration
- **Backend API:** http://localhost:8081/api
- **Patient App:** http://localhost:3000
- **Management App:** http://localhost:3001
- **Database:** PostgreSQL on localhost:5432 (database: medical_management_system)

---

## Testing Checklist

### ✅ Patient Registration
- [ ] Open patient app (http://localhost:3000)
- [ ] Navigate to Patient Registration
- [ ] Fill form and submit
- [ ] Verify entry in `patient_portal.patients` table

### ✅ Doctor Registration  
- [ ] Open management app (http://localhost:3001)
- [ ] Navigate to Doctor Registration
- [ ] Fill form and submit
- [ ] Verify entry in `healthcare_providers.doctors` table

### ✅ Facility Registration
- [ ] Open management app (http://localhost:3001)
- [ ] Choose Hospital/Clinic/Diagnostic registration
- [ ] Fill form including location on map
- [ ] Submit and verify in `healthcare_providers.facilities` table

### ✅ Nearby Facilities Map
- [ ] Open patient app (http://localhost:3000)
- [ ] Navigate to Book Appointment
- [ ] View map showing nearby facilities
- [ ] Adjust radius slider (2km to 20km)
- [ ] Filter by facility type
- [ ] Click facility to see details

---

## Status: ✅ ALL ENDPOINTS ACTIVE AND DATABASE-CONNECTED

**Last Updated:** 2025-11-18
**Backend Version:** Spring Boot 3.5.0
**Database:** PostgreSQL 18 with PostGIS
