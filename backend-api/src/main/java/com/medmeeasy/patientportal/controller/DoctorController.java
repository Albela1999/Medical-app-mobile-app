package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.dto.ApiResponse;
import com.medmeeasy.patientportal.dto.DoctorResponse;
import com.medmeeasy.patientportal.model.entity.Doctor;
import com.medmeeasy.patientportal.service.DoctorService;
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

import java.math.BigDecimal;
import java.time.DayOfWeek;
import java.util.List;
import java.util.UUID;

/**
 * REST Controller for Doctor management
 */
@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
@Tag(name = "Doctor Management", description = "APIs for managing doctor profiles, availability, and search")
public class DoctorController {

    private final DoctorService doctorService;

    /**
     * Register a new doctor
     */
    @PostMapping("/register")
    @Operation(summary = "Register new doctor", description = "Create a new doctor profile with credentials and qualifications")
    public ResponseEntity<ApiResponse<Doctor>> registerDoctor(@RequestBody Doctor doctor) {
        log.info("REST request to register doctor: {}", doctor.getEmail());
        Doctor registeredDoctor = doctorService.registerDoctor(doctor);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Doctor registered successfully", registeredDoctor));
    }


     @GetMapping("/app")
public ResponseEntity<ApiResponse<List<DoctorResponse>>> getDoctorsForApp() {

    log.info("📱 Fetching doctors for mobile app");
    List<DoctorResponse> doctors = doctorService.getAllDoctorsForApp();

    return ResponseEntity.ok(ApiResponse.success(doctors));
}

    /**
     * Get doctor by ID
     */
    @GetMapping("/id/{doctorId}")
    @Operation(summary = "Get doctor by ID", description = "Retrieve doctor details by doctor ID")
    public ResponseEntity<ApiResponse<Doctor>> getDoctorById(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId) {
        log.info("REST request to get doctor by ID: {}", doctorId);
        Doctor doctor = doctorService.getDoctorById(doctorId);
        return ResponseEntity.ok(ApiResponse.success(doctor));
    }


   
    /**
     * Get doctor by email
     */
    @GetMapping("/email/{email}")
    @Operation(summary = "Get doctor by email", description = "Retrieve doctor details by email address")
    public ResponseEntity<ApiResponse<Doctor>> getDoctorByEmail(
            @Parameter(description = "Doctor email") @PathVariable String email) {
        log.info("REST request to get doctor by email: {}", email);
        Doctor doctor = doctorService.getDoctorByEmail(email);
        return ResponseEntity.ok(ApiResponse.success(doctor));
    }

    /**
     * Update doctor profile
     */
    @PutMapping("/{doctorId}")
    @Operation(summary = "Update doctor profile", description = "Update doctor information and qualifications")
    public ResponseEntity<ApiResponse<Doctor>> updateDoctor(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId,
            @RequestBody Doctor doctorDetails) {
        log.info("REST request to update doctor: {}", doctorId);
        Doctor updatedDoctor = doctorService.updateDoctor(doctorId, doctorDetails);
        return ResponseEntity.ok(ApiResponse.success("Doctor updated successfully", updatedDoctor));
    }

