# API Endpoints Reference

**Document Version:** 1.0  
**Last Updated:** October 25, 2025  
**Base URL:** `http://localhost:8081/api`

---

## Table of Contents

1. [Authentication](#authentication)
2. [Patient APIs](#patient-apis)
3. [Doctor APIs](#doctor-apis)
4. [Appointment APIs](#appointment-apis)
5. [FHIR R4 APIs](#fhir-r4-apis)
6. [Billing APIs](#billing-apis)
7. [Email Verification APIs](#email-verification-apis)

---

## Authentication

### JWT Token Authentication

**Header Format:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Token Generation:**
```java
// JwtUtil.java (backend)
String token = Jwts.builder()
    .setSubject(userEmail)
    .claim("role", userRole)
    .setIssuedAt(new Date())
    .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 24 hours
    .signWith(secretKey)
    .compact();
```

**Frontend Token Storage:**
```javascript
// api.js
localStorage.setItem('authToken', token);

// Auto-attach to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## Patient APIs

### 1. Register Patient

**Endpoint:** `POST /patients/register`

**Controller:** `PatientController.java`
```java
@PostMapping("/register")
public ResponseEntity<ApiResponse<Patient>> registerPatient(@RequestBody Patient patient)
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "+91-9876543210",
  "dateOfBirth": "1990-05-15",
  "gender": "MALE",
  "bloodGroup": "O_POSITIVE",
  "abhaId": "12-3456-7890-1234",
  "abhaAddress": "john.doe@abdm",
  "addressLine1": "123 Main Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "postalCode": "400001",
  "emergencyContactName": "Jane Doe",
  "emergencyContactPhone": "+91-9876543211",
  "emergencyContactRelationship": "Spouse"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Patient registered successfully",
  "data": {
    "patientId": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "isVerified": false,
    "profileCompleted": true,
    "createdAt": "2025-10-25T10:30:00"
  },
  "timestamp": "2025-10-25T10:30:00"
}
```

**Frontend Call:**
```javascript
// PatientRegistration.js
const response = await patientAPI.register(patientData);
```

**Backend Flow:**
```
PatientController.registerPatient()
    ↓
PatientService.registerPatient()
    ↓
1. Validate email uniqueness
2. Validate phone uniqueness
3. Hash password (BCrypt)
4. Save to patient_portal.patients
5. Create patient_credentials
6. Generate email verification token
7. Send verification email
    ↓
PatientRepository.save()
    ↓
Database INSERT
```

---

### 2. Get Patient by ID

**Endpoint:** `GET /patients/{patientId}`

**Request:**
```http
GET /api/patients/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "patientId": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+91-9876543210",
    "dateOfBirth": "1990-05-15",
    "gender": "MALE",
    "bloodGroup": "O+",
    "abhaId": "12-3456-7890-1234",
    "heightCm": 175.5,
    "weightKg": 70.0,
    "isVerified": true,
    "profileCompleted": true
  }
}
```

**Frontend Call:**
```javascript
const patient = await patientAPI.getById(patientId);
```

---

### 3. Get Patient by Email

**Endpoint:** `GET /patients/email/{email}`

**Request:**
```http
GET /api/patients/email/john.doe@example.com
```

**Backend Code:**
```java
@GetMapping("/email/{email}")
public ResponseEntity<ApiResponse<Patient>> getPatientByEmail(@PathVariable String email) {
    Patient patient = patientService.getPatientByEmail(email);
    return ResponseEntity.ok(ApiResponse.success(patient));
}

// PatientService.java
public Patient getPatientByEmail(String email) {
    return patientRepository.findByEmail(email)
        .orElseThrow(() -> new ResourceNotFoundException("Patient not found with email: " + email));
}

// PatientRepository.java
Optional<Patient> findByEmail(String email);
```

---

### 4. Update Patient Profile

**Endpoint:** `PUT /patients/{patientId}`

**Request:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phoneNumber": "+91-9876543210",
  "heightCm": 176.0,
  "weightKg": 72.5,
  "addressLine1": "456 New Address"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Patient profile updated successfully",
  "data": { /* updated patient object */ }
}
```

---

### 5. Search Patients

**Endpoint:** `GET /patients/search`

**Query Parameters:**
- `name` - Search by first/last name
- `email` - Filter by email
- `phone` - Filter by phone
- `bloodGroup` - Filter by blood group
- `page` - Page number (default: 0)
- `size` - Page size (default: 20)

**Request:**
```http
GET /api/patients/search?name=John&bloodGroup=O+&page=0&size=10
```

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      { /* patient 1 */ },
      { /* patient 2 */ }
    ],
    "totalElements": 2,
    "totalPages": 1,
    "number": 0,
    "size": 10
  }
}
```

---

## Doctor APIs

### 1. Register Doctor

**Endpoint:** `POST /doctors/register`

**Request Body:**
```json
{
  "firstName": "Dr. Sarah",
  "lastName": "Johnson",
  "email": "dr.sarah@hospital.com",
  "phoneNumber": "+91-9876543220",
  "gender": "FEMALE",
  "specialization": "Cardiology",
  "qualification": "MBBS, MD (Cardiology)",
  "experienceYears": 15,
  "hprId": "HPR-12345678",
  "nmcRegistrationNumber": "NMC-987654321",
  "licenseNumber": "MH-DOC-12345",
  "licenseExpiryDate": "2027-12-31",
  "consultationFee": 1500.00,
  "consultationDurationMinutes": 30,
  "availableDays": ["Monday", "Tuesday", "Wednesday", "Friday"],
  "availableStartTime": "09:00:00",
  "availableEndTime": "17:00:00"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Doctor registered successfully. HPR verification pending.",
  "data": {
    "doctorId": "650e8400-e29b-41d4-a716-446655440001",
    "firstName": "Dr. Sarah",
    "lastName": "Johnson",
    "specialization": "Cardiology",
    "hprId": "HPR-12345678",
    "isVerified": false,
    "isActive": true
  }
}
```

**Backend Flow:**
```java
// DoctorController.java
@PostMapping("/register")
public ResponseEntity<ApiResponse<Doctor>> registerDoctor(@RequestBody Doctor doctor) {
    log.info("REST request to register doctor: {}", doctor.getEmail());
    Doctor registeredDoctor = doctorService.registerDoctor(doctor);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(ApiResponse.success("Doctor registered successfully", registeredDoctor));
}

// DoctorService.java
public Doctor registerDoctor(Doctor doctor) {
    // Validate email uniqueness
    if (doctorRepository.findByEmail(doctor.getEmail()).isPresent()) {
        throw new DuplicateResourceException("Email already registered");
    }
    
    // Validate HPR ID format
    if (!isValidHprId(doctor.getHprId())) {
        throw new BusinessException("Invalid HPR ID format");
    }
    
    // Set defaults
    doctor.setIsVerified(false);
    doctor.setIsActive(true);
    doctor.setIsAvailableForBooking(false); // Until verified
    
    // Save to database
    return doctorRepository.save(doctor);
}
```

---

### 2. Get Doctors by Specialization

**Endpoint:** `GET /doctors/specialization/{specialization}`

**Request:**
```http
GET /api/doctors/specialization/Cardiology
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "doctorId": "650e8400-e29b-41d4-a716-446655440001",
      "firstName": "Dr. Sarah",
      "lastName": "Johnson",
      "specialization": "Cardiology",
      "qualification": "MBBS, MD (Cardiology)",
      "experienceYears": 15,
      "consultationFee": 1500.00,
      "isAvailableForBooking": true,
      "availableDays": ["Monday", "Tuesday", "Wednesday", "Friday"]
    }
  ]
}
```

**Frontend Call:**
```javascript
// DoctorAvailability.js
const doctors = await doctorAPI.getBySpecialization('Cardiology');
```

---

### 3. Get Doctor Availability

**Endpoint:** `GET /doctors/{doctorId}/availability`

**Query Parameters:**
- `date` - Date in YYYY-MM-DD format

**Request:**
```http
GET /api/doctors/650e8400-e29b-41d4-a716-446655440001/availability?date=2025-10-26
```

**Response:**
```json
{
  "success": true,
  "data": {
    "doctorId": "650e8400-e29b-41d4-a716-446655440001",
    "date": "2025-10-26",
    "availableSlots": [
      {
        "time": "09:00",
        "available": true
      },
      {
        "time": "09:30",
        "available": true
      },
      {
        "time": "10:00",
        "available": false,
        "bookedBy": "John Doe"
      },
      {
        "time": "10:30",
        "available": true
      }
    ]
  }
}
```

**Backend Logic:**
```java
public List<TimeSlot> getDoctorAvailability(UUID doctorId, LocalDate date) {
    Doctor doctor = getDoctorById(doctorId);
    
    // Get doctor's working hours
    LocalTime startTime = doctor.getAvailableStartTime();
    LocalTime endTime = doctor.getAvailableEndTime();
    int slotDuration = doctor.getConsultationDurationMinutes();
    
    // Get existing appointments for that day
    List<Appointment> bookedAppointments = appointmentRepository
        .findByDoctorIdAndDate(doctorId, date);
    
    // Generate time slots
    List<TimeSlot> slots = new ArrayList<>();
    LocalTime currentTime = startTime;
    
    while (currentTime.isBefore(endTime)) {
        boolean isBooked = isSlotBooked(currentTime, bookedAppointments);
        slots.add(new TimeSlot(currentTime, !isBooked));
        currentTime = currentTime.plusMinutes(slotDuration);
    }
    
    return slots;
}
```

---

## Appointment APIs

### 1. Book Appointment

**Endpoint:** `POST /appointments`

**Request Body:**
```json
{
  "patientId": "550e8400-e29b-41d4-a716-446655440000",
  "doctorId": "650e8400-e29b-41d4-a716-446655440001",
  "appointmentDate": "2025-10-26",
  "appointmentTime": "10:30:00",
  "appointmentType": "CONSULTATION",
  "reasonForVisit": "Regular checkup",
  "symptoms": "Chest discomfort, occasional palpitations"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Appointment booked successfully",
  "data": {
    "appointmentId": "750e8400-e29b-41d4-a716-446655440002",
    "patientId": "550e8400-e29b-41d4-a716-446655440000",
    "doctorId": "650e8400-e29b-41d4-a716-446655440001",
    "appointmentDate": "2025-10-26",
    "appointmentTime": "10:30:00",
    "appointmentStatus": "PENDING",
    "queueNumber": 5,
    "consultationFee": 1500.00,
    "paymentStatus": "PENDING",
    "createdAt": "2025-10-25T11:00:00"
  }
}
```

**Backend Flow:**
```java
// AppointmentController.java
@PostMapping
public ResponseEntity<ApiResponse<Appointment>> bookAppointment(
        @RequestBody AppointmentDTO appointmentDTO) {
    
    Appointment appointment = appointmentService.bookAppointment(appointmentDTO);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(ApiResponse.success("Appointment booked successfully", appointment));
}

