package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.exception.BusinessException;
import com.medmeeasy.patientportal.exception.DuplicateResourceException;
import com.medmeeasy.patientportal.exception.ResourceNotFoundException;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.model.enums.BloodGroup;
import com.medmeeasy.patientportal.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import java.util.UUID;

/**
 * Service class for managing Patient entities
 * Provides business logic for patient registration, updates, and queries
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class PatientService {

    private final PatientRepository patientRepository;
    private final EmailVerificationService emailVerificationService;
    
    @Value("${app.email.verification.skip-on-registration:true}")
    private boolean skipEmailVerification;

    /**
     * Register a new patient
     */
    public Patient registerPatient(Patient patient) {
        log.info("Registering new patient with email: {}", patient.getEmail());
        
        // Check for duplicate email
        if (patientRepository.existsByEmail(patient.getEmail())) {
            throw new DuplicateResourceException("Patient", "email", patient.getEmail());
        }
        
        // Check for duplicate phone
        if (patientRepository.existsByPhone(patient.getPhone())) {
            throw new DuplicateResourceException("Patient", "phone", patient.getPhone());
        }
        
        // Check for duplicate ABHA ID if provided
        if (patient.getAbhaId() != null && !patient.getAbhaId().isEmpty()) {
            if (patientRepository.existsByAbhaId(patient.getAbhaId())) {
                throw new DuplicateResourceException("Patient", "abhaId", patient.getAbhaId());
            }
        }
        
        // Validate age (must be 18+ for registration without guardian)
        if (patient.getDateOfBirth() != null) {
            int age = Period.between(patient.getDateOfBirth(), LocalDate.now()).getYears();
            if (age < 18 && (patient.getEmergencyContactName() == null || patient.getEmergencyContactName().isEmpty())) {
                throw new BusinessException("Patients under 18 must have an emergency contact", "MINOR_NO_GUARDIAN");
            }
        }
        
        // Set default values
        if (patient.getIsActive() == null) {
            patient.setIsActive(true);
        }
        if (patient.getEmailVerified() == null) {
            // Skip email verification if configured
            patient.setEmailVerified(skipEmailVerification);
        }
        if (patient.getPhoneVerified() == null) {
            patient.setPhoneVerified(false);
        }
        
        Patient savedPatient = patientRepository.save(patient);
        log.info("Successfully registered patient with ID: {}", savedPatient.getPatientId());
        
        // Send verification email only if not skipping
        if (!skipEmailVerification) {
            try {
                emailVerificationService.sendVerificationEmail(savedPatient);
                log.info("Verification email sent to: {}", savedPatient.getEmail());
            } catch (Exception e) {
                log.error("Failed to send verification email, but registration successful", e);
                // Don't fail registration if email fails - user can request resend
            }
        } else {
            log.info("Email verification skipped for patient: {}", savedPatient.getEmail());
        }
        
        return savedPatient;
    }

    /**
     * Get patient by ID
     */
    @Transactional(readOnly = true)
    public Patient getPatientById(UUID patientId) {
        return patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient", "patientId", patientId));
    }

    /**
     * Get patient by email
     */
    @Transactional(readOnly = true)
    public Patient getPatientByEmail(String email) {
        return patientRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Patient", "email", email));
    }

    /**
     * Get patient by phone number
     */
    @Transactional(readOnly = true)
    public Patient getPatientByPhoneNumber(String phoneNumber) {
        return patientRepository.findByPhone(phoneNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Patient", "phone", phoneNumber));
    }

    /**
     * Get patient by ABHA ID
     */
    @Transactional(readOnly = true)
    public Patient getPatientByAbhaId(String abhaId) {
        return patientRepository.findByAbhaId(abhaId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient", "abhaId", abhaId));
    }

    /**
     * Update patient details
     */
    public Patient updatePatient(UUID patientId, Patient patientDetails) {
        log.info("Updating patient with ID: {}", patientId);
        
        Patient existingPatient = getPatientById(patientId);
        
        // Check if email is being changed and if new email already exists
        if (!existingPatient.getEmail().equals(patientDetails.getEmail()) &&
                patientRepository.existsByEmail(patientDetails.getEmail())) {
            throw new DuplicateResourceException("Patient", "email", patientDetails.getEmail());
        }
        
        // Check if phone is being changed and if new phone already exists
        if (!existingPatient.getPhone().equals(patientDetails.getPhone()) &&
                patientRepository.existsByPhone(patientDetails.getPhone())) {
            throw new DuplicateResourceException("Patient", "phone", patientDetails.getPhone());
        }
        
        // Update allowed fields
        existingPatient.setFirstName(patientDetails.getFirstName());
        existingPatient.setLastName(patientDetails.getLastName());
        existingPatient.setEmail(patientDetails.getEmail());
        existingPatient.setPhone(patientDetails.getPhone());
        existingPatient.setDateOfBirth(patientDetails.getDateOfBirth());
        existingPatient.setGender(patientDetails.getGender());
        existingPatient.setBloodGroup(patientDetails.getBloodGroup());
        existingPatient.setAddressLine1(patientDetails.getAddressLine1());
        existingPatient.setAddressLine2(patientDetails.getAddressLine2());
        existingPatient.setCity(patientDetails.getCity());
        existingPatient.setState(patientDetails.getState());
        existingPatient.setPincode(patientDetails.getPincode());
        existingPatient.setEmergencyContactName(patientDetails.getEmergencyContactName());
        existingPatient.setEmergencyContactPhone(patientDetails.getEmergencyContactPhone());
        existingPatient.setEmergencyContactRelation(patientDetails.getEmergencyContactRelation());
        existingPatient.setInsuranceProvider(patientDetails.getInsuranceProvider());
        existingPatient.setInsuranceId(patientDetails.getInsuranceId());
        existingPatient.setProfileImageUrl(patientDetails.getProfileImageUrl());
        
        Patient updatedPatient = patientRepository.save(existingPatient);
        log.info("Successfully updated patient with ID: {}", patientId);
        
        return updatedPatient;
    }

    /**
     * Deactivate patient account
     */
    public void deactivatePatient(UUID patientId) {
        log.info("Deactivating patient with ID: {}", patientId);
        
        Patient patient = getPatientById(patientId);
        patient.setIsActive(false);
        patientRepository.save(patient);
        
        log.info("Successfully deactivated patient with ID: {}", patientId);
    }

    /**
     * Reactivate patient account
     */
    public void reactivatePatient(UUID patientId) {
        log.info("Reactivating patient with ID: {}", patientId);
        
        Patient patient = getPatientById(patientId);
        patient.setIsActive(true);
        patientRepository.save(patient);
        
        log.info("Successfully reactivated patient with ID: {}", patientId);
    }

    /**
     * Get all active patients with pagination
     */
    @Transactional(readOnly = true)
    public Page<Patient> getAllActivePatients(Pageable pageable) {
        return patientRepository.findByIsActive(true, pageable);
    }

    /**
     * Search patients by name
     */
    @Transactional(readOnly = true)
    public List<Patient> searchPatientsByName(String firstName, String lastName) {
        return patientRepository.findByFirstNameContainingOrLastNameContaining(
                firstName, lastName);
    }

    /**
     * Get patients by city
     */
    @Transactional(readOnly = true)
    public List<Patient> getPatientsByCity(String city) {
        return patientRepository.findByCityAndIsActiveTrue(city);
    }

    /**
     * Get patients by age range
     */
    @Transactional(readOnly = true)
    public List<Patient> getPatientsByAgeRange(int minAge, int maxAge) {
        return patientRepository.findByAgeRange(minAge, maxAge);
    }

    /**
     * Get patients by blood group
     */
    @Transactional(readOnly = true)
    public List<Patient> getPatientsByBloodGroup(BloodGroup bloodGroup) {
        return patientRepository.findByBloodGroup(bloodGroup);
    }

    /**
     * Verify patient email
     */
    public void verifyEmail(UUID patientId) {
        log.info("Verifying email for patient ID: {}", patientId);
        
        Patient patient = getPatientById(patientId);
        patient.setEmailVerified(true);
        patientRepository.save(patient);
        
        log.info("Successfully verified email for patient ID: {}", patientId);
    }

    /**
     * Verify patient phone
     */
    public void verifyPhone(UUID patientId) {
        log.info("Verifying phone for patient ID: {}", patientId);
        
        Patient patient = getPatientById(patientId);
        patient.setPhoneVerified(true);
        patientRepository.save(patient);
        
        log.info("Successfully verified phone for patient ID: {}", patientId);
    }

    /**
     * Get total count of active patients
     */
    @Transactional(readOnly = true)
    public long getActivePatientCount() {
        return patientRepository.countByIsActiveTrue();
    }

    /**
     * Check if email exists
     */
    @Transactional(readOnly = true)
    public boolean emailExists(String email) {
        return patientRepository.existsByEmail(email);
    }

    /**
     * Check if phone exists
     */
    @Transactional(readOnly = true)
    public boolean phoneExists(String phoneNumber) {
        return patientRepository.existsByPhone(phoneNumber);
    }
}
