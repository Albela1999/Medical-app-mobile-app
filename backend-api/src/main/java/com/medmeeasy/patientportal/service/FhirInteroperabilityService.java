package com.medmeeasy.patientportal.service;

import ca.uhn.fhir.context.FhirContext;
import ca.uhn.fhir.parser.IParser;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.hl7.fhir.r4.model.*;
import org.hl7.fhir.r4.model.Enumerations.AdministrativeGender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.UUID;

/**
 * FHIR Interoperability Service
 * 
 * Provides core FHIR R4 operations for healthcare data interoperability.
 * Handles conversion between internal entities and FHIR resources.
 * Implements FHIR search, create, update operations.
 * 
 * @author MedMeeasy Development Team
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class FhirInteroperabilityService {

    private final PatientRepository patientRepository;
    private final FhirContext fhirContext = FhirContext.forR4();

    // ==================== PATIENT OPERATIONS ====================

    /**
     * Get Patient by ID in FHIR R4 format
     */
    @Transactional(readOnly = true)
    public org.hl7.fhir.r4.model.Patient getPatientById(String id) {
        log.info("Converting patient ID {} to FHIR format", id);
        
        Patient patient;
        
        // Try UUID first
        try {
            UUID uuid = UUID.fromString(id);
            patient = patientRepository.findById(uuid).orElse(null);
        } catch (IllegalArgumentException e) {
            // If not UUID, try ABHA Number
            patient = patientRepository.findByAbhaNumber(id).orElse(null);
        }
        
        if (patient == null) {
            return null;
        }
        
        return convertToFhirPatient(patient);
    }

    /**
     * Search Patients with FHIR search parameters
     */
    @Transactional(readOnly = true)
    public Bundle searchPatients(String name, String identifier, String birthdate, 
                                  String gender, String email, String phone,
                                  int count, int page) {
        
        log.info("Searching patients with FHIR parameters");
        
        Bundle bundle = new Bundle();
        bundle.setType(Bundle.BundleType.SEARCHSET);
        bundle.setTotal(0);
        
        List<Patient> patients = new ArrayList<>();
        
        // Search by different criteria
        if (name != null && !name.isEmpty()) {
            patients.addAll(patientRepository.findByFullNameContainingIgnoreCase(name));
        } else if (identifier != null && !identifier.isEmpty()) {
            patientRepository.findByAbhaNumber(identifier).ifPresent(patients::add);
        } else if (email != null && !email.isEmpty()) {
            patientRepository.findByEmail(email).ifPresent(patients::add);
        } else if (phone != null && !phone.isEmpty()) {
            patientRepository.findByPhone(phone).ifPresent(patients::add);
        } else {
            // Get all patients if no specific criteria
            patients = patientRepository.findAll();
        }
        
        // Convert to FHIR and add to bundle
        for (Patient patient : patients) {
            Bundle.BundleEntryComponent entry = new Bundle.BundleEntryComponent();
            entry.setResource(convertToFhirPatient(patient));
            entry.setFullUrl("Patient/" + patient.getPatientId().toString());
            bundle.addEntry(entry);
        }
        
        bundle.setTotal(bundle.getEntry().size());
        return bundle;
    }

    /**
     * Create new Patient from FHIR resource
     */
    @Transactional
    public org.hl7.fhir.r4.model.Patient createPatient(String fhirPatientJson) {
        log.info("Creating patient from FHIR resource");
        
        IParser parser = fhirContext.newJsonParser();
        org.hl7.fhir.r4.model.Patient fhirPatient = parser.parseResource(
            org.hl7.fhir.r4.model.Patient.class, fhirPatientJson
        );
        
        // Convert FHIR to internal entity
        Patient patient = convertFromFhirPatient(fhirPatient);
        
        // Save to database
        Patient savedPatient = patientRepository.save(patient);
        
        // Return as FHIR resource
        return convertToFhirPatient(savedPatient);
    }

    /**
     * Update existing Patient from FHIR resource
     */
    @Transactional
    public org.hl7.fhir.r4.model.Patient updatePatient(String id, String fhirPatientJson) {
        log.info("Updating patient {} from FHIR resource", id);
        
        // Find existing patient
        Patient existingPatient = patientRepository.findById(UUID.fromString(id))
            .orElseThrow(() -> new RuntimeException("Patient not found: " + id));
        
        // Parse FHIR resource
        IParser parser = fhirContext.newJsonParser();
        org.hl7.fhir.r4.model.Patient fhirPatient = parser.parseResource(
            org.hl7.fhir.r4.model.Patient.class, fhirPatientJson
        );
        
        // Update existing patient with FHIR data
        updatePatientFromFhir(existingPatient, fhirPatient);
        
        // Save updated patient
        Patient updatedPatient = patientRepository.save(existingPatient);
        
        // Return as FHIR resource
        return convertToFhirPatient(updatedPatient);
    }

    // ==================== PRACTITIONER OPERATIONS ====================

    /**
     * Get Practitioner by ID (placeholder - implement with Doctor entity)
     */
    public Practitioner getPractitionerById(String id) {
        log.info("Getting practitioner by ID: {}", id);
        
        // TODO: Implement with Doctor entity
        Practitioner practitioner = new Practitioner();
        practitioner.setId(id);
        practitioner.setActive(true);
        
        HumanName name = new HumanName();
        name.setFamily("Sample Doctor");
        name.addGiven("Dr.");
        practitioner.addName(name);
        
        return practitioner;
    }

    /**
     * Search Practitioners
     */
    public Bundle searchPractitioners(String name, String specialty, String identifier, int count) {
        log.info("Searching practitioners");
        
        Bundle bundle = new Bundle();
        bundle.setType(Bundle.BundleType.SEARCHSET);
        bundle.setTotal(0);
        
        // TODO: Implement with Doctor repository
        
        return bundle;
    }

    // ==================== APPOINTMENT OPERATIONS ====================

    /**
     * Get Appointment by ID
     */
    public Appointment getAppointmentById(String id) {
        log.info("Getting appointment by ID: {}", id);
        
        // TODO: Implement with Appointment entity
        Appointment appointment = new Appointment();
        appointment.setId(id);
        appointment.setStatus(Appointment.AppointmentStatus.BOOKED);
        
        return appointment;
    }

    /**
     * Search Appointments
     */
    public Bundle searchAppointments(String patient, String practitioner, 
                                      String date, String status, int count) {
        log.info("Searching appointments");
        
        Bundle bundle = new Bundle();
        bundle.setType(Bundle.BundleType.SEARCHSET);
        bundle.setTotal(0);
        
        // TODO: Implement with Appointment repository
        
        return bundle;
    }

    // ==================== OBSERVATION OPERATIONS ====================

    /**
     * Get Observation by ID (Lab Results, Vitals)
     */
    public Observation getObservationById(String id) {
        log.info("Getting observation by ID: {}", id);
        
        // TODO: Implement with lab results/vitals entities
        Observation observation = new Observation();
        observation.setId(id);
        observation.setStatus(Observation.ObservationStatus.FINAL);
        
        return observation;
    }

    /**
     * Search Observations
     */
    public Bundle searchObservations(String patient, String category, 
                                      String code, String date, int count) {
        log.info("Searching observations");
        
        Bundle bundle = new Bundle();
        bundle.setType(Bundle.BundleType.SEARCHSET);
        bundle.setTotal(0);
        
        // TODO: Implement with lab results repository
        
        return bundle;
    }

    // ==================== BUNDLE OPERATIONS ====================

    /**
     * Process FHIR Bundle (Batch/Transaction)
     */
    @Transactional
    public Bundle processBundle(String bundleJson) {
        log.info("Processing FHIR Bundle");
        
        IParser parser = fhirContext.newJsonParser();
        Bundle requestBundle = parser.parseResource(Bundle.class, bundleJson);
        
        Bundle responseBundle = new Bundle();
        responseBundle.setType(requestBundle.getType());
        
        // Process each entry in the bundle
        for (Bundle.BundleEntryComponent entry : requestBundle.getEntry()) {
            Bundle.BundleEntryComponent responseEntry = new Bundle.BundleEntryComponent();
            
            try {
                // Process based on request method
                Bundle.BundleEntryRequestComponent request = entry.getRequest();
                if (request != null) {
                    if (request.getMethod() == Bundle.HTTPVerb.POST) {
                        // Create operation
                        if (entry.getResource() instanceof org.hl7.fhir.r4.model.Patient) {
                            org.hl7.fhir.r4.model.Patient patient = 
                                (org.hl7.fhir.r4.model.Patient) entry.getResource();
                            String patientJson = parser.encodeResourceToString(patient);
                            org.hl7.fhir.r4.model.Patient created = createPatient(patientJson);
                            responseEntry.setResource(created);
                        }
                    }
                    // Add more methods (PUT, DELETE, GET) as needed
                }
                
                responseBundle.addEntry(responseEntry);
                
            } catch (Exception e) {
                log.error("Error processing bundle entry: {}", e.getMessage());
                // Add error to response
                OperationOutcome outcome = new OperationOutcome();
                outcome.addIssue()
                    .setSeverity(OperationOutcome.IssueSeverity.ERROR)
                    .setDiagnostics(e.getMessage());
                responseEntry.setResource(outcome);
                responseBundle.addEntry(responseEntry);
            }
        }
        
        return responseBundle;
    }

    // ==================== CAPABILITY STATEMENT ====================

    /**
     * Generate FHIR Capability Statement
     */
    public CapabilityStatement getCapabilityStatement() {
        log.info("Generating Capability Statement");
        
        CapabilityStatement capability = new CapabilityStatement();
        capability.setStatus(Enumerations.PublicationStatus.ACTIVE);
        capability.setDate(new Date());
        capability.setKind(CapabilityStatement.CapabilityStatementKind.INSTANCE);
        capability.setFhirVersion(Enumerations.FHIRVersion._4_0_1);
        capability.addFormat("json");
        capability.addFormat("xml");
        
        CapabilityStatement.CapabilityStatementSoftwareComponent software = 
            new CapabilityStatement.CapabilityStatementSoftwareComponent();
        software.setName("MedMeeasy Patient Portal API");
        software.setVersion("1.0.0");
        capability.setSoftware(software);
        
        CapabilityStatement.CapabilityStatementImplementationComponent implementation = 
            new CapabilityStatement.CapabilityStatementImplementationComponent();
        implementation.setDescription("MedMeeasy FHIR R4 Server - Healthcare Interoperability API");
        implementation.setUrl("https://api.medmeeasy.com/fhir/r4");
        capability.setImplementation(implementation);
        
        // Add REST component
        CapabilityStatement.CapabilityStatementRestComponent rest = 
            new CapabilityStatement.CapabilityStatementRestComponent();
        rest.setMode(CapabilityStatement.RestfulCapabilityMode.SERVER);
        
        // Patient Resource
        addResourceCapability(rest, "Patient", true, true, true, true, true);
        
        // Practitioner Resource
        addResourceCapability(rest, "Practitioner", true, true, false, false, true);
        
        // Appointment Resource
        addResourceCapability(rest, "Appointment", true, true, true, true, true);
        
        // Observation Resource
        addResourceCapability(rest, "Observation", true, true, false, false, true);
        
        capability.addRest(rest);
        
        return capability;
    }

    // ==================== CONVERSION METHODS ====================

    /**
     * Convert internal Patient entity to FHIR Patient resource
     */
    private org.hl7.fhir.r4.model.Patient convertToFhirPatient(Patient patient) {
        org.hl7.fhir.r4.model.Patient fhirPatient = new org.hl7.fhir.r4.model.Patient();
        
        // Basic fields
        fhirPatient.setId(patient.getPatientId().toString());
        fhirPatient.setActive(patient.getIsActive());
        
        // Identifiers
        if (patient.getAbhaNumber() != null) {
            Identifier abhaId = new Identifier();
            abhaId.setSystem("https://healthid.ndhm.gov.in");
            abhaId.setValue(patient.getAbhaNumber());
            abhaId.setUse(Identifier.IdentifierUse.OFFICIAL);
            fhirPatient.addIdentifier(abhaId);
        }
        
        // Name
        HumanName name = new HumanName();
        name.setFamily(patient.getLastName());
        name.addGiven(patient.getFirstName());
        name.setText(patient.getFullName());
        fhirPatient.addName(name);
        
        // Gender
        if (patient.getGender() != null) {
            switch (patient.getGender()) {
                case MALE:
                    fhirPatient.setGender(AdministrativeGender.MALE);
                    break;
                case FEMALE:
                    fhirPatient.setGender(AdministrativeGender.FEMALE);
                    break;
                case OTHER:
                    fhirPatient.setGender(AdministrativeGender.OTHER);
                    break;
                default:
                    fhirPatient.setGender(AdministrativeGender.UNKNOWN);
            }
        }
        
        // Birth date
        if (patient.getDateOfBirth() != null) {
            Date birthDate = Date.from(patient.getDateOfBirth()
                .atStartOfDay(ZoneId.systemDefault()).toInstant());
            fhirPatient.setBirthDate(birthDate);
        }
        
        // Telecom
        if (patient.getPhone() != null) {
            ContactPoint phone = new ContactPoint();
            phone.setSystem(ContactPoint.ContactPointSystem.PHONE);
            phone.setValue(patient.getPhone());
            phone.setUse(ContactPoint.ContactPointUse.MOBILE);
            fhirPatient.addTelecom(phone);
        }
        
        if (patient.getEmail() != null) {
            ContactPoint email = new ContactPoint();
            email.setSystem(ContactPoint.ContactPointSystem.EMAIL);
            email.setValue(patient.getEmail());
            email.setUse(ContactPoint.ContactPointUse.HOME);
            fhirPatient.addTelecom(email);
        }
        
        // Address
        Address address = new Address();
        address.setUse(Address.AddressUse.HOME);
        if (patient.getAddressLine1() != null) {
            address.addLine(patient.getAddressLine1());
        }
        if (patient.getAddressLine2() != null) {
            address.addLine(patient.getAddressLine2());
        }
        address.setCity(patient.getCity());
        address.setState(patient.getState());
        address.setPostalCode(patient.getPincode());
        address.setCountry(patient.getCountry() != null ? patient.getCountry() : "India");
        fhirPatient.addAddress(address);
        
        return fhirPatient;
    }

    /**
     * Convert FHIR Patient resource to internal Patient entity
     */
    private Patient convertFromFhirPatient(org.hl7.fhir.r4.model.Patient fhirPatient) {
        Patient patient = new Patient();
        
        // Extract basic fields
        patient.setIsActive(fhirPatient.getActive());
        
        // Extract name
        if (!fhirPatient.getName().isEmpty()) {
            HumanName name = fhirPatient.getName().get(0);
            patient.setFirstName(name.getGivenAsSingleString());
            patient.setLastName(name.getFamily());
            patient.setFullName(name.getText());
        }
        
        // Extract gender
        if (fhirPatient.hasGender()) {
            switch (fhirPatient.getGender()) {
                case MALE:
                    patient.setGender(com.medmeeasy.patientportal.model.enums.Gender.MALE);
                    break;
                case FEMALE:
                    patient.setGender(com.medmeeasy.patientportal.model.enums.Gender.FEMALE);
                    break;
                case OTHER:
                    patient.setGender(com.medmeeasy.patientportal.model.enums.Gender.OTHER);
                    break;
                default:
                    patient.setGender(com.medmeeasy.patientportal.model.enums.Gender.OTHER);
            }
        }
        
        // Extract birth date
        if (fhirPatient.hasBirthDate()) {
            patient.setDateOfBirth(fhirPatient.getBirthDate().toInstant()
                .atZone(ZoneId.systemDefault()).toLocalDate());
        }
        
        // Extract identifiers (ABHA number)
        for (Identifier identifier : fhirPatient.getIdentifier()) {
            if ("https://healthid.ndhm.gov.in".equals(identifier.getSystem())) {
                patient.setAbhaNumber(identifier.getValue());
            }
        }
        
        // Extract telecom
        for (ContactPoint telecom : fhirPatient.getTelecom()) {
            if (telecom.getSystem() == ContactPoint.ContactPointSystem.PHONE) {
                patient.setPhone(telecom.getValue());
            } else if (telecom.getSystem() == ContactPoint.ContactPointSystem.EMAIL) {
                patient.setEmail(telecom.getValue());
            }
        }
        
        // Extract address
        if (!fhirPatient.getAddress().isEmpty()) {
            Address address = fhirPatient.getAddress().get(0);
            if (!address.getLine().isEmpty()) {
                patient.setAddressLine1(address.getLine().get(0).getValue());
            }
            patient.setCity(address.getCity());
            patient.setState(address.getState());
            patient.setPincode(address.getPostalCode());
            patient.setCountry(address.getCountry());
        }
        
        return patient;
    }

    /**
     * Update existing Patient entity with FHIR data
     */
    private void updatePatientFromFhir(Patient patient, org.hl7.fhir.r4.model.Patient fhirPatient) {
        // Update name
        if (!fhirPatient.getName().isEmpty()) {
            HumanName name = fhirPatient.getName().get(0);
            patient.setFirstName(name.getGivenAsSingleString());
            patient.setLastName(name.getFamily());
            patient.setFullName(name.getText());
        }
        
        // Update telecom
        for (ContactPoint telecom : fhirPatient.getTelecom()) {
            if (telecom.getSystem() == ContactPoint.ContactPointSystem.PHONE) {
                patient.setPhone(telecom.getValue());
            } else if (telecom.getSystem() == ContactPoint.ContactPointSystem.EMAIL) {
                patient.setEmail(telecom.getValue());
            }
        }
        
        // Update address
        if (!fhirPatient.getAddress().isEmpty()) {
            Address address = fhirPatient.getAddress().get(0);
            if (!address.getLine().isEmpty()) {
                patient.setAddressLine1(address.getLine().get(0).getValue());
            }
            patient.setCity(address.getCity());
            patient.setState(address.getState());
            patient.setPincode(address.getPostalCode());
        }
    }

    /**
     * Add resource capability to REST component
     */
    private void addResourceCapability(CapabilityStatement.CapabilityStatementRestComponent rest,
                                       String resourceType,
                                       boolean read, boolean search, 
                                       boolean create, boolean update,
                                       boolean delete) {
        
        CapabilityStatement.CapabilityStatementRestResourceComponent resource = 
            new CapabilityStatement.CapabilityStatementRestResourceComponent();
        resource.setType(resourceType);
        
        if (read) {
            resource.addInteraction().setCode(CapabilityStatement.TypeRestfulInteraction.READ);
        }
        if (search) {
            resource.addInteraction().setCode(CapabilityStatement.TypeRestfulInteraction.SEARCHTYPE);
        }
        if (create) {
            resource.addInteraction().setCode(CapabilityStatement.TypeRestfulInteraction.CREATE);
        }
        if (update) {
            resource.addInteraction().setCode(CapabilityStatement.TypeRestfulInteraction.UPDATE);
        }
        if (delete) {
            resource.addInteraction().setCode(CapabilityStatement.TypeRestfulInteraction.DELETE);
        }
        
        rest.addResource(resource);
    }
}