// AppointmentService.java
@Transactional
public Appointment bookAppointment(AppointmentDTO dto) {
    // 1. Validate patient exists
    Patient patient = patientService.getPatientById(dto.getPatientId());
    
    // 2. Validate doctor exists and is available
    Doctor doctor = doctorService.getDoctorById(dto.getDoctorId());
    if (!doctor.getIsAvailableForBooking()) {
        throw new BusinessException("Doctor is not available for booking");
    }
    
    // 3. Check slot availability
    if (isSlotBooked(dto.getDoctorId(), dto.getAppointmentDate(), dto.getAppointmentTime())) {
        throw new BusinessException("Selected time slot is already booked");
    }
    
    // 4. Create appointment
    Appointment appointment = new Appointment();
    appointment.setPatient(patient);
    appointment.setDoctor(doctor);
    appointment.setAppointmentDate(dto.getAppointmentDate());
    appointment.setAppointmentTime(dto.getAppointmentTime());
    appointment.setAppointmentType(dto.getAppointmentType());
    appointment.setAppointmentStatus(AppointmentStatus.PENDING);
    appointment.setConsultationFee(doctor.getConsultationFee());
    appointment.setPaymentStatus(PaymentStatus.PENDING);
    
    // 5. Generate queue number
    int queueNumber = getNextQueueNumber(dto.getDoctorId(), dto.getAppointmentDate());
    appointment.setQueueNumber(queueNumber);
    
    // 6. Save appointment
    Appointment savedAppointment = appointmentRepository.save(appointment);
    
    // 7. Send notification
    notificationService.sendAppointmentConfirmation(savedAppointment);
    
    // 8. Create billing record
    billingService.createBillingRecord(savedAppointment);
    
    return savedAppointment;
}
```

**Frontend Call:**
```javascript
// IntegratedBookAppointment.js
const handleSubmit = async (e) => {
  e.preventDefault();
  
  const appointmentData = {
    patientId: currentPatient.patientId,
    doctorId: selectedDoctor.doctorId,
    appointmentDate: selectedDate,
    appointmentTime: selectedTime,
    appointmentType: 'CONSULTATION',
    reasonForVisit: formData.reason,
    symptoms: formData.symptoms
  };
  
  try {
    const response = await appointmentAPI.book(appointmentData);
    navigate('/appointments', { 
      state: { message: 'Appointment booked successfully!' }
    });
  } catch (error) {
    setError(error.message);
  }
};
```

---

### 2. Get Patient Appointments

**Endpoint:** `GET /appointments/patient/{patientId}`

**Request:**
```http
GET /api/appointments/patient/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "appointmentId": "750e8400-e29b-41d4-a716-446655440002",
      "doctor": {
        "firstName": "Dr. Sarah",
        "lastName": "Johnson",
        "specialization": "Cardiology"
      },
      "appointmentDate": "2025-10-26",
      "appointmentTime": "10:30:00",
      "appointmentStatus": "CONFIRMED",
      "queueNumber": 5,
      "consultationFee": 1500.00,
      "paymentStatus": "COMPLETED"
    }
  ]
}
```

---

### 3. Cancel Appointment

**Endpoint:** `PUT /appointments/{appointmentId}/cancel`

**Request:**
```json
{
  "cancellationReason": "Personal emergency"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment cancelled successfully",
  "data": {
    "appointmentId": "750e8400-e29b-41d4-a716-446655440002",
    "appointmentStatus": "CANCELLED",
    "cancelledAt": "2025-10-25T12:00:00",
    "cancellationReason": "Personal emergency"
  }
}
```

**Backend Logic:**
```java
@PutMapping("/{appointmentId}/cancel")
@Transactional
public ResponseEntity<ApiResponse<Appointment>> cancelAppointment(
        @PathVariable UUID appointmentId,
        @RequestBody CancellationRequest request) {
    
    Appointment appointment = appointmentService.getAppointmentById(appointmentId);
    
    // Business rules
    if (appointment.getAppointmentStatus() == AppointmentStatus.COMPLETED) {
        throw new BusinessException("Cannot cancel completed appointment");
    }
    
    if (appointment.getAppointmentStatus() == AppointmentStatus.CANCELLED) {
        throw new BusinessException("Appointment already cancelled");
    }
    
    // Check cancellation deadline (24 hours before)
    LocalDateTime appointmentDateTime = LocalDateTime.of(
        appointment.getAppointmentDate(),
        appointment.getAppointmentTime()
    );
    
    if (LocalDateTime.now().plusHours(24).isAfter(appointmentDateTime)) {
        throw new BusinessException("Cannot cancel within 24 hours of appointment");
    }
    
    // Update appointment
    appointment.setAppointmentStatus(AppointmentStatus.CANCELLED);
    appointment.setCancelledAt(LocalDateTime.now());
    appointment.setCancellationReason(request.getReason());
    
    // Process refund if payment was made
    if (appointment.getPaymentStatus() == PaymentStatus.COMPLETED) {
        billingService.processRefund(appointment);
    }
    
    // Send notification
    notificationService.sendCancellationNotification(appointment);
    
    return ResponseEntity.ok(ApiResponse.success("Appointment cancelled", appointment));
}
```

---

## FHIR R4 APIs

### 1. FHIR Capability Statement

**Endpoint:** `GET /fhir/r4/metadata`

**Purpose:** Declares server capabilities (FHIR R4 standard requirement)

**Request:**
```http
GET /api/fhir/r4/metadata
Accept: application/fhir+json
```

**Response:**
```json
{
  "resourceType": "CapabilityStatement",
  "status": "active",
  "date": "2025-10-25",
  "publisher": "MedMeeasy",
  "kind": "instance",
  "fhirVersion": "4.0.1",
  "format": ["application/fhir+json"],
  "rest": [
    {
      "mode": "server",
      "resource": [
        {
          "type": "Patient",
          "interaction": [
            {"code": "read"},
            {"code": "search-type"},
            {"code": "create"},
            {"code": "update"},
            {"code": "delete"}
          ],
          "searchParam": [
            {"name": "name", "type": "string"},
            {"name": "birthdate", "type": "date"},
            {"name": "gender", "type": "token"},
            {"name": "email", "type": "string"}
          ]
        },
        {
          "type": "Practitioner",
          "interaction": [
            {"code": "read"},
            {"code": "search-type"}
          ],
          "searchParam": [
            {"name": "name", "type": "string"},
            {"name": "specialty", "type": "token"}
          ]
        },
        {
          "type": "Appointment",
          "interaction": [
            {"code": "read"},
            {"code": "search-type"},
            {"code": "create"},
            {"code": "update"}
          ]
        },
        {
          "type": "Observation",
          "interaction": [
            {"code": "read"},
            {"code": "search-type"}
          ]
        }
      ]
    }
  ]
}
```

**Backend Code:**
```java
// FhirCapabilityStatementController.java
@GetMapping("/fhir/r4/metadata")
public ResponseEntity<Map<String, Object>> getCapabilityStatement() {
    Map<String, Object> capability = new HashMap<>();
    capability.put("resourceType", "CapabilityStatement");
    capability.put("status", "active");
    capability.put("date", LocalDate.now().toString());
    // ... rest of capability statement
    return ResponseEntity.ok(capability);
}
```

---

### 2. Search FHIR Patients

**Endpoint:** `GET /fhir/r4/Patient`

**Query Parameters:**
- `name` - Patient name (family or given)
- `birthdate` - Date of birth (YYYY-MM-DD)
- `gender` - male, female, other
- `email` - Email address
- `identifier` - MRN or ABHA ID

**Request:**
```http
GET /api/fhir/r4/Patient?name=John&birthdate=1990-05-15
Accept: application/fhir+json
```

**Response (FHIR Bundle):**
```json
{
  "resourceType": "Bundle",
  "type": "searchset",
  "total": 1,
  "entry": [
    {
      "resource": {
        "resourceType": "Patient",
        "id": "PT-001",
        "identifier": [
          {
            "system": "http://medmeeasy.com/mrn",
            "value": "MRN-12345"
          },
          {
            "system": "http://ndhm.gov.in/abha",
            "value": "12-3456-7890-1234"
          }
        ],
        "name": [
          {
            "use": "official",
            "family": "Doe",
            "given": ["John"],
            "prefix": ["Mr."]
          }
        ],
        "telecom": [
          {
            "system": "phone",
            "value": "+91-9876543210",
            "use": "mobile"
          },
          {
            "system": "email",
            "value": "john.doe@example.com"
          }
        ],
        "gender": "male",
        "birthDate": "1990-05-15",
        "address": [
          {
            "use": "home",
            "line": ["123 Main Street"],
            "city": "Mumbai",
            "state": "Maharashtra",
            "postalCode": "400001",
            "country": "India"
          }
        ],
        "maritalStatus": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v3-MaritalStatus",
              "code": "M",
              "display": "Married"
            }
          ]
        },
        "contact": [
          {
            "relationship": [
              {
                "coding": [
                  {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0131",
                    "code": "C",
                    "display": "Emergency Contact"
                  }
                ]
              }
            ],
            "name": {
              "text": "Jane Doe"
            },
            "telecom": [
              {
                "system": "phone",
                "value": "+91-9876543211"
              }
            ]
          }
        ],
        "meta": {
          "lastUpdated": "2025-10-25T10:30:00Z",
          "versionId": "1"
        }
      }
    }
  ]
}
```

**Backend Flow:**
```java
// FhirPatientController.java
@GetMapping(produces = "application/fhir+json")
public ResponseEntity<Map<String, Object>> searchPatients(
        @RequestParam(required = false) String name,
        @RequestParam(required = false) String birthdate,
        @RequestParam(required = false) String gender) {
    
    // Build search parameters
    Map<String, String> searchParams = new HashMap<>();
    if (name != null) searchParams.put("name", name);
    if (birthdate != null) searchParams.put("birthdate", birthdate);
    if (gender != null) searchParams.put("gender", gender);
    
    // Query database
    List<PatientEntity> patients = fhirPatientService.searchPatients(searchParams);
    
    // Convert to FHIR Bundle
    Map<String, Object> bundle = fhirPatientMapper.createBundle(patients, patients.size());
    
    return ResponseEntity.ok(bundle);
}