    /**
     * Get all active doctors with pagination
     */
    @GetMapping
    @Operation(summary = "Get all active doctors", description = "Retrieve all active doctors with pagination")
    public ResponseEntity<ApiResponse<Page<Doctor>>> getAllActiveDoctors(
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "20") int size) {
        log.info("REST request to get all active doctors - page: {}, size: {}", page, size);
        Pageable pageable = PageRequest.of(page, size);
        Page<Doctor> doctors = doctorService.getAllActiveDoctors(pageable);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Search doctors by specialization
     */
    @GetMapping("/search/specialization/{specialization}")
    @Operation(summary = "Search by specialization", description = "Find doctors by medical specialization")
    public ResponseEntity<ApiResponse<List<Doctor>>> searchBySpecialization(
            @Parameter(description = "Specialization") @PathVariable String specialization) {
        log.info("REST request to search doctors by specialization: {}", specialization);
        List<Doctor> doctors = doctorService.searchBySpecialization(specialization);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Search doctors by name
     */
    @GetMapping("/search/name")
    @Operation(summary = "Search doctors by name", description = "Search doctors by first name or last name")
    public ResponseEntity<ApiResponse<List<Doctor>>> searchDoctorsByName(
            @Parameter(description = "First name") @RequestParam(required = false) String firstName,
            @Parameter(description = "Last name") @RequestParam(required = false) String lastName) {
        log.info("REST request to search doctors by name - firstName: {}, lastName: {}", firstName, lastName);
        List<Doctor> doctors = doctorService.searchDoctorsByName(
                firstName != null ? firstName : "",
                lastName != null ? lastName : "");
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Get doctors accepting new patients
     */
    @GetMapping("/accepting-patients")
    @Operation(summary = "Get available doctors", description = "Get doctors currently accepting new patients")
    public ResponseEntity<ApiResponse<List<Doctor>>> getDoctorsAcceptingNewPatients() {
        log.info("REST request to get doctors accepting new patients");
        List<Doctor> doctors = doctorService.getDoctorsAcceptingNewPatients();
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Get doctors by minimum rating
     */
    @GetMapping("/search/rating/{minRating}")
    @Operation(summary = "Get doctors by rating", description = "Find doctors with rating equal to or above specified value")
    public ResponseEntity<ApiResponse<List<Doctor>>> getDoctorsByMinimumRating(
            @Parameter(description = "Minimum rating (1-5)") @PathVariable BigDecimal minRating) {
        log.info("REST request to get doctors by minimum rating: {}", minRating);
        List<Doctor> doctors = doctorService.getDoctorsByMinimumRating(minRating);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Get doctors by experience range
     */
    @GetMapping("/search/experience")
    @Operation(summary = "Get doctors by experience", description = "Find doctors within a specific experience range")
    public ResponseEntity<ApiResponse<List<Doctor>>> getDoctorsByExperienceRange(
            @Parameter(description = "Minimum years") @RequestParam Integer minYears,
            @Parameter(description = "Maximum years") @RequestParam Integer maxYears) {
        log.info("REST request to get doctors by experience range: {} - {}", minYears, maxYears);
        List<Doctor> doctors = doctorService.getDoctorsByExperienceRange(minYears, maxYears);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Get doctors available on a specific day
     */
    @GetMapping("/available/{day}")
    @Operation(summary = "Get doctors by day", description = "Find doctors available on a specific day of week")
    public ResponseEntity<ApiResponse<List<Doctor>>> getDoctorsAvailableOnDay(
            @Parameter(description = "Day of week") @PathVariable DayOfWeek day) {
        log.info("REST request to get doctors available on: {}", day);
        List<Doctor> doctors = doctorService.getDoctorsAvailableOnDay(day);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Advanced search for doctors
     */
    @GetMapping("/search/advanced")
    @Operation(summary = "Advanced doctor search", description = "Search doctors with multiple criteria")
    public ResponseEntity<ApiResponse<List<Doctor>>> advancedSearch(
            @Parameter(description = "Specialization") @RequestParam(required = false) String specialization,
            @Parameter(description = "City") @RequestParam(required = false) String city,
            @Parameter(description = "Maximum fee") @RequestParam(required = false) BigDecimal maxFee,
            @Parameter(description = "Minimum rating") @RequestParam(required = false) BigDecimal minRating) {
        log.info("REST request for advanced doctor search");
        List<Doctor> doctors = doctorService.advancedSearch(specialization, city, maxFee, minRating);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Update doctor rating
     */
    @PutMapping("/{doctorId}/rating")
    @Operation(summary = "Update doctor rating", description = "Add a new rating for a doctor")
    public ResponseEntity<ApiResponse<Void>> updateDoctorRating(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId,
            @Parameter(description = "Rating (1-5)") @RequestParam BigDecimal rating) {
        log.info("REST request to update rating for doctor: {}", doctorId);
        doctorService.updateDoctorRating(doctorId, rating);
        return ResponseEntity.ok(ApiResponse.success("Rating updated successfully", null));
    }

    /**
     * Deactivate doctor
     */
    @PutMapping("/{doctorId}/deactivate")
    @Operation(summary = "Deactivate doctor", description = "Deactivate a doctor profile")
    public ResponseEntity<ApiResponse<Void>> deactivateDoctor(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId) {
        log.info("REST request to deactivate doctor: {}", doctorId);
        doctorService.deactivateDoctor(doctorId);
        return ResponseEntity.ok(ApiResponse.success("Doctor deactivated successfully", null));
    }

    /**
     * Reactivate doctor
     */
    @PutMapping("/{doctorId}/reactivate")
    @Operation(summary = "Reactivate doctor", description = "Reactivate a doctor profile")
    public ResponseEntity<ApiResponse<Void>> reactivateDoctor(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId) {
        log.info("REST request to reactivate doctor: {}", doctorId);
        doctorService.reactivateDoctor(doctorId);
        return ResponseEntity.ok(ApiResponse.success("Doctor reactivated successfully", null));
    }

    /**
     * Toggle accepting new patients status
     */
    @PutMapping("/{doctorId}/toggle-accepting-patients")
    @Operation(summary = "Toggle patient acceptance", description = "Toggle doctor's status for accepting new patients")
    public ResponseEntity<ApiResponse<Void>> toggleAcceptingNewPatients(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId) {
        log.info("REST request to toggle accepting patients for doctor: {}", doctorId);
        doctorService.toggleAcceptingNewPatients(doctorId);
        return ResponseEntity.ok(ApiResponse.success("Status updated successfully", null));
    }

    /**
     * Get active doctor count
     */
    @GetMapping("/count/active")
    @Operation(summary = "Get active doctor count", description = "Get total number of active doctors")
    public ResponseEntity<ApiResponse<Long>> getActiveDoctorCount() {
        log.info("REST request to get active doctor count");
        long count = doctorService.getActiveDoctorCount();
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    /**
     * Get doctor count by specialization
     */
    @GetMapping("/count/specialization/{specialization}")
    @Operation(summary = "Get count by specialization", description = "Get number of doctors in a specific specialization")
    public ResponseEntity<ApiResponse<Long>> getDoctorCountBySpecialization(
            @Parameter(description = "Specialization") @PathVariable String specialization) {
        log.info("REST request to get doctor count for specialization: {}", specialization);
        long count = doctorService.getDoctorCountBySpecialization(specialization);
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    /**
     * Get doctors by facility
     */
    @GetMapping("/facility/{facilityId}")
    @Operation(summary = "Get doctors by facility", description = "Get all active doctors associated with a specific facility")
    public ResponseEntity<ApiResponse<List<Doctor>>> getDoctorsByFacility(
            @Parameter(description = "Facility ID") @PathVariable UUID facilityId) {
        log.info("REST request to get doctors for facility: {}", facilityId);
        List<Doctor> doctors = doctorService.getDoctorsByFacility(facilityId);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }

    /**
     * Get doctors by specialization and facility
     */
    @GetMapping("/facility/{facilityId}/specialization/{specialization}")
    @Operation(summary = "Get doctors by facility and specialization", 
               description = "Get all active doctors with specific specialization at a facility")
    public ResponseEntity<ApiResponse<List<Doctor>>> getDoctorsByFacilityAndSpecialization(
            @Parameter(description = "Facility ID") @PathVariable UUID facilityId,
            @Parameter(description = "Specialization") @PathVariable String specialization) {
        log.info("REST request to get doctors for facility: {} with specialization: {}", facilityId, specialization);
        List<Doctor> doctors = doctorService.getDoctorsByFacilityAndSpecialization(facilityId, specialization);
        return ResponseEntity.ok(ApiResponse.success(doctors));
    }
}
