package com.medmeeasy.fhir.service;

import com.medmeeasy.fhir.entity.AppointmentEntity;
import com.medmeeasy.fhir.entity.PatientEntity;
import com.medmeeasy.fhir.entity.PractitionerEntity;
import com.medmeeasy.fhir.repository.AppointmentRepository;
import com.medmeeasy.fhir.repository.PatientRepository;
import com.medmeeasy.fhir.repository.PractitionerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Service layer for Appointment FHIR resource
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class FhirAppointmentService {
    
    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final PractitionerRepository practitionerRepository;
    
    /**
     * Search appointments with FHIR parameters
     */
    public List<AppointmentEntity> searchAppointments(Map<String, String> searchParams) {
        String patientId = searchParams.get("patient");
        String practitionerId = searchParams.get("practitioner");
        String dateStr = searchParams.get("date");
        String statusStr = searchParams.get("status");
        
        log.info("Searching appointments with params: {}", searchParams);
        
        AppointmentEntity.AppointmentStatus status = statusStr != null ? 
            AppointmentEntity.AppointmentStatus.valueOf(statusStr.toUpperCase()) : null;
        
        LocalDateTime startDate = dateStr != null ? LocalDate.parse(dateStr).atStartOfDay() : null;
        
        return appointmentRepository.searchAppointments(patientId, practitionerId, status, startDate);
    }
    
    /**
     * Get appointment by FHIR ID
     */
    @Transactional(readOnly = true)
    public Optional<AppointmentEntity> getAppointmentByFhirId(String fhirId) {
        log.info("Fetching appointment with FHIR ID: {}", fhirId);
        return appointmentRepository.findByFhirId(fhirId);
    }
    
    /**
     * Create new appointment
     */
    public AppointmentEntity createAppointment(AppointmentEntity appointment) {
        log.info("Creating new appointment for patient: {}", appointment.getPatient().getFhirId());
        
        // Validate patient exists
        if (!patientRepository.existsByFhirId(appointment.getPatient().getFhirId())) {
            throw new IllegalArgumentException("Patient not found");
        }
        
        // Validate practitioner exists
        if (!practitionerRepository.existsByFhirId(appointment.getPractitioner().getFhirId())) {
            throw new IllegalArgumentException("Practitioner not found");
        }
        
        return appointmentRepository.save(appointment);
    }
    
    /**
     * Update existing appointment
     */
    public AppointmentEntity updateAppointment(String fhirId, AppointmentEntity updatedAppointment) {
        log.info("Updating appointment with FHIR ID: {}", fhirId);
        
        AppointmentEntity existing = appointmentRepository.findByFhirId(fhirId)
            .orElseThrow(() -> new IllegalArgumentException("Appointment not found: " + fhirId));
        
        existing.setStatus(updatedAppointment.getStatus());
        existing.setAppointmentDateTime(updatedAppointment.getAppointmentDateTime());
        existing.setDescription(updatedAppointment.getDescription());
        existing.setReasonForVisit(updatedAppointment.getReasonForVisit());
        
        return appointmentRepository.save(existing);
    }
    
    /**
     * Get appointments by patient
     */
    @Transactional(readOnly = true)
    public List<AppointmentEntity> getAppointmentsByPatient(String patientFhirId) {
        PatientEntity patient = patientRepository.findByFhirId(patientFhirId)
            .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return appointmentRepository.findByPatient(patient);
    }
    
    /**
     * Get appointments by practitioner
     */
    @Transactional(readOnly = true)
    public List<AppointmentEntity> getAppointmentsByPractitioner(String practitionerFhirId) {
        PractitionerEntity practitioner = practitionerRepository.findByFhirId(practitionerFhirId)
            .orElseThrow(() -> new IllegalArgumentException("Practitioner not found"));
        return appointmentRepository.findByPractitioner(practitioner);
    }
}
