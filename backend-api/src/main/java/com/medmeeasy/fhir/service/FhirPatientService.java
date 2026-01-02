// package com.medmeeasy.fhir.service;

// import com.medmeeasy.fhir.entity.PatientEntity;
// import com.medmeeasy.fhir.repository.PatientRepository;
// import lombok.RequiredArgsConstructor;
// import lombok.extern.slf4j.Slf4j;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDate;
// import java.util.List;
// import java.util.Map;
// import java.util.Optional;

// /**
//  * Service layer for Patient FHIR resource
//  * 
//  * Handles business logic and data conversion between FHIR resources and database entities.
//  */
// @Service
// @Transactional
// @RequiredArgsConstructor
// @Slf4j
// public class FhirPatientService {
    
//     private final PatientRepository patientRepository;
    
//     /**
//      * Search patients with FHIR parameters
//      */
//     public List<PatientEntity> searchPatients(Map<String, String> searchParams) {
//         String name = searchParams.get("name");
//         String family = searchParams.get("family");
//         String given = searchParams.get("given");
//         String birthDate = searchParams.get("birthdate");
//         String gender = searchParams.get("gender");
//         String identifier = searchParams.get("identifier");
//         String phone = searchParams.get("phone");
//         String email = searchParams.get("email");
        
//         log.info("Searching patients with params: {}", searchParams);
        
//         // Simple name search
//         if (name != null && !name.isEmpty()) {
//             return patientRepository.searchByName(name);
//         }
        
//         // Family name search
//         if (family != null && !family.isEmpty()) {
//             return patientRepository.findByFamilyNameContainingIgnoreCase(family);
//         }
        
//         // Given name search
//         if (given != null && !given.isEmpty()) {
//             return patientRepository.findByGivenNameContainingIgnoreCase(given);
//         }
        
//         // Email search
//         if (email != null && !email.isEmpty()) {
//             return patientRepository.findByEmail(email)
//                 .map(List::of)
//                 .orElse(List.of());
//         }
        
//         // Phone search
//         if (phone != null && !phone.isEmpty()) {
//             Optional<PatientEntity> byPhone = patientRepository.findByPhoneNumber(phone);
//             if (byPhone.isEmpty()) {
//                 byPhone = patientRepository.findByMobileNumber(phone);
//             }
//             return byPhone.map(List::of).orElse(List.of());
//         }
        
//         // Complex search with multiple parameters
//         LocalDate birthDateParsed = birthDate != null ? LocalDate.parse(birthDate) : null;
//         PatientEntity.Gender genderEnum = gender != null ? PatientEntity.Gender.valueOf(gender.toUpperCase()) : null;
        
//         return patientRepository.searchPatients(name, birthDateParsed, genderEnum, true);
//     }
    
//     /**
//      * Get patient by FHIR ID
//      */
//     @Transactional(readOnly = true)
//     public Optional<PatientEntity> getPatientByFhirId(String fhirId) {
//         log.info("Fetching patient with FHIR ID: {}", fhirId);
//         return patientRepository.findByFhirId(fhirId);
//     }
    
//     /**
//      * Create new patient from FHIR resource
//      */
//     public PatientEntity createPatient(PatientEntity patient) {
//         log.info("Creating new patient: {} {}", patient.getGivenName(), patient.getFamilyName());
        
//         // Validate unique constraints
//         if (patient.getEmail() != null && patientRepository.existsByEmail(patient.getEmail())) {
//             throw new IllegalArgumentException("Patient with email " + patient.getEmail() + " already exists");
//         }
        
//         if (patient.getMedicalRecordNumber() != null && 
//             patientRepository.existsByMedicalRecordNumber(patient.getMedicalRecordNumber())) {
//             throw new IllegalArgumentException("Patient with MRN " + patient.getMedicalRecordNumber() + " already exists");
//         }
        
//         return patientRepository.save(patient);
//     }
    
