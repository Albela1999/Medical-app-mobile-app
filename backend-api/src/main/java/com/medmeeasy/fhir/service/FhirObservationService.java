package com.medmeeasy.fhir.service;

import com.medmeeasy.fhir.entity.ObservationEntity;
import com.medmeeasy.fhir.entity.PatientEntity;
import com.medmeeasy.fhir.repository.ObservationRepository;
import com.medmeeasy.fhir.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Service layer for Observation FHIR resource
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class FhirObservationService {
    
    private final ObservationRepository observationRepository;
    private final PatientRepository patientRepository;
    
    /**
     * Search observations with FHIR parameters
     */
    public List<ObservationEntity> searchObservations(Map<String, String> searchParams) {
        String patientId = searchParams.get("patient");
        String category = searchParams.get("category");
        String code = searchParams.get("code");
        
        log.info("Searching observations with params: {}", searchParams);
        
        return observationRepository.searchObservations(patientId, category, code);
    }
    
    /**
     * Get observation by FHIR ID
     */
    @Transactional(readOnly = true)
    public Optional<ObservationEntity> getObservationByFhirId(String fhirId) {
        log.info("Fetching observation with FHIR ID: {}", fhirId);
        return observationRepository.findByFhirId(fhirId);
    }
    
    /**
     * Create new observation
     */
    public ObservationEntity createObservation(ObservationEntity observation) {
        log.info("Creating new observation for patient: {}", observation.getPatient().getFhirId());
        
        if (!patientRepository.existsByFhirId(observation.getPatient().getFhirId())) {
            throw new IllegalArgumentException("Patient not found");
        }
        
        return observationRepository.save(observation);
    }
    
    /**
     * Get observations by patient
     */
    @Transactional(readOnly = true)
    public List<ObservationEntity> getObservationsByPatient(String patientFhirId) {
        PatientEntity patient = patientRepository.findByFhirId(patientFhirId)
            .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return observationRepository.findByPatient(patient);
    }
    
    /**
     * Get observations by patient and category
     */
    @Transactional(readOnly = true)
    public List<ObservationEntity> getObservationsByPatientAndCategory(String patientFhirId, String category) {
        PatientEntity patient = patientRepository.findByFhirId(patientFhirId)
            .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return observationRepository.findByPatientAndCategory(patient, category);
    }
}