// FhirPatientService.java
public List<PatientEntity> searchPatients(Map<String, String> params) {
    if (params.containsKey("name")) {
        return patientRepository.findByNameContaining(params.get("name"));
    }
    // ... other search logic
    return patientRepository.findAll();
}

// FhirPatientMapper.java
public Map<String, Object> toFhirResource(PatientEntity entity) {
    Map<String, Object> patient = new HashMap<>();
    patient.put("resourceType", "Patient");
    patient.put("id", entity.getFhirId());
    
    // Map identifiers
    List<Map<String, String>> identifiers = new ArrayList<>();
    identifiers.add(Map.of(
        "system", "http://medmeeasy.com/mrn",
        "value", entity.getMrn()
    ));
    patient.put("identifier", identifiers);
    
    // Map name
    Map<String, Object> name = Map.of(
        "use", "official",
        "family", entity.getFamilyName(),
        "given", List.of(entity.getGivenName())
    );
    patient.put("name", List.of(name));
    
    // ... rest of mapping
    return patient;
}
```

---

### 3. Get FHIR Patient by ID

**Endpoint:** `GET /fhir/r4/Patient/{id}`

**Request:**
```http
GET /api/fhir/r4/Patient/PT-001
Accept: application/fhir+json
```

**Response:** Single FHIR Patient resource (same structure as above)

---

### 4. Create FHIR Patient

**Endpoint:** `POST /fhir/r4/Patient`

**Request:**
```json
{
  "resourceType": "Patient",
  "identifier": [
    {
      "system": "http://medmeeasy.com/mrn",
      "value": "MRN-67890"
    }
  ],
  "name": [
    {
      "use": "official",
      "family": "Smith",
      "given": ["Jane"]
    }
  ],
  "telecom": [
    {
      "system": "email",
      "value": "jane.smith@example.com"
    }
  ],
  "gender": "female",
  "birthDate": "1992-03-20"
}
```

**Response (201 Created):**
```json
{
  "resourceType": "Patient",
  "id": "PT-002",
  /* ... full patient resource */
}
```

---

## Billing APIs

### 1. Create Billing Record

**Endpoint:** `POST /billing`

**Request:**
```json
{
  "appointmentId": "750e8400-e29b-41d4-a716-446655440002",
  "consultationFee": 1500.00,
  "additionalCharges": [
    {
      "description": "ECG Test",
      "amount": 500.00
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "billingId": "850e8400-e29b-41d4-a716-446655440003",
    "appointmentId": "750e8400-e29b-41d4-a716-446655440002",
    "totalAmount": 2000.00,
    "paymentStatus": "PENDING"
  }
}
```

---

### 2. Process Payment

**Endpoint:** `POST /billing/{billingId}/payment`

**Request:**
```json
{
  "paymentMethod": "UPI",
  "transactionId": "UPI1234567890",
  "amount": 2000.00
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment processed successfully",
  "data": {
    "paymentTransactionId": "950e8400-e29b-41d4-a716-446655440004",
    "paymentStatus": "COMPLETED",
    "transactionDate": "2025-10-25T12:30:00"
  }
}
```

---

## Email Verification APIs

### 1. Send Verification Email

**Endpoint:** `POST /email-verification/send`

**Request:**
```json
{
  "email": "john.doe@example.com",
  "patientId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Verification email sent successfully"
}
```

---

### 2. Verify Email Token

**Endpoint:** `GET /email-verification/verify?token={token}`

**Request:**
```http
GET /api/email-verification/verify?token=abc123def456ghi789
```

**Response:**
```json
{
  "success": true,
  "message": "Email verified successfully",
  "data": {
    "patientId": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john.doe@example.com",
    "isVerified": true
  }
}
```

**Backend Flow:**
```java
@GetMapping("/verify")
public ResponseEntity<ApiResponse<Patient>> verifyEmail(@RequestParam String token) {
    // Find token
    EmailVerificationToken verificationToken = tokenRepository
        .findByVerificationToken(token)
        .orElseThrow(() -> new BusinessException("Invalid verification token"));
    
    // Check expiry
    if (verificationToken.getExpiresAt().isBefore(LocalDateTime.now())) {
        throw new BusinessException("Verification token has expired");
    }
    
    // Check if already used
    if (verificationToken.getIsUsed()) {
        throw new BusinessException("Verification token already used");
    }
    
    // Update patient
    Patient patient = verificationToken.getPatient();
    patient.setIsVerified(true);
    patientRepository.save(patient);
    
    // Mark token as used
    verificationToken.setIsUsed(true);
    verificationToken.setVerifiedAt(LocalDateTime.now());
    tokenRepository.save(verificationToken);
    
    return ResponseEntity.ok(ApiResponse.success("Email verified", patient));
}
```

---

## Error Responses

### Standard Error Format

```json
{
  "success": false,
  "message": "Patient not found with email: invalid@example.com",
  "errors": [],
  "timestamp": "2025-10-25T10:30:00"
}
```

### HTTP Status Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `400 Bad Request` - Validation error
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate resource
- `500 Internal Server Error` - Server error

---

**Next Documents:**
- **04-FRONTEND-COMPONENTS.md** - React components
- **05-BACKEND-SERVICES.md** - Service layer details
- **06-INTEGRATION-FLOWS.md** - External integrations

---

**End of Document**