//     /**
//      * Update existing patient
//      */
//     public PatientEntity updatePatient(String fhirId, PatientEntity updatedPatient) {
//         log.info("Updating patient with FHIR ID: {}", fhirId);
        
//         PatientEntity existing = patientRepository.findByFhirId(fhirId)
//             .orElseThrow(() -> new IllegalArgumentException("Patient not found: " + fhirId));
        
//         // Update fields
//         existing.setFamilyName(updatedPatient.getFamilyName());
//         existing.setGivenName(updatedPatient.getGivenName());
//         existing.setMiddleName(updatedPatient.getMiddleName());
//         existing.setPrefix(updatedPatient.getPrefix());
//         existing.setSuffix(updatedPatient.getSuffix());
//         existing.setBirthDate(updatedPatient.getBirthDate());
//         existing.setGender(updatedPatient.getGender());
//         existing.setPhoneNumber(updatedPatient.getPhoneNumber());
//         existing.setMobileNumber(updatedPatient.getMobileNumber());
//         existing.setEmail(updatedPatient.getEmail());
//         existing.setAddressLine1(updatedPatient.getAddressLine1());
//         existing.setAddressLine2(updatedPatient.getAddressLine2());
//         existing.setCity(updatedPatient.getCity());
//         existing.setState(updatedPatient.getState());
//         existing.setPostalCode(updatedPatient.getPostalCode());
//         existing.setCountry(updatedPatient.getCountry());
//         existing.setActive(updatedPatient.getActive());
//         existing.setMaritalStatus(updatedPatient.getMaritalStatus());
//         existing.setPreferredLanguage(updatedPatient.getPreferredLanguage());
        
//         return patientRepository.save(existing);
//     }
    
//     /**
//      * Delete patient (soft delete by setting active = false)
//      */
//     public void deletePatient(String fhirId) {
//         log.info("Deleting patient with FHIR ID: {}", fhirId);
        
//         PatientEntity patient = patientRepository.findByFhirId(fhirId)
//             .orElseThrow(() -> new IllegalArgumentException("Patient not found: " + fhirId));
        
//         patient.setActive(false);
//         patientRepository.save(patient);
//     }
    
//     /**
//      * Get all active patients
//      */
//     @Transactional(readOnly = true)
//     public List<PatientEntity> getAllActivePatients() {
//         return patientRepository.findByActiveTrue();
//     }
    
//     /**
//      * Check if patient exists
//      */
//     @Transactional(readOnly = true)
//     public boolean patientExists(String fhirId) {
//         return patientRepository.existsByFhirId(fhirId);
//     }
// }


//=====================================



package com.medmeeasy.fhir.service;

import com.medmeeasy.fhir.entity.PatientEntity;
import com.medmeeasy.fhir.repository.PatientRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Service layer for Patient FHIR resource
 *
 * Handles business logic and data conversion between FHIR resources and database entities.
 */
@Service
@Transactional
@Slf4j
public class FhirPatientService {

    private final PatientRepository patientRepository;

    // ✅ EXPLICIT CONSTRUCTOR WITH QUALIFIER
    public FhirPatientService(
            @Qualifier("fhirPatientRepository") PatientRepository patientRepository
    ) {
        this.patientRepository = patientRepository;
    }

