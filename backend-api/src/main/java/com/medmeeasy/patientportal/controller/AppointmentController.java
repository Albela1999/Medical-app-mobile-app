package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.dto.ApiResponse;
import com.medmeeasy.patientportal.model.entity.Appointment;
import com.medmeeasy.patientportal.model.enums.AppointmentStatus;
import com.medmeeasy.patientportal.model.enums.AppointmentType;
import com.medmeeasy.patientportal.service.AppointmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * REST Controller for Appointment management
 */
@RestController
@RequestMapping("/appointments")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
@Tag(name = "Appointment Management", description = "APIs for booking, managing, and tracking appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    /**
     * Book a new appointment
     */
    @PostMapping("/book")
    @Operation(summary = "Book appointment", description = "Book a new appointment with a doctor")
    public ResponseEntity<ApiResponse<Appointment>> bookAppointment(
            @Parameter(description = "Patient ID") @RequestParam UUID patientId,
            @Parameter(description = "Doctor ID") @RequestParam UUID doctorId,
            @Parameter(description = "Facility ID") @RequestParam(required = false) UUID facilityId,
            @Parameter(description = "Appointment date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate appointmentDate,
            @Parameter(description = "Appointment time") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime appointmentTime,
            @Parameter(description = "Appointment type") @RequestParam AppointmentType appointmentType,
            @Parameter(description = "Reason for visit") @RequestParam String reasonForVisit) {
        log.info("REST request to book appointment for patient: {} with doctor: {}", patientId, doctorId);
        Appointment appointment = appointmentService.bookAppointment(
                patientId, doctorId, facilityId, appointmentDate, appointmentTime, 
                appointmentType, reasonForVisit);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Appointment booked successfully", appointment));
    }

    /**
     * Get appointment by ID
     */
    @GetMapping("/{appointmentId}")
    @Operation(summary = "Get appointment by ID", description = "Retrieve appointment details by ID")
    public ResponseEntity<ApiResponse<Appointment>> getAppointmentById(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId) {
        log.info("REST request to get appointment by ID: {}", appointmentId);
        Appointment appointment = appointmentService.getAppointmentById(appointmentId);
        return ResponseEntity.ok(ApiResponse.success(appointment));
    }

    /**
     * Get appointments for a patient
     */
    @GetMapping("/patient/{patientId}")
    @Operation(summary = "Get patient appointments", description = "Retrieve all appointments for a specific patient")
    public ResponseEntity<ApiResponse<Page<Appointment>>> getPatientAppointments(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId,
            @Parameter(description = "Page number") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "20") int size) {
        log.info("REST request to get appointments for patient: {}", patientId);
        Pageable pageable = PageRequest.of(page, size);
        Page<Appointment> appointments = appointmentService.getPatientAppointments(patientId, pageable);
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }

    /**
     * Get appointments for a doctor
     */
    @GetMapping("/doctor/{doctorId}")
    @Operation(summary = "Get doctor appointments", description = "Retrieve all appointments for a specific doctor")
    public ResponseEntity<ApiResponse<Page<Appointment>>> getDoctorAppointments(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId,
            @Parameter(description = "Page number") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "20") int size) {
        log.info("REST request to get appointments for doctor: {}", doctorId);
        Pageable pageable = PageRequest.of(page, size);
        Page<Appointment> appointments = appointmentService.getDoctorAppointments(doctorId, pageable);
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }

    /**
     * Get appointments by status
     */
    @GetMapping("/status/{status}")
    @Operation(summary = "Get appointments by status", description = "Retrieve appointments with a specific status")
    public ResponseEntity<ApiResponse<List<Appointment>>> getAppointmentsByStatus(
            @Parameter(description = "Appointment status") @PathVariable AppointmentStatus status) {
        log.info("REST request to get appointments by status: {}", status);
        List<Appointment> appointments = appointmentService.getAppointmentsByStatus(status);
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }

    /**
     * Get today's appointments for a doctor
     */
    @GetMapping("/doctor/{doctorId}/today")
    @Operation(summary = "Get today's appointments", description = "Retrieve today's appointments for a doctor")
    public ResponseEntity<ApiResponse<List<Appointment>>> getTodaysAppointmentsForDoctor(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId) {
        log.info("REST request to get today's appointments for doctor: {}", doctorId);
        List<Appointment> appointments = appointmentService.getTodaysAppointmentsForDoctor(doctorId);
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }

    /**
     * Get upcoming appointments for a patient
     */
    @GetMapping("/patient/{patientId}/upcoming")
    @Operation(summary = "Get upcoming appointments", description = "Retrieve upcoming appointments for a patient")
    public ResponseEntity<ApiResponse<List<Appointment>>> getUpcomingAppointmentsForPatient(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to get upcoming appointments for patient: {}", patientId);
        List<Appointment> appointments = appointmentService.getUpcomingAppointmentsForPatient(patientId);
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }

    /**
     * Get appointments in date range
     */
    @GetMapping("/date-range")
    @Operation(summary = "Get appointments by date range", description = "Retrieve appointments within a date range")
    public ResponseEntity<ApiResponse<List<Appointment>>> getAppointmentsByDateRange(
            @Parameter(description = "Start date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @Parameter(description = "End date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        log.info("REST request to get appointments between {} and {}", startDate, endDate);
        List<Appointment> appointments = appointmentService.getAppointmentsByDateRange(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }

    /**
     * Reschedule appointment
     */
    @PutMapping("/{appointmentId}/reschedule")
    @Operation(summary = "Reschedule appointment", description = "Change the date and time of an appointment")
    public ResponseEntity<ApiResponse<Appointment>> rescheduleAppointment(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId,
            @Parameter(description = "New date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate newDate,
            @Parameter(description = "New time") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime newTime) {
        log.info("REST request to reschedule appointment: {}", appointmentId);
        Appointment appointment = appointmentService.rescheduleAppointment(appointmentId, newDate, newTime);
        return ResponseEntity.ok(ApiResponse.success("Appointment rescheduled successfully", appointment));
    }

    /**
     * Cancel appointment
     */
    @PutMapping("/{appointmentId}/cancel")
    @Operation(summary = "Cancel appointment", description = "Cancel an existing appointment")
    public ResponseEntity<ApiResponse<Void>> cancelAppointment(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId,
            @Parameter(description = "Cancellation reason") @RequestParam String cancellationReason) {
        log.info("REST request to cancel appointment: {}", appointmentId);
        appointmentService.cancelAppointment(appointmentId, cancellationReason);
        return ResponseEntity.ok(ApiResponse.success("Appointment cancelled successfully", null));
    }

    /**
     * Confirm appointment
     */
    @PutMapping("/{appointmentId}/confirm")
    @Operation(summary = "Confirm appointment", description = "Confirm an appointment booking")
    public ResponseEntity<ApiResponse<Void>> confirmAppointment(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId) {
        log.info("REST request to confirm appointment: {}", appointmentId);
        appointmentService.confirmAppointment(appointmentId);
        return ResponseEntity.ok(ApiResponse.success("Appointment confirmed successfully", null));
    }

    /**
     * Check in patient
     */
    @PutMapping("/{appointmentId}/check-in")
    @Operation(summary = "Check in patient", description = "Mark patient as checked in for appointment")
    public ResponseEntity<ApiResponse<Void>> checkInPatient(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId) {
        log.info("REST request to check in patient for appointment: {}", appointmentId);
        appointmentService.checkInPatient(appointmentId);
        return ResponseEntity.ok(ApiResponse.success("Patient checked in successfully", null));
    }

    /**
     * Complete appointment
     */
    @PutMapping("/{appointmentId}/complete")
    @Operation(summary = "Complete appointment", description = "Mark appointment as completed with diagnosis")
    public ResponseEntity<ApiResponse<Void>> completeAppointment(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId,
            @Parameter(description = "Diagnosis") @RequestParam(required = false) String diagnosis,
            @Parameter(description = "Prescription") @RequestParam(required = false) String prescription) {
        log.info("REST request to complete appointment: {}", appointmentId);
        appointmentService.completeAppointment(appointmentId, diagnosis, prescription);
        return ResponseEntity.ok(ApiResponse.success("Appointment completed successfully", null));
    }

    /**
     * Add review to appointment
     */
    @PutMapping("/{appointmentId}/review")
    @Operation(summary = "Add review", description = "Add rating and review for completed appointment")
    public ResponseEntity<ApiResponse<Void>> addReview(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId,
            @Parameter(description = "Rating (1-5)") @RequestParam Integer rating,
            @Parameter(description = "Review text") @RequestParam(required = false) String review) {
        log.info("REST request to add review for appointment: {}", appointmentId);
        appointmentService.addReview(appointmentId, rating, review);
        return ResponseEntity.ok(ApiResponse.success("Review added successfully", null));
    }

    /**
     * Get appointment statistics
     */
    @GetMapping("/statistics")
    @Operation(summary = "Get appointment statistics", description = "Get appointment statistics for a date range")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getAppointmentStatistics(
            @Parameter(description = "Start date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @Parameter(description = "End date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        log.info("REST request to get appointment statistics");
        Map<String, Object> stats = appointmentService.getAppointmentStatistics(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    /**
     * Get appointment count by status for a doctor
     */
    @GetMapping("/doctor/{doctorId}/count/{status}")
    @Operation(summary = "Get count by status", description = "Get count of appointments with specific status for a doctor")
    public ResponseEntity<ApiResponse<Long>> getAppointmentCountByStatus(
            @Parameter(description = "Doctor ID") @PathVariable UUID doctorId,
            @Parameter(description = "Appointment status") @PathVariable AppointmentStatus status) {
        log.info("REST request to get appointment count for doctor: {} with status: {}", doctorId, status);
        long count = appointmentService.getAppointmentCountByStatus(doctorId, status);
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    /**
     * Get pending reminders
     */
    @GetMapping("/reminders/pending")
    @Operation(summary = "Get pending reminders", description = "Get appointments that need reminder notifications")
    public ResponseEntity<ApiResponse<List<Appointment>>> getPendingReminders() {
        log.info("REST request to get pending reminders");
        List<Appointment> appointments = appointmentService.getPendingReminders();
        return ResponseEntity.ok(ApiResponse.success(appointments));
    }
}
