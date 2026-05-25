package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.dto.ApiResponse;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.model.enums.BloodGroup;
import com.medmeeasy.patientportal.security.JwtTokenProvider;
import com.medmeeasy.patientportal.service.PatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

/**
 * REST Controller for Patient management
 */
@RestController
@RequestMapping("/patients")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
@Tag(name = "Patient Management", description = "APIs for managing patient profiles and information")
public class PatientController {

    private final PatientService patientService;
    private final JwtTokenProvider jwtTokenProvider;

    /**
     * Register a new patient
     */
    @PostMapping("/register")
    @Operation(summary = "Register new patient", description = "Create a new patient account with profile information")
    public ResponseEntity<ApiResponse<Patient>> registerPatient(@RequestBody Patient patient) {
        log.info("REST request to register patient: {}", patient.getEmail());
        Patient registeredPatient = patientService.registerPatient(patient);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Patient registered successfully", registeredPatient));
    }

   @GetMapping("/me")
public ResponseEntity<ApiResponse<Patient>> getMyProfile(
        @RequestHeader("Authorization") String token) {

    // 🔥 remove "Bearer "
    token = token.replace("Bearer ", "");

    // 🔥 extract email from JWT
    String email = jwtTokenProvider.getUsernameFromToken(token);

    Patient patient = patientService.getPatientByEmail(email);

    return ResponseEntity.ok(ApiResponse.success(patient));
}

    /**
     * Get patient by ID
     */
    @GetMapping("/{patientId}")
    @Operation(summary = "Get patient by ID", description = "Retrieve patient details by patient ID")
    public ResponseEntity<ApiResponse<Patient>> getPatientById(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to get patient by ID: {}", patientId);
        Patient patient = patientService.getPatientById(patientId);
        return ResponseEntity.ok(ApiResponse.success(patient));
    }

    /**
     * Get patient by email
     */
    @GetMapping("/email/{email}")
    @Operation(summary = "Get patient by email", description = "Retrieve patient details by email address")
    public ResponseEntity<ApiResponse<Patient>> getPatientByEmail(
            @Parameter(description = "Patient email") @PathVariable String email) {
        log.info("REST request to get patient by email: {}", email);
        Patient patient = patientService.getPatientByEmail(email);
        return ResponseEntity.ok(ApiResponse.success(patient));
    }

    /**
     * Get patient by phone number
     */
    @GetMapping("/phone/{phoneNumber}")
    @Operation(summary = "Get patient by phone", description = "Retrieve patient details by phone number")
    public ResponseEntity<ApiResponse<Patient>> getPatientByPhone(
            @Parameter(description = "Patient phone number") @PathVariable String phoneNumber) {
        log.info("REST request to get patient by phone: {}", phoneNumber);
        Patient patient = patientService.getPatientByPhoneNumber(phoneNumber);
        return ResponseEntity.ok(ApiResponse.success(patient));
    }

    /**
     * Get patient by ABHA ID
     */
    @GetMapping("/abha/{abhaId}")
    @Operation(summary = "Get patient by ABHA ID", description = "Retrieve patient details by ABHA (Ayushman Bharat) ID")
    public ResponseEntity<ApiResponse<Patient>> getPatientByAbhaId(
            @Parameter(description = "ABHA ID") @PathVariable String abhaId) {
        log.info("REST request to get patient by ABHA ID: {}", abhaId);
        Patient patient = patientService.getPatientByAbhaId(abhaId);
        return ResponseEntity.ok(ApiResponse.success(patient));
    }

    /**
     * Update patient profile
     */
    @PutMapping("/{patientId}")
    @Operation(summary = "Update patient profile", description = "Update patient information")
    public ResponseEntity<ApiResponse<Patient>> updatePatient(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId,
            @RequestBody Patient patientDetails) {
        log.info("REST request to update patient: {}", patientId);
        Patient updatedPatient = patientService.updatePatient(patientId, patientDetails);
        return ResponseEntity.ok(ApiResponse.success("Patient updated successfully", updatedPatient));
    }

    /**
     * Deactivate patient account
     */
    @PutMapping("/{patientId}/deactivate")
    @Operation(summary = "Deactivate patient", description = "Deactivate a patient account")
    public ResponseEntity<ApiResponse<Void>> deactivatePatient(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to deactivate patient: {}", patientId);
        patientService.deactivatePatient(patientId);
        return ResponseEntity.ok(ApiResponse.success("Patient deactivated successfully", null));
    }

    /**
     * Reactivate patient account
     */
    @PutMapping("/{patientId}/reactivate")
    @Operation(summary = "Reactivate patient", description = "Reactivate a patient account")
    public ResponseEntity<ApiResponse<Void>> reactivatePatient(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to reactivate patient: {}", patientId);
        patientService.reactivatePatient(patientId);
        return ResponseEntity.ok(ApiResponse.success("Patient reactivated successfully", null));
    }