    /**
     * Search patients with FHIR parameters
     */
    public List<PatientEntity> searchPatients(Map<String, String> searchParams) {

        String name = searchParams.get("name");
        String family = searchParams.get("family");
        String given = searchParams.get("given");
        String birthDate = searchParams.get("birthdate");
        String gender = searchParams.get("gender");
        String phone = searchParams.get("phone");
        String email = searchParams.get("email");

        log.info("Searching patients with params: {}", searchParams);

        if (name != null && !name.isEmpty()) {
            return patientRepository.searchByName(name);
        }

        if (family != null && !family.isEmpty()) {
            return patientRepository.findByFamilyNameContainingIgnoreCase(family);
        }

        if (given != null && !given.isEmpty()) {
            return patientRepository.findByGivenNameContainingIgnoreCase(given);
        }

        if (email != null && !email.isEmpty()) {
            return patientRepository.findByEmail(email)
                    .map(List::of)
                    .orElse(List.of());
        }

        if (phone != null && !phone.isEmpty()) {
            Optional<PatientEntity> byPhone = patientRepository.findByPhoneNumber(phone);
            if (byPhone.isEmpty()) {
                byPhone = patientRepository.findByMobileNumber(phone);
            }
            return byPhone.map(List::of).orElse(List.of());
        }

        LocalDate birthDateParsed =
                birthDate != null ? LocalDate.parse(birthDate) : null;

        PatientEntity.Gender genderEnum =
                gender != null ? PatientEntity.Gender.valueOf(gender.toUpperCase()) : null;

        return patientRepository.searchPatients(
                name,
                birthDateParsed,
                genderEnum,
                true
        );
    }

    @Transactional(readOnly = true)
    public Optional<PatientEntity> getPatientByFhirId(String fhirId) {
        log.info("Fetching patient with FHIR ID: {}", fhirId);
        return patientRepository.findByFhirId(fhirId);
    }

    public PatientEntity createPatient(PatientEntity patient) {

        if (patient.getEmail() != null &&
                patientRepository.existsByEmail(patient.getEmail())) {
            throw new IllegalArgumentException(
                    "Patient with email " + patient.getEmail() + " already exists"
            );
        }

        if (patient.getMedicalRecordNumber() != null &&
                patientRepository.existsByMedicalRecordNumber(
                        patient.getMedicalRecordNumber())) {
            throw new IllegalArgumentException(
                    "Patient with MRN " + patient.getMedicalRecordNumber() + " already exists"
            );
        }

        return patientRepository.save(patient);
    }

    public PatientEntity updatePatient(String fhirId, PatientEntity updatedPatient) {

        PatientEntity existing = patientRepository.findByFhirId(fhirId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Patient not found: " + fhirId)
                );

        existing.setFamilyName(updatedPatient.getFamilyName());
        existing.setGivenName(updatedPatient.getGivenName());
        existing.setMiddleName(updatedPatient.getMiddleName());
        existing.setPrefix(updatedPatient.getPrefix());
        existing.setSuffix(updatedPatient.getSuffix());
        existing.setBirthDate(updatedPatient.getBirthDate());
        existing.setGender(updatedPatient.getGender());
        existing.setPhoneNumber(updatedPatient.getPhoneNumber());
        existing.setMobileNumber(updatedPatient.getMobileNumber());
        existing.setEmail(updatedPatient.getEmail());
        existing.setAddressLine1(updatedPatient.getAddressLine1());
        existing.setAddressLine2(updatedPatient.getAddressLine2());
        existing.setCity(updatedPatient.getCity());
        existing.setState(updatedPatient.getState());
        existing.setPostalCode(updatedPatient.getPostalCode());
        existing.setCountry(updatedPatient.getCountry());
        existing.setActive(updatedPatient.getActive());
        existing.setMaritalStatus(updatedPatient.getMaritalStatus());
        existing.setPreferredLanguage(updatedPatient.getPreferredLanguage());

        return patientRepository.save(existing);
    }

    public void deletePatient(String fhirId) {

        PatientEntity patient = patientRepository.findByFhirId(fhirId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Patient not found: " + fhirId)
                );

        patient.setActive(false);
        patientRepository.save(patient);
    }

    @Transactional(readOnly = true)
    public List<PatientEntity> getAllActivePatients() {
        return patientRepository.findByActiveTrue();
    }

    @Transactional(readOnly = true)
    public boolean patientExists(String fhirId) {
        return patientRepository.existsByFhirId(fhirId);
    }
}
