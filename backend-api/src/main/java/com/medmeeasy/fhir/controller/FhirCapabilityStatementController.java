package com.medmeeasy.fhir.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.*;

/**
 * FHIR R4 Capability Statement
 * 
 * Describes what features and resources this FHIR server supports.
 * Required for FHIR compliance - external systems query this to discover capabilities.
 * 
 * Base URL: /fhir/r4/metadata
 */
@Slf4j
@RestController
@RequestMapping("/fhir/r4")
@Tag(name = "FHIR Metadata", description = "FHIR server capability statement")
public class FhirCapabilityStatementController {
    
    /**
     * Get server capability statement
     * GET /fhir/r4/metadata
     */
    @GetMapping(value = "/metadata", produces = "application/fhir+json")
    @Operation(
        summary = "Get capability statement",
        description = "Returns the FHIR server's capability statement describing supported resources and operations"
    )
    public ResponseEntity<Map<String, Object>> getCapabilityStatement() {
        log.info("FHIR Capability Statement requested");
        
        Map<String, Object> capability = new HashMap<>();
        capability.put("resourceType", "CapabilityStatement");
        capability.put("id", "medmeeasy-fhir-server");
        capability.put("status", "active");
        capability.put("date", LocalDateTime.now().toString());
        capability.put("publisher", "MedMeEasy Healthcare Systems");
        capability.put("kind", "instance");
        capability.put("fhirVersion", "4.0.1");
        capability.put("format", Arrays.asList("application/fhir+json", "json"));
        
        // Software info
        Map<String, Object> software = new HashMap<>();
        software.put("name", "MedMeEasy FHIR Server");
        software.put("version", "1.0.0");
        capability.put("software", software);
        
        // Implementation info
        Map<String, Object> implementation = new HashMap<>();
        implementation.put("description", "MedMeEasy Patient & Management App FHIR R4 API");
        implementation.put("url", "https://api.medmeeasy.com/fhir/r4");
        capability.put("implementation", implementation);
        
        // REST configuration
        List<Map<String, Object>> rest = new ArrayList<>();
        Map<String, Object> restConfig = new HashMap<>();
        restConfig.put("mode", "server");
        
        // Supported resources
        List<Map<String, Object>> resources = new ArrayList<>();
        
        // Patient resource
        resources.add(createResourceDefinition("Patient", Arrays.asList(
            "read", "vread", "update", "delete", "history-instance", "create", "search-type"
        ), Arrays.asList(
            "name", "family", "given", "birthdate", "gender", "identifier", "phone", "email"
        )));
        
        // Practitioner resource
        resources.add(createResourceDefinition("Practitioner", Arrays.asList(
            "read", "vread", "update", "create", "search-type"
        ), Arrays.asList(
            "name", "family", "given", "identifier", "specialty"
        )));
        
        // Appointment resource
        resources.add(createResourceDefinition("Appointment", Arrays.asList(
            "read", "vread", "update", "delete", "create", "search-type"
        ), Arrays.asList(
            "patient", "practitioner", "date", "status"
        )));
        
        // Observation resource
        resources.add(createResourceDefinition("Observation", Arrays.asList(
            "read", "vread", "create", "search-type"
        ), Arrays.asList(
            "patient", "code", "category", "date"
        )));
        
        // MedicationRequest resource
        resources.add(createResourceDefinition("MedicationRequest", Arrays.asList(
            "read", "create", "search-type"
        ), Arrays.asList(
            "patient", "status", "authoredon"
        )));
        
        // DiagnosticReport resource
        resources.add(createResourceDefinition("DiagnosticReport", Arrays.asList(
            "read", "create", "search-type"
        ), Arrays.asList(
            "patient", "status", "date"
        )));
        
        restConfig.put("resource", resources);
        
        // Security
        Map<String, Object> security = new HashMap<>();
        security.put("cors", true);
        security.put("description", "OAuth 2.0 and API Key authentication supported");
        restConfig.put("security", security);
        
        rest.add(restConfig);
        capability.put("rest", rest);
        
        return ResponseEntity.ok(capability);
    }
    
    /**
     * Create resource definition for capability statement
     */
    private Map<String, Object> createResourceDefinition(
            String type, List<String> interactions, List<String> searchParams) {
        
        Map<String, Object> resource = new HashMap<>();
        resource.put("type", type);
        resource.put("profile", "http://hl7.org/fhir/StructureDefinition/" + type);
        
        // Interactions
        List<Map<String, Object>> interactionList = new ArrayList<>();
        for (String interaction : interactions) {
            Map<String, Object> inter = new HashMap<>();
            inter.put("code", interaction);
            interactionList.add(inter);
        }
        resource.put("interaction", interactionList);
        
        // Search parameters
        List<Map<String, Object>> searchParamList = new ArrayList<>();
        for (String param : searchParams) {
            Map<String, Object> searchParam = new HashMap<>();
            searchParam.put("name", param);
            searchParam.put("type", "string");
            searchParamList.add(searchParam);
        }
        resource.put("searchParam", searchParamList);
        
        return resource;
    }
}
