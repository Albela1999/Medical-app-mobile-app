package com.medmeeasy.patientportal.controller;

import ca.uhn.fhir.context.FhirContext;
import ca.uhn.fhir.parser.IParser;
import org.hl7.fhir.instance.model.api.IBaseResource;
import com.medmeeasy.patientportal.model.dto.fhir.FhirPatientResource;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.service.FhirInteroperabilityService;
import com.medmeeasy.patientportal.service.FhirMapperService;
import com.medmeeasy.patientportal.service.PatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.hl7.fhir.r4.model.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

/**
 * FHIR R4 REST API Controller
 * 
 * Provides standardized HL7 FHIR R4 endpoints for healthcare interoperability.
 * Enables third-party integration with EMR/EHR systems, ABDM, and other FHIR-compliant applications.
 * 
 * Supports:
 * - Patient resources (CRUD operations)
 * - Practitioner resources (healthcare providers/doctors)
 * - Appointment resources
 * - Observation resources (lab results, vitals)
 * - Bundle operations for batch processing
 * 
 * Complies with:
 * - HL7 FHIR R4 Specification
 * - ABDM (Ayushman Bharat Digital Mission) Standards
 * - IHE (Integrating the Healthcare Enterprise) Profiles
 * 
 * @author MedMeeasy Development Team
 * @version 1.0
 */
@Slf4j
@RestController
@RequestMapping("/api/fhir/r4")
@RequiredArgsConstructor
@Tag(name = "FHIR R4 API", description = "HL7 FHIR R4 compliant endpoints for healthcare interoperability")
public class FhirController {

    private final FhirMapperService fhirMapperService;
    private final FhirInteroperabilityService fhirInteroperabilityService;
    private final PatientService patientService;
    private final FhirContext fhirContext = FhirContext.forR4();

    // ==================== PATIENT RESOURCE ENDPOINTS ====================

