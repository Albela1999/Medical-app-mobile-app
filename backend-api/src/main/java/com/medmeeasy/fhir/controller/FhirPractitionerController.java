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
 * FHIR R4 Practitioner Resource API
 * 
 * Allows external third-party systems to access practitioner (doctor) data via FHIR standard.
 * 
 * Base URL: /fhir/r4/Practitioner
 */
@Slf4j
@RestController
@RequestMapping("/fhir/r4/Practitioner")
@RequiredArgsConstructor
@Tag(name = "FHIR Practitioner API", description = "FHIR R4 compliant Practitioner resource endpoints")
public class FhirPractitionerController {
    
    /**
     * Search for practitioners
     * GET /fhir/r4/Practitioner?name=Dr.Smith&specialty=cardiology
     */
    @GetMapping(produces = "application/fhir+json")
    @Operation(summary = "Search practitioners", description = "Search practitioners using FHIR search parameters")
    public ResponseEntity<Map<String, Object>> searchPractitioners(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String family,
            @RequestParam(required = false) String given,
            @RequestParam(required = false) String identifier,
            @RequestParam(required = false) String specialty,
            @RequestParam(defaultValue = "10") int _count) {
        
        log.info("FHIR Practitioner search - name: {}, specialty: {}", name, specialty);
        
        List<Map<String, Object>> practitioners = new ArrayList<>();
        
        // Sample practitioner
        Map<String, Object> practitioner = createFhirPractitioner(
            "DR-001",
            "Dr. Jane",
            "Smith",
            "Cardiology",
            "+1234567890",
            "dr.smith@hospital.com"
        );
        practitioners.add(practitioner);
        
        // Create FHIR Bundle
        Map<String, Object> bundle = new HashMap<>();
        bundle.put("resourceType", "Bundle");
        bundle.put("type", "searchset");
        bundle.put("total", practitioners.size());
        
        List<Map<String, Object>> entries = new ArrayList<>();
        for (Map<String, Object> p : practitioners) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("fullUrl", "Practitioner/" + p.get("id"));
            entry.put("resource", p);
            entries.add(entry);
        }
        bundle.put("entry", entries);
        
        return ResponseEntity.ok(bundle);
    }
    
    /**
     * Get practitioner by ID
     */
    @GetMapping(value = "/{id}", produces = "application/fhir+json")
    @Operation(summary = "Get practitioner by ID")
    public ResponseEntity<Map<String, Object>> getPractitioner(@PathVariable String id) {
        log.info("FHIR Practitioner read - id: {}", id);
        
        Map<String, Object> practitioner = createFhirPractitioner(
            id,
            "Dr. Jane",
            "Smith",
            "Cardiology",
            "+1234567890",
            "dr.smith@hospital.com"
        );
        
        return ResponseEntity.ok(practitioner);
    }
    
    /**
     * Create FHIR Practitioner resource
     */
    private Map<String, Object> createFhirPractitioner(
            String id, String givenName, String familyName,
            String specialty, String phone, String email) {
        
        Map<String, Object> practitioner = new HashMap<>();
        practitioner.put("resourceType", "Practitioner");
        practitioner.put("id", id);
        
        // Identifier
        List<Map<String, Object>> identifiers = new ArrayList<>();
        Map<String, Object> identifier = new HashMap<>();
        identifier.put("system", "http://medmeeasy.com/practitioner-id");
        identifier.put("value", id);
        identifiers.add(identifier);
        practitioner.put("identifier", identifiers);
        
        // Name
        List<Map<String, Object>> names = new ArrayList<>();
        Map<String, Object> name = new HashMap<>();
        name.put("use", "official");
        name.put("family", familyName);
        name.put("given", Arrays.asList(givenName));
        name.put("prefix", Arrays.asList("Dr."));
        names.add(name);
        practitioner.put("name", names);
        
        // Telecom
        List<Map<String, Object>> telecoms = new ArrayList<>();
        Map<String, Object> phoneContact = new HashMap<>();
        phoneContact.put("system", "phone");
        phoneContact.put("value", phone);
        telecoms.add(phoneContact);
        
        Map<String, Object> emailContact = new HashMap<>();
        emailContact.put("system", "email");
        emailContact.put("value", email);
        telecoms.add(emailContact);
        practitioner.put("telecom", telecoms);
        
        // Qualification (specialty)
        List<Map<String, Object>> qualifications = new ArrayList<>();
        Map<String, Object> qualification = new HashMap<>();
        Map<String, Object> code = new HashMap<>();
        code.put("text", specialty);
        qualification.put("code", code);
        qualifications.add(qualification);
        practitioner.put("qualification", qualifications);
        
        // Active
        practitioner.put("active", true);
        
        // Meta
        Map<String, Object> meta = new HashMap<>();
        meta.put("versionId", "1");
        meta.put("lastUpdated", LocalDateTime.now().toString());
        practitioner.put("meta", meta);
        
        return practitioner;
    }
}
