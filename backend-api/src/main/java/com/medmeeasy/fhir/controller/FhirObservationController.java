package com.medmeeasy.fhir.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

/**
 * FHIR R4 Observation Resource API
 * 
 * Provides access to patient observations (vitals, lab results, etc.)
 * 
 * Base URL: /fhir/r4/Observation
 */
@Slf4j
@RestController
@RequestMapping("/fhir/r4/Observation")
@RequiredArgsConstructor
@Tag(name = "FHIR Observation API", description = "FHIR R4 compliant Observation resource endpoints")
public class FhirObservationController {
    
    /**
     * Search observations
     */
    @GetMapping(produces = "application/fhir+json")
    @Operation(summary = "Search observations")
    public ResponseEntity<Map<String, Object>> searchObservations(
            @RequestParam(required = false) String patient,
            @RequestParam(required = false) String code,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String date,
            @RequestParam(defaultValue = "10") int _count) {
        
        log.info("FHIR Observation search - patient: {}, code: {}", patient, code);
        
        List<Map<String, Object>> observations = new ArrayList<>();
        
        // Blood pressure observation
        observations.add(createFhirObservation(
            "OBS-001",
            "PT-001",
            "vital-signs",
            "85354-9",
            "Blood pressure",
            "120/80",
            "mm[Hg]"
        ));
        
        // Heart rate observation
        observations.add(createFhirObservation(
            "OBS-002",
            "PT-001",
            "vital-signs",
            "8867-4",
            "Heart rate",
            "72",
            "beats/min"
        ));
        
        Map<String, Object> bundle = new HashMap<>();
        bundle.put("resourceType", "Bundle");
        bundle.put("type", "searchset");
        bundle.put("total", observations.size());
        
        List<Map<String, Object>> entries = new ArrayList<>();
        for (Map<String, Object> obs : observations) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("fullUrl", "Observation/" + obs.get("id"));
            entry.put("resource", obs);
            entries.add(entry);
        }
        bundle.put("entry", entries);
        
        return ResponseEntity.ok(bundle);
    }
    
    /**
     * Get observation by ID
     */
    @GetMapping(value = "/{id}", produces = "application/fhir+json")
    @Operation(summary = "Get observation by ID")
    public ResponseEntity<Map<String, Object>> getObservation(@PathVariable String id) {
        log.info("FHIR Observation read - id: {}", id);
        
        Map<String, Object> observation = createFhirObservation(
            id,
            "PT-001",
            "vital-signs",
            "85354-9",
            "Blood pressure",
            "120/80",
            "mm[Hg]"
        );
        
        return ResponseEntity.ok(observation);
    }
    
    /**
     * Create FHIR Observation resource
     */
    private Map<String, Object> createFhirObservation(
            String id, String patientId, String category,
            String code, String display, String value, String unit) {
        
        Map<String, Object> observation = new HashMap<>();
        observation.put("resourceType", "Observation");
        observation.put("id", id);
        
        // Status
        observation.put("status", "final");
        
        // Category
        List<Map<String, Object>> categories = new ArrayList<>();
        Map<String, Object> cat = new HashMap<>();
        Map<String, Object> catCoding = new HashMap<>();
        catCoding.put("system", "http://terminology.hl7.org/CodeSystem/observation-category");
        catCoding.put("code", category);
        cat.put("coding", Arrays.asList(catCoding));
        categories.add(cat);
        observation.put("category", categories);
        
        // Code
        Map<String, Object> codeObj = new HashMap<>();
        Map<String, Object> coding = new HashMap<>();
        coding.put("system", "http://loinc.org");
        coding.put("code", code);
        coding.put("display", display);
        codeObj.put("coding", Arrays.asList(coding));
        observation.put("code", codeObj);
        
        // Subject (patient)
        Map<String, Object> subject = new HashMap<>();
        subject.put("reference", "Patient/" + patientId);
        observation.put("subject", subject);
        
        // Effective date time
        observation.put("effectiveDateTime", LocalDateTime.now().toString());
        
        // Value
        Map<String, Object> valueQuantity = new HashMap<>();
        valueQuantity.put("value", value);
        valueQuantity.put("unit", unit);
        observation.put("valueQuantity", valueQuantity);
        
        // Meta
        Map<String, Object> meta = new HashMap<>();
        meta.put("versionId", "1");
        meta.put("lastUpdated", LocalDateTime.now().toString());
        observation.put("meta", meta);
        
        return observation;
    }
}
