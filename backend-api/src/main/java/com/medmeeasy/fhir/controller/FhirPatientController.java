package com.medmeeasy.fhir.controller;

import com.medmeeasy.fhir.entity.PatientEntity;
import com.medmeeasy.fhir.mapper.FhirPatientMapper;
import com.medmeeasy.fhir.service.FhirPatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * FHIR R4 Patient Resource API
 * 
 * Allows external third-party systems to access patient data via FHIR standard.
 * Compliant with HL7 FHIR R4 specification.
 * 
 * Base URL: /fhir/r4/Patient
 */
@Slf4j
@RestController
@RequestMapping("/fhir/r4/Patient")
@RequiredArgsConstructor
@Tag(name = "FHIR Patient API", description = "FHIR R4 compliant Patient resource endpoints")
public class FhirPatientController {
    
    private final FhirPatientService patientService;
    private final FhirPatientMapper patientMapper;
    
    /**
     * Search for patients
     * GET /fhir/r4/Patient?name=John&birthdate=1990-01-01
     */
    @GetMapping(produces = "application/fhir+json")
    @Operation(summary = "Search patients", description = "Search patients using FHIR search parameters")
    public ResponseEntity<Map<String, Object>> searchPatients(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String family,
            @RequestParam(required = false) String given,
            @RequestParam(required = false) String birthdate,
            @RequestParam(required = false) String gender,
            @RequestParam(required = false) String identifier,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) String email,
            @RequestParam(defaultValue = "10") int _count,
            @RequestParam(defaultValue = "0") int _offset) {
        
        log.info("FHIR Patient search - name: {}, birthdate: {}, gender: {}", name, birthdate, gender);
        
        // Build search parameters
        Map<String, String> searchParams = new HashMap<>();
        if (name != null) searchParams.put("name", name);
        if (family != null) searchParams.put("family", family);
        if (given != null) searchParams.put("given", given);
        if (birthdate != null) searchParams.put("birthdate", birthdate);
        if (gender != null) searchParams.put("gender", gender);
        if (identifier != null) searchParams.put("identifier", identifier);
        if (phone != null) searchParams.put("phone", phone);
        if (email != null) searchParams.put("email", email);
        
        // Search database
        List<PatientEntity> patients = patientService.searchPatients(searchParams);
        
        // Create FHIR Bundle
        Map<String, Object> bundle = patientMapper.createBundle(patients, patients.size());
        
        return ResponseEntity.ok(bundle);
    }
    
    /**
     * Get patient by ID
     * GET /fhir/r4/Patient/{id}
     */
    @GetMapping(value = "/{id}", produces = "application/fhir+json")
    @Operation(summary = "Get patient by ID", description = "Retrieve a specific patient by identifier")
    public ResponseEntity<Map<String, Object>> getPatient(@PathVariable String id) {
        log.info("FHIR Patient read - id: {}", id);
        
        // Query database for patient
        Optional<PatientEntity> patientEntity = patientService.getPatientByFhirId(id);
        
        if (patientEntity.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createOperationOutcome("error", "Patient not found: " + id));
        }
        
        Map<String, Object> patient = patientMapper.toFhirResource(patientEntity.get());
        
        return ResponseEntity.ok(patient);
    }
    
    /**
     * Create new patient
     * POST /fhir/r4/Patient
     */
    @PostMapping(consumes = "application/fhir+json", produces = "application/fhir+json")
    @Operation(summary = "Create patient", description = "Create a new patient resource")
    public ResponseEntity<Map<String, Object>> createPatient(@RequestBody Map<String, Object> fhirPatient) {
        log.info("FHIR Patient create");
        
        try {
            // Convert FHIR resource to entity
            PatientEntity entity = patientMapper.fromFhirResource(fhirPatient);
            
            // Save to database
            PatientEntity savedEntity = patientService.createPatient(entity);
            
            // Convert back to FHIR resource
            Map<String, Object> response = patientMapper.toFhirResource(savedEntity);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(createOperationOutcome("error", e.getMessage()));
        }
    }
    
    /**
     * Update patient
     * PUT /fhir/r4/Patient/{id}
     */
    @PutMapping(value = "/{id}", consumes = "application/fhir+json", produces = "application/fhir+json")
    @Operation(summary = "Update patient", description = "Update an existing patient resource")
    public ResponseEntity<Map<String, Object>> updatePatient(
            @PathVariable String id,
            @RequestBody Map<String, Object> fhirPatient) {
        log.info("FHIR Patient update - id: {}", id);
        
        try {
            // Convert FHIR resource to entity
            PatientEntity entity = patientMapper.fromFhirResource(fhirPatient);
            
            // Update in database
            PatientEntity updatedEntity = patientService.updatePatient(id, entity);
            
            // Convert back to FHIR resource
            Map<String, Object> response = patientMapper.toFhirResource(updatedEntity);
            
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createOperationOutcome("error", e.getMessage()));
        }
    }
    
    /**
     * Delete patient
     * DELETE /fhir/r4/Patient/{id}
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete patient", description = "Delete a patient resource")
    public ResponseEntity<Void> deletePatient(@PathVariable String id) {
        log.info("FHIR Patient delete - id: {}", id);
        
        try {
            patientService.deletePatient(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    /**
     * Get patient history
     * GET /fhir/r4/Patient/{id}/_history
     */
    @GetMapping(value = "/{id}/_history", produces = "application/fhir+json")
    @Operation(summary = "Get patient history", description = "Retrieve patient resource version history")
    public ResponseEntity<Map<String, Object>> getPatientHistory(@PathVariable String id) {
        log.info("FHIR Patient history - id: {}", id);
        
        Map<String, Object> bundle = new HashMap<>();
        bundle.put("resourceType", "Bundle");
        bundle.put("type", "history");
        bundle.put("total", 1);
        
        return ResponseEntity.ok(bundle);
    }
    
    /**
     * Create FHIR OperationOutcome for errors
     */
    private Map<String, Object> createOperationOutcome(String severity, String diagnostics) {
        Map<String, Object> outcome = new HashMap<>();
        outcome.put("resourceType", "OperationOutcome");
        
        Map<String, Object> issue = new HashMap<>();
        issue.put("severity", severity);
        issue.put("code", "processing");
        issue.put("diagnostics", diagnostics);
        
        outcome.put("issue", List.of(issue));
        
        return outcome;
    }
}