    /**
     * Get all active patients with pagination
     */
    @GetMapping
    @Operation(summary = "Get all active patients", description = "Retrieve all active patients with pagination")
    public ResponseEntity<ApiResponse<Page<Patient>>> getAllActivePatients(
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "20") int size) {
        log.info("REST request to get all active patients - page: {}, size: {}", page, size);
        Pageable pageable = PageRequest.of(page, size);
        Page<Patient> patients = patientService.getAllActivePatients(pageable);
        return ResponseEntity.ok(ApiResponse.success(patients));
    }

    /**
     * Search patients by name
     */
    @GetMapping("/search/name")
    @Operation(summary = "Search patients by name", description = "Search patients by first name or last name")
    public ResponseEntity<ApiResponse<List<Patient>>> searchPatientsByName(
            @Parameter(description = "First name") @RequestParam(required = false) String firstName,
            @Parameter(description = "Last name") @RequestParam(required = false) String lastName) {
        log.info("REST request to search patients by name - firstName: {}, lastName: {}", firstName, lastName);
        List<Patient> patients = patientService.searchPatientsByName(
                firstName != null ? firstName : "", 
                lastName != null ? lastName : "");
        return ResponseEntity.ok(ApiResponse.success(patients));
    }

    /**
     * Get patients by city
     */
    @GetMapping("/city/{city}")
    @Operation(summary = "Get patients by city", description = "Retrieve all patients from a specific city")
    public ResponseEntity<ApiResponse<List<Patient>>> getPatientsByCity(
            @Parameter(description = "City name") @PathVariable String city) {
        log.info("REST request to get patients by city: {}", city);
        List<Patient> patients = patientService.getPatientsByCity(city);
        return ResponseEntity.ok(ApiResponse.success(patients));
    }

    /**
     * Get patients by age range
     */
    @GetMapping("/search/age-range")
    @Operation(summary = "Get patients by age range", description = "Retrieve patients within a specific age range")
    public ResponseEntity<ApiResponse<List<Patient>>> getPatientsByAgeRange(
            @Parameter(description = "Minimum age") @RequestParam int minAge,
            @Parameter(description = "Maximum age") @RequestParam int maxAge) {
        log.info("REST request to get patients by age range: {} - {}", minAge, maxAge);
        List<Patient> patients = patientService.getPatientsByAgeRange(minAge, maxAge);
        return ResponseEntity.ok(ApiResponse.success(patients));
    }

    /**
     * Get patients by blood group
     */
    @GetMapping("/blood-group/{bloodGroup}")
    @Operation(summary = "Get patients by blood group", description = "Retrieve patients with a specific blood group")
    public ResponseEntity<ApiResponse<List<Patient>>> getPatientsByBloodGroup(
            @Parameter(description = "Blood group") @PathVariable BloodGroup bloodGroup) {
        log.info("REST request to get patients by blood group: {}", bloodGroup);
        List<Patient> patients = patientService.getPatientsByBloodGroup(bloodGroup);
        return ResponseEntity.ok(ApiResponse.success(patients));
    }

    /**
     * Verify patient email
     */
    @PutMapping("/{patientId}/verify-email")
    @Operation(summary = "Verify email", description = "Mark patient email as verified")
    public ResponseEntity<ApiResponse<Void>> verifyEmail(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to verify email for patient: {}", patientId);
        patientService.verifyEmail(patientId);
        return ResponseEntity.ok(ApiResponse.success("Email verified successfully", null));
    }

    /**
     * Verify patient phone
     */
    @PutMapping("/{patientId}/verify-phone")
    @Operation(summary = "Verify phone", description = "Mark patient phone as verified")
    public ResponseEntity<ApiResponse<Void>> verifyPhone(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to verify phone for patient: {}", patientId);
        patientService.verifyPhone(patientId);
        return ResponseEntity.ok(ApiResponse.success("Phone verified successfully", null));
    }

    /**
     * Get active patient count
     */
    @GetMapping("/count/active")
    @Operation(summary = "Get active patient count", description = "Get total number of active patients")
    public ResponseEntity<ApiResponse<Long>> getActivePatientCount() {
        log.info("REST request to get active patient count");
        long count = patientService.getActivePatientCount();
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    /**
     * Check if email exists
     */
    @GetMapping("/check-email/{email}")
    @Operation(summary = "Check email availability", description = "Check if an email address is already registered")
    public ResponseEntity<ApiResponse<Boolean>> checkEmailExists(
            @Parameter(description = "Email address") @PathVariable String email) {
        log.info("REST request to check email exists: {}", email);
        boolean exists = patientService.emailExists(email);
        return ResponseEntity.ok(ApiResponse.success(exists));
    }

    /**
     * Check if phone exists
     */
    @GetMapping("/check-phone/{phoneNumber}")
    @Operation(summary = "Check phone availability", description = "Check if a phone number is already registered")
    public ResponseEntity<ApiResponse<Boolean>> checkPhoneExists(
            @Parameter(description = "Phone number") @PathVariable String phoneNumber) {
        log.info("REST request to check phone exists: {}", phoneNumber);
        boolean exists = patientService.phoneExists(phoneNumber);
        return ResponseEntity.ok(ApiResponse.success(exists));
    }
}
