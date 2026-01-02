package com.medmeeasy.fhir.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

/**
 * FHIR R4 Appointment Resource API
 * 
 * Allows external third-party systems to access appointment data via FHIR standard.
 * 
 * Base URL: /fhir/r4/Appointment
 */
@Slf4j
@RestController
@RequestMapping("/fhir/r4/Appointment")
@RequiredArgsConstructor
@Tag(name = "FHIR Appointment API", description = "FHIR R4 compliant Appointment resource endpoints")
public class FhirAppointmentController {
    
    /**
     * Search for appointments
     */
    @GetMapping(produces = "application/fhir+json")
    @Operation(summary = "Search appointments")
    public ResponseEntity<Map<String, Object>> searchAppointments(
            @RequestParam(required = false) String patient,
            @RequestParam(required = false) String practitioner,
            @RequestParam(required = false) String date,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "10") int _count) {
        
        log.info("FHIR Appointment search - patient: {}, date: {}, status: {}", patient, date, status);
        
        List<Map<String, Object>> appointments = new ArrayList<>();
        
        Map<String, Object> appointment = createFhirAppointment(
            "APT-001",
            "PT-001",
            "DR-001",
            "2025-10-26T10:00:00",
            "booked",
            "Cardiology Consultation"
        );
        appointments.add(appointment);
        
        Map<String, Object> bundle = new HashMap<>();
        bundle.put("resourceType", "Bundle");
        bundle.put("type", "searchset");
        bundle.put("total", appointments.size());
        
        List<Map<String, Object>> entries = new ArrayList<>();
        for (Map<String, Object> apt : appointments) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("fullUrl", "Appointment/" + apt.get("id"));
            entry.put("resource", apt);
            entries.add(entry);
        }
        bundle.put("entry", entries);
        
        return ResponseEntity.ok(bundle);
    }
    
    /**
     * Get appointment by ID
     */
    @GetMapping(value = "/{id}", produces = "application/fhir+json")
    @Operation(summary = "Get appointment by ID")
    public ResponseEntity<Map<String, Object>> getAppointment(@PathVariable String id) {
        log.info("FHIR Appointment read - id: {}", id);
        
        Map<String, Object> appointment = createFhirAppointment(
            id,
            "PT-001",
            "DR-001",
            "2025-10-26T10:00:00",
            "booked",
            "Cardiology Consultation"
        );
        
        return ResponseEntity.ok(appointment);
    }
    
    /**
     * Create appointment
     */
    @PostMapping(consumes = "application/fhir+json", produces = "application/fhir+json")
    @Operation(summary = "Create appointment")
    public ResponseEntity<Map<String, Object>> createAppointment(@RequestBody Map<String, Object> fhirAppointment) {
        log.info("FHIR Appointment create");
        
        String newId = "APT-" + UUID.randomUUID().toString().substring(0, 8);
        fhirAppointment.put("id", newId);
        
        return ResponseEntity.status(HttpStatus.CREATED).body(fhirAppointment);
    }
    
    /**
     * Update appointment
     */
    @PutMapping(value = "/{id}", consumes = "application/fhir+json", produces = "application/fhir+json")
    @Operation(summary = "Update appointment")
    public ResponseEntity<Map<String, Object>> updateAppointment(
            @PathVariable String id,
            @RequestBody Map<String, Object> fhirAppointment) {
        log.info("FHIR Appointment update - id: {}", id);
        
        fhirAppointment.put("id", id);
        return ResponseEntity.ok(fhirAppointment);
    }
    
    /**
     * Create FHIR Appointment resource
     */
    private Map<String, Object> createFhirAppointment(
            String id, String patientId, String practitionerId,
            String startTime, String status, String description) {
        
        Map<String, Object> appointment = new HashMap<>();
        appointment.put("resourceType", "Appointment");
        appointment.put("id", id);
        
        // Status
        appointment.put("status", status);
        
        // Description
        appointment.put("description", description);
        
        // Start time
        appointment.put("start", startTime);
        
        // Participants
        List<Map<String, Object>> participants = new ArrayList<>();
        
        // Patient participant
        Map<String, Object> patientParticipant = new HashMap<>();
        Map<String, Object> patientActor = new HashMap<>();
        patientActor.put("reference", "Patient/" + patientId);
        patientParticipant.put("actor", patientActor);
        patientParticipant.put("status", "accepted");
        participants.add(patientParticipant);
        
        // Practitioner participant
        Map<String, Object> practitionerParticipant = new HashMap<>();
        Map<String, Object> practitionerActor = new HashMap<>();
        practitionerActor.put("reference", "Practitioner/" + practitionerId);
        practitionerParticipant.put("actor", practitionerActor);
        practitionerParticipant.put("status", "accepted");
        participants.add(practitionerParticipant);
        
        appointment.put("participant", participants);
        
        // Meta
        Map<String, Object> meta = new HashMap<>();
        meta.put("versionId", "1");
        meta.put("lastUpdated", LocalDateTime.now().toString());
        appointment.put("meta", meta);
        
        return appointment;
    }
}
