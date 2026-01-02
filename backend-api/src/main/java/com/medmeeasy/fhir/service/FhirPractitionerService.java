package com.medmeeasy.fhir.service;

import com.medmeeasy.fhir.entity.PractitionerEntity;
import com.medmeeasy.fhir.repository.PractitionerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Service layer for Practitioner FHIR resource
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class FhirPractitionerService {
    
    private final PractitionerRepository practitionerRepository;
    
    /**
     * Search practitioners with FHIR parameters
     */
    public List<PractitionerEntity> searchPractitioners(Map<String, String> searchParams) {
        String name = searchParams.get("name");
        String family = searchParams.get("family");
        String given = searchParams.get("given");
        String specialty = searchParams.get("specialty");
        
        log.info("Searching practitioners with params: {}", searchParams);
        
        // Name search
        if (name != null && !name.isEmpty()) {
            return practitionerRepository.searchByName(name);
        }
        
        // Family name search
        if (family != null && !family.isEmpty()) {
            return practitionerRepository.findByFamilyNameContainingIgnoreCase(family);
        }
        
        // Specialty search
        if (specialty != null && !specialty.isEmpty()) {
            return practitionerRepository.findBySpecialty(specialty);
        }
        
        // Default: return all active practitioners
        return practitionerRepository.findByActiveTrue();
    }
    
    /**
     * Get practitioner by FHIR ID
     */
    @Transactional(readOnly = true)
    public Optional<PractitionerEntity> getPractitionerByFhirId(String fhirId) {
        log.info("Fetching practitioner with FHIR ID: {}", fhirId);
        return practitionerRepository.findByFhirId(fhirId);
    }
    
    /**
     * Create new practitioner
     */
    public PractitionerEntity createPractitioner(PractitionerEntity practitioner) {
        log.info("Creating new practitioner: {} {}", practitioner.getGivenName(), practitioner.getFamilyName());
        
        if (practitioner.getLicenseNumber() != null && 
            practitionerRepository.existsByLicenseNumber(practitioner.getLicenseNumber())) {
            throw new IllegalArgumentException("Practitioner with license number already exists");
        }
        
        return practitionerRepository.save(practitioner);
    }
    
    /**
     * Update existing practitioner
     */
    public PractitionerEntity updatePractitioner(String fhirId, PractitionerEntity updatedPractitioner) {
        log.info("Updating practitioner with FHIR ID: {}", fhirId);
        
        PractitionerEntity existing = practitionerRepository.findByFhirId(fhirId)
            .orElseThrow(() -> new IllegalArgumentException("Practitioner not found: " + fhirId));
        
        existing.setFamilyName(updatedPractitioner.getFamilyName());
        existing.setGivenName(updatedPractitioner.getGivenName());
        existing.setPrefix(updatedPractitioner.getPrefix());
        existing.setPhoneNumber(updatedPractitioner.getPhoneNumber());
        existing.setEmail(updatedPractitioner.getEmail());
        existing.setSpecialties(updatedPractitioner.getSpecialties());
        existing.setQualifications(updatedPractitioner.getQualifications());
        existing.setDepartment(updatedPractitioner.getDepartment());
        existing.setActive(updatedPractitioner.getActive());
        
        return practitionerRepository.save(existing);
    }
    
    /**
     * Get all active practitioners
     */
    @Transactional(readOnly = true)
    public List<PractitionerEntity> getAllActivePractitioners() {
        return practitionerRepository.findByActiveTrue();
    }
}
