package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.exception.BusinessException;
import com.medmeeasy.patientportal.exception.ResourceNotFoundException;
import com.medmeeasy.patientportal.model.entity.Appointment;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.model.enums.AppointmentStatus;
import com.medmeeasy.patientportal.model.enums.AppointmentType;
import com.medmeeasy.patientportal.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medmeeasy.clinic.doctor.repository.ClinicDoctorRepository;
import com.medmeeasy.patientportal.model.entity.Doctor;
import com.medmeeasy.patientportal.model.entity.Facility;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Service class for managing Appointment entities
 * Provides business logic for appointment booking, updates, and queries
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientService patientService;
    private final ClinicDoctorRepository clinicDoctorRepository;

    /**
     * Book a new appointment
     */
    public Appointment bookAppointment(UUID patientId, UUID doctorId, UUID facilityId,
                                      LocalDate appointmentDate, LocalTime appointmentTime,
                                      AppointmentType appointmentType, String reasonForVisit) {
        log.info("Booking appointment for patient {} with doctor {}", patientId, doctorId);
        
        // Validate patient and doctor exist and are active
        Patient patient = patientService.getPatientById(patientId);
        if (!patient.getIsActive()) {
            throw new BusinessException("Patient account is inactive", "PATIENT_INACTIVE");
        }
        
    
        clinicDoctorRepository.findById(doctorId)
        .orElseThrow(() ->
                new ResourceNotFoundException(
                        "Doctor",
                        "doctorId",
                        doctorId
                )
        );
        
        // Check for appointment conflicts - simplified check
        List<Appointment> existingAppointments = appointmentRepository
                .findByDoctorDoctorIdAndAppointmentDateAndAppointmentTime(doctorId, appointmentDate, appointmentTime);
        
        if (!existingAppointments.isEmpty()) {
            throw new BusinessException("Selected time slot is not available", "SLOT_CONFLICT");
        }
        
        // Generate token number for the day
        List<Appointment> todayAppointments = appointmentRepository
                .findByDoctorDoctorIdAndAppointmentDate(doctorId, appointmentDate);
        int tokenNumber = todayAppointments.size() + 1;
        
        // Create appointment using entity relationships
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        // ✅ REMOVE doctor entity mapping for clinic doctor
Doctor doctor = new Doctor();
doctor.setDoctorId(doctorId);

appointment.setDoctor(doctor);

// ✅ REQUIRED FIX
Facility facility = new Facility();

// TEMP FIX
facility.setFacilityId(
        UUID.fromString("9ee175fc-9741-40cb-ad29-35f1929e4cbf")
);

appointment.setFacility(facility);
        appointment.setAppointmentDate(appointmentDate);
        appointment.setAppointmentTime(appointmentTime);
        appointment.setAppointmentType(appointmentType);
        appointment.setStatus(AppointmentStatus.SCHEDULED);
        appointment.setReasonForVisit(reasonForVisit);
        appointment.setTokenNumber(tokenNumber);
        appointment.setQueuePosition(tokenNumber);
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        log.info("Successfully booked appointment with ID: {}", savedAppointment.getAppointmentId());
        
        return savedAppointment;
    }

    /**
     * Get appointment by ID
     */
    @Transactional(readOnly = true)
    public Appointment getAppointmentById(UUID appointmentId) {
        return appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment", "appointmentId", appointmentId));
    }

    /**
     * Get appointments for a patient
     */
    @Transactional(readOnly = true)
    public Page<Appointment> getPatientAppointments(UUID patientId, Pageable pageable) {
        return appointmentRepository.findByPatientPatientId(patientId, pageable);
    }

    /**
     * Get appointments for a doctor
     */
    @Transactional(readOnly = true)
    public Page<Appointment> getDoctorAppointments(UUID doctorId, Pageable pageable) {
        return appointmentRepository.findByDoctorDoctorId(doctorId, pageable);
    }

    /**
     * Get appointments by status
     */
    @Transactional(readOnly = true)
    public List<Appointment> getAppointmentsByStatus(AppointmentStatus status) {
        return appointmentRepository.findByStatus(status);
    }

    /**
     * Get today's appointments for a doctor
     */
    @Transactional(readOnly = true)
    public List<Appointment> getTodaysAppointmentsForDoctor(UUID doctorId) {
        LocalDate today = LocalDate.now();
        return appointmentRepository.findByDoctorDoctorIdAndAppointmentDate(doctorId, today);
    }

    /**
     * Get upcoming appointments for a patient
     */
    @Transactional(readOnly = true)
    public List<Appointment> getUpcomingAppointmentsForPatient(UUID patientId) {
        LocalDate today = LocalDate.now();
        return appointmentRepository.findByPatientPatientIdAndAppointmentDateGreaterThanEqual(patientId, today);
    }

    /**
     * Get appointments in date range
     */
    @Transactional(readOnly = true)
    public List<Appointment> getAppointmentsByDateRange(LocalDate startDate, LocalDate endDate) {
        return appointmentRepository.findByAppointmentDateBetween(startDate, endDate);
    }

    /**
     * Reschedule appointment
     */
    public Appointment rescheduleAppointment(UUID appointmentId, LocalDate newDate, LocalTime newTime) {
        log.info("Rescheduling appointment ID: {}", appointmentId);
        
        Appointment appointment = getAppointmentById(appointmentId);
        
        // Check if appointment can be rescheduled
        if (appointment.getStatus() == AppointmentStatus.COMPLETED ||
            appointment.getStatus() == AppointmentStatus.CANCELLED) {
            throw new BusinessException("Cannot reschedule " + appointment.getStatus() + " appointment",
                    "INVALID_STATUS");
        }
        
        // Check for conflicts at new time - simplified
        List<Appointment> conflictingAppointments = appointmentRepository
                .findByDoctorDoctorIdAndAppointmentDateAndAppointmentTime(
                        appointment.getDoctor().getDoctorId(), newDate, newTime);
        
        // Filter out current appointment
        conflictingAppointments.removeIf(a -> a.getAppointmentId().equals(appointmentId));
        
        if (!conflictingAppointments.isEmpty()) {
            throw new BusinessException("Selected time slot is not available", "SLOT_CONFLICT");
        }
        
        // Update appointment
        appointment.setAppointmentDate(newDate);
        appointment.setAppointmentTime(newTime);
        appointment.setStatus(AppointmentStatus.RESCHEDULED);
        
        // Recalculate token and queue position
        List<Appointment> todayAppointments = appointmentRepository
                .findByDoctorDoctorIdAndAppointmentDate(appointment.getDoctor().getDoctorId(), newDate);
        appointment.setTokenNumber(todayAppointments.size() + 1);
        appointment.setQueuePosition(todayAppointments.size() + 1);
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        log.info("Successfully rescheduled appointment ID: {}", appointmentId);
        
        return updatedAppointment;
    }

    /**
     * Cancel appointment
     */
    public void cancelAppointment(UUID appointmentId, String cancellationReason) {
        log.info("Cancelling appointment ID: {}", appointmentId);
        
        Appointment appointment = getAppointmentById(appointmentId);
        
        if (appointment.getStatus() == AppointmentStatus.COMPLETED) {
            throw new BusinessException("Cannot cancel completed appointment", "ALREADY_COMPLETED");
        }
        
        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            throw new BusinessException("Appointment is already cancelled", "ALREADY_CANCELLED");
        }
        
        appointment.setStatus(AppointmentStatus.CANCELLED);
        appointment.setCancellationReason(cancellationReason);
        
        appointmentRepository.save(appointment);
        log.info("Successfully cancelled appointment ID: {}", appointmentId);
    }

    /**
     * Confirm appointment
     */
    public void confirmAppointment(UUID appointmentId) {
        log.info("Confirming appointment ID: {}", appointmentId);
        
        Appointment appointment = getAppointmentById(appointmentId);
        appointment.setStatus(AppointmentStatus.CONFIRMED);
        
        appointmentRepository.save(appointment);
        log.info("Successfully confirmed appointment ID: {}", appointmentId);
    }

    /**
     * Check in patient
     */
    public void checkInPatient(UUID appointmentId) {
        log.info("Checking in patient for appointment ID: {}", appointmentId);
        
        Appointment appointment = getAppointmentById(appointmentId);
        
        if (appointment.getStatus() != AppointmentStatus.CONFIRMED &&
            appointment.getStatus() != AppointmentStatus.SCHEDULED) {
            throw new BusinessException("Cannot check in for appointment with status: " +
                    appointment.getStatus(), "INVALID_STATUS");
        }
        
        appointment.setCheckInTime(LocalDateTime.now());
        appointmentRepository.save(appointment);
        
        log.info("Successfully checked in patient for appointment ID: {}", appointmentId);
    }

    /**
     * Complete appointment
     */
    public void completeAppointment(UUID appointmentId, String diagnosis, String prescription) {
        log.info("Completing appointment ID: {}", appointmentId);
        
        Appointment appointment = getAppointmentById(appointmentId);
        appointment.setStatus(AppointmentStatus.COMPLETED);
        appointment.setDiagnosis(diagnosis);
        appointment.setPrescription(prescription);
        appointment.setActualEndTime(LocalDateTime.now());
        
        appointmentRepository.save(appointment);
        log.info("Successfully completed appointment ID: {}", appointmentId);
    }

    /**
     * Add review to appointment
     */
    public void addReview(UUID appointmentId, Integer rating, String review) {
        log.info("Adding review for appointment ID: {}", appointmentId);
        
        if (rating < 1 || rating > 5) {
            throw new BusinessException("Rating must be between 1 and 5", "INVALID_RATING");
        }
        
        Appointment appointment = getAppointmentById(appointmentId);
        
        if (appointment.getStatus() != AppointmentStatus.COMPLETED) {
            throw new BusinessException("Can only review completed appointments", "NOT_COMPLETED");
        }
        
        appointment.setRating(rating);
        appointment.setReview(review);
        
        appointmentRepository.save(appointment);
        log.info("Successfully added review for appointment ID: {}", appointmentId);
    }

    /**
     * Get appointment statistics
     */
    @Transactional(readOnly = true)
    public Map<String, Object> getAppointmentStatistics(LocalDate startDate, LocalDate endDate) {
        List<Appointment> appointments = appointmentRepository.findByAppointmentDateBetween(startDate, endDate);
        
        long total = appointments.size();
        long completed = appointments.stream().filter(a -> a.getStatus() == AppointmentStatus.COMPLETED).count();
        long cancelled = appointments.stream().filter(a -> a.getStatus() == AppointmentStatus.CANCELLED).count();
        long scheduled = appointments.stream().filter(a -> a.getStatus() == AppointmentStatus.SCHEDULED).count();
        
        // Process and return statistics
        return Map.of(
            "totalAppointments", total,
            "completedAppointments", completed,
            "cancelledAppointments", cancelled,
            "scheduledAppointments", scheduled
        );
    }

    /**
     * Calculate queue position for appointment
     */
    private Integer calculateQueuePosition(UUID doctorId, LocalDate date) {
        List<Appointment> todaysAppointments = appointmentRepository
                .findByDoctorDoctorIdAndAppointmentDate(doctorId, date);
        
        long activeAppointments = todaysAppointments.stream()
                .filter(apt -> apt.getStatus() != AppointmentStatus.CANCELLED &&
                             apt.getStatus() != AppointmentStatus.COMPLETED)
                .count();
        
        return (int) activeAppointments + 1;
    }

    /**
     * Get count of appointments by status for a doctor
     */
    @Transactional(readOnly = true)
    public long getAppointmentCountByStatus(UUID doctorId, AppointmentStatus status) {
        return appointmentRepository.countByDoctorDoctorIdAndStatus(doctorId, status);
    }

    /**
     * Get pending reminders
     */
    @Transactional(readOnly = true)
    public List<Appointment> getPendingReminders() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        return appointmentRepository.findByAppointmentDateAndStatus(tomorrow, AppointmentStatus.SCHEDULED);
    }
}