    /**
     * Get Patient by ID (FHIR R4 Format)
     * 
     * @param id Patient ID (UUID or ABHA Number)
     * @param format Response format (xml or json)
     * @return FHIR Patient Resource
     */
    @Operation(
        summary = "Get Patient by ID",
        description = "Retrieve a single patient resource in FHIR R4 format by Patient ID or ABHA Number"
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Patient found",
            content = @Content(schema = @Schema(implementation = org.hl7.fhir.r4.model.Patient.class))),
        @ApiResponse(responseCode = "404", description = "Patient not found"),
        @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    @GetMapping(value = "/Patient/{id}", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> getPatientById(
            @Parameter(description = "Patient ID (UUID or ABHA Number)", required = true)
            @PathVariable String id,
            @Parameter(description = "Response format: json or xml")
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Getting Patient with ID: {}", id);
        
        try {
            org.hl7.fhir.r4.model.Patient fhirPatient = fhirInteroperabilityService.getPatientById(id);
            
            if (fhirPatient == null) {
                return ResponseEntity.notFound().build();
            }
            
            String response = serializeFhirResource(fhirPatient, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error retrieving FHIR Patient: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Search Patients (FHIR R4 Search)
     * 
     * Supports multiple search parameters as per FHIR specification
     */
    @Operation(
        summary = "Search Patients",
        description = "Search patients using FHIR search parameters (name, identifier, birthdate, gender, etc.)"
    )
    @GetMapping(value = "/Patient", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> searchPatients(
            @Parameter(description = "Patient name (partial match supported)")
            @RequestParam(required = false) String name,
            @Parameter(description = "ABHA Number or other identifier")
            @RequestParam(required = false) String identifier,
            @Parameter(description = "Birth date (YYYY-MM-DD)")
            @RequestParam(required = false) String birthdate,
            @Parameter(description = "Gender (male, female, other, unknown)")
            @RequestParam(required = false) String gender,
            @Parameter(description = "Email address")
            @RequestParam(required = false) String email,
            @Parameter(description = "Phone number")
            @RequestParam(required = false) String phone,
            @Parameter(description = "Response format: json or xml")
            @RequestParam(defaultValue = "json") String format,
            @Parameter(description = "Number of results per page")
            @RequestParam(defaultValue = "20") int count,
            @Parameter(description = "Page number for pagination")
            @RequestParam(defaultValue = "0") int page) {
        
        log.info("FHIR API: Searching patients with parameters - name: {}, identifier: {}", name, identifier);
        
        try {
            Bundle searchBundle = fhirInteroperabilityService.searchPatients(
                name, identifier, birthdate, gender, email, phone, count, page
            );
            
            String response = serializeFhirResource(searchBundle, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error searching FHIR Patients: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Create new Patient (FHIR R4)
     */
    @Operation(
        summary = "Create Patient",
        description = "Create a new patient resource in FHIR R4 format"
    )
    @PostMapping(value = "/Patient", 
                 consumes = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE},
                 produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> createPatient(
            @RequestBody String fhirPatientJson,
            @Parameter(description = "Response format: json or xml")
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Creating new patient");
        
        try {
            org.hl7.fhir.r4.model.Patient createdPatient = 
                fhirInteroperabilityService.createPatient(fhirPatientJson);
            
            String response = serializeFhirResource(createdPatient, format);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error creating FHIR Patient: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    /**
     * Update Patient (FHIR R4)
     */
    @Operation(
        summary = "Update Patient",
        description = "Update an existing patient resource in FHIR R4 format"
    )
    @PutMapping(value = "/Patient/{id}",
                consumes = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE},
                produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> updatePatient(
            @Parameter(description = "Patient ID", required = true)
            @PathVariable String id,
            @RequestBody String fhirPatientJson,
            @Parameter(description = "Response format: json or xml")
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Updating patient with ID: {}", id);
        
        try {
            org.hl7.fhir.r4.model.Patient updatedPatient = 
                fhirInteroperabilityService.updatePatient(id, fhirPatientJson);
            
            String response = serializeFhirResource(updatedPatient, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error updating FHIR Patient: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    // ==================== PRACTITIONER RESOURCE ENDPOINTS ====================

    /**
     * Get Practitioner by ID (Doctor/Healthcare Provider)
     */
    @Operation(
        summary = "Get Practitioner by ID",
        description = "Retrieve practitioner (doctor/healthcare provider) in FHIR R4 format"
    )
    @GetMapping(value = "/Practitioner/{id}", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> getPractitionerById(
            @Parameter(description = "Practitioner ID", required = true)
            @PathVariable String id,
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Getting Practitioner with ID: {}", id);
        
        try {
            Practitioner fhirPractitioner = fhirInteroperabilityService.getPractitionerById(id);
            
            if (fhirPractitioner == null) {
                return ResponseEntity.notFound().build();
            }
            
            String response = serializeFhirResource(fhirPractitioner, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error retrieving FHIR Practitioner: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Search Practitioners
     */
    @Operation(
        summary = "Search Practitioners",
        description = "Search practitioners (doctors) using FHIR search parameters"
    )
    @GetMapping(value = "/Practitioner", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> searchPractitioners(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String specialty,
            @RequestParam(required = false) String identifier,
            @RequestParam(defaultValue = "json") String format,
            @RequestParam(defaultValue = "20") int count) {
        
        log.info("FHIR API: Searching practitioners - name: {}, specialty: {}", name, specialty);
        
        try {
            Bundle searchBundle = fhirInteroperabilityService.searchPractitioners(
                name, specialty, identifier, count
            );
            
            String response = serializeFhirResource(searchBundle, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error searching FHIR Practitioners: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // ==================== APPOINTMENT RESOURCE ENDPOINTS ====================

    /**
     * Get Appointment by ID
     */
    @Operation(
        summary = "Get Appointment by ID",
        description = "Retrieve appointment details in FHIR R4 format"
    )
    @GetMapping(value = "/Appointment/{id}", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> getAppointmentById(
            @PathVariable String id,
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Getting Appointment with ID: {}", id);
        
        try {
            Appointment fhirAppointment = fhirInteroperabilityService.getAppointmentById(id);
            
            if (fhirAppointment == null) {
                return ResponseEntity.notFound().build();
            }
            
            String response = serializeFhirResource(fhirAppointment, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error retrieving FHIR Appointment: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Search Appointments
     */
    @Operation(
        summary = "Search Appointments",
        description = "Search appointments using FHIR search parameters"
    )
    @GetMapping(value = "/Appointment", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> searchAppointments(
            @RequestParam(required = false) String patient,
            @RequestParam(required = false) String practitioner,
            @RequestParam(required = false) String date,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "json") String format,
            @RequestParam(defaultValue = "20") int count) {
        
        log.info("FHIR API: Searching appointments - patient: {}, date: {}", patient, date);
        
        try {
            Bundle searchBundle = fhirInteroperabilityService.searchAppointments(
                patient, practitioner, date, status, count
            );
            
            String response = serializeFhirResource(searchBundle, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error searching FHIR Appointments: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // ==================== OBSERVATION RESOURCE ENDPOINTS ====================

    /**
     * Get Observation by ID (Lab Results, Vitals)
     */
    @Operation(
        summary = "Get Observation by ID",
        description = "Retrieve observation (lab result, vital sign) in FHIR R4 format"
    )
    @GetMapping(value = "/Observation/{id}", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> getObservationById(
            @PathVariable String id,
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Getting Observation with ID: {}", id);
        
        try {
            Observation fhirObservation = fhirInteroperabilityService.getObservationById(id);
            
            if (fhirObservation == null) {
                return ResponseEntity.notFound().build();
            }
            
            String response = serializeFhirResource(fhirObservation, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error retrieving FHIR Observation: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Search Observations
     */
    @Operation(
        summary = "Search Observations",
        description = "Search observations (lab results, vitals) using FHIR search parameters"
    )
    @GetMapping(value = "/Observation", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> searchObservations(
            @RequestParam(required = false) String patient,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String code,
            @RequestParam(required = false) String date,
            @RequestParam(defaultValue = "json") String format,
            @RequestParam(defaultValue = "20") int count) {
        
        log.info("FHIR API: Searching observations - patient: {}, category: {}", patient, category);
        
        try {
            Bundle searchBundle = fhirInteroperabilityService.searchObservations(
                patient, category, code, date, count
            );
            
            String response = serializeFhirResource(searchBundle, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error searching FHIR Observations: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // ==================== BUNDLE OPERATIONS ====================

    /**
     * Process FHIR Bundle (Batch/Transaction)
     * Allows multiple operations in a single request
     */
    @Operation(
        summary = "Process FHIR Bundle",
        description = "Process a FHIR bundle containing multiple resources (batch or transaction)"
    )
    @PostMapping(value = "/", 
                 consumes = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE},
                 produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> processBundle(
            @RequestBody String bundleJson,
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Processing Bundle");
        
        try {
            Bundle responseBundle = fhirInteroperabilityService.processBundle(bundleJson);
            
            String response = serializeFhirResource(responseBundle, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error processing FHIR Bundle: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    // ==================== CAPABILITY STATEMENT ====================

    /**
     * Get FHIR Capability Statement (Server Metadata)
     * Describes what resources and operations this server supports
     */
    @Operation(
        summary = "Get Capability Statement",
        description = "Retrieve the FHIR Capability Statement describing supported resources and operations"
    )
    @GetMapping(value = "/metadata", produces = {MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE})
    public ResponseEntity<String> getCapabilityStatement(
            @RequestParam(defaultValue = "json") String format) {
        
        log.info("FHIR API: Getting Capability Statement");
        
        try {
            CapabilityStatement capabilityStatement = fhirInteroperabilityService.getCapabilityStatement();
            
            String response = serializeFhirResource(capabilityStatement, format);
            return ResponseEntity.ok()
                    .contentType(format.equalsIgnoreCase("xml") ? 
                        MediaType.APPLICATION_XML : MediaType.APPLICATION_JSON)
                    .body(response);
            
        } catch (Exception e) {
            log.error("Error retrieving Capability Statement: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // ==================== UTILITY METHODS ====================

    /**
     * Serialize FHIR Resource to JSON or XML
     */
    private String serializeFhirResource(IBaseResource resource, String format) {
        IParser parser;
        if (format.equalsIgnoreCase("xml")) {
            parser = fhirContext.newXmlParser();
        } else {
            parser = fhirContext.newJsonParser();
        }
        parser.setPrettyPrint(true);
        return parser.encodeResourceToString(resource);
    }
}
