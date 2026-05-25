package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.dto.DoctorResponse;
import com.medmeeasy.patientportal.exception.BusinessException;
import com.medmeeasy.patientportal.exception.DuplicateResourceException;
import com.medmeeasy.patientportal.exception.ResourceNotFoundException;
import com.medmeeasy.patientportal.model.entity.Doctor;
import com.medmeeasy.patientportal.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Service class for managing Doctor entities
 * Provides business logic for doctor management, availability, and queries
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class DoctorService {

    private final DoctorRepository doctorRepository;

    /**
     * Register a new doctor
     */
    public Doctor registerDoctor(Doctor doctor) {
        log.info("Registering new doctor with email: {}", doctor.getEmail());
        
        // Check for duplicate email
        if (doctorRepository.existsByEmail(doctor.getEmail())) {
            throw new DuplicateResourceException("Doctor", "email", doctor.getEmail());
        }
        
        // Check for duplicate phone
        if (doctor.getPhone() != null && doctorRepository.existsByPhone(doctor.getPhone())) {
            throw new DuplicateResourceException("Doctor", "phone", doctor.getPhone());
        }
        
        // Check for duplicate license number
        if (doctor.getLicenseNumber() != null && !doctor.getLicenseNumber().isEmpty()) {
            if (doctorRepository.existsByLicenseNumber(doctor.getLicenseNumber())) {
                throw new DuplicateResourceException("Doctor", "licenseNumber", doctor.getLicenseNumber());
            }
        }
        
        // Validate license expiry
        if (doctor.getLicenseValidUntil() != null && doctor.getLicenseValidUntil().isBefore(LocalDateTime.now())) {
            throw new BusinessException("Doctor license has expired", "LICENSE_EXPIRED");
        }
        
        // Set default values
        if (doctor.getIsActive() == null) {
            doctor.setIsActive(true);
        }
        if (doctor.getAcceptsOnlineBooking() == null) {
            doctor.setAcceptsOnlineBooking(true);
        }
        if (doctor.getAverageRating() == null) {
            doctor.setAverageRating(BigDecimal.ZERO);
        }
        if (doctor.getTotalReviews() == null) {
            doctor.setTotalReviews(0);
        }
        
        Doctor savedDoctor = doctorRepository.save(doctor);
        log.info("Successfully registered doctor with ID: {}", savedDoctor.getDoctorId());
        
        return savedDoctor;
    }

    /**
     * Get doctor by ID
     */
    @Transactional(readOnly = true)
    public Doctor getDoctorById(UUID doctorId) {
        return doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor", "doctorId", doctorId));
    }

    /**
     * Get doctor by email
     */
    @Transactional(readOnly = true)
    public Doctor getDoctorByEmail(String email) {
        return doctorRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor", "email", email));
    }

    /**
     * Update doctor details
     */
    public Doctor updateDoctor(UUID doctorId, Doctor doctorDetails) {
        log.info("Updating doctor with ID: {}", doctorId);
        
        Doctor existingDoctor = getDoctorById(doctorId);
        
        // Check if email is being changed and if new email already exists
        if (!existingDoctor.getEmail().equals(doctorDetails.getEmail()) &&
                doctorRepository.existsByEmail(doctorDetails.getEmail())) {
            throw new DuplicateResourceException("Doctor", "email", doctorDetails.getEmail());
        }
        
        // Update allowed fields
        existingDoctor.setFirstName(doctorDetails.getFirstName());
        existingDoctor.setLastName(doctorDetails.getLastName());
        existingDoctor.setEmail(doctorDetails.getEmail());
        existingDoctor.setPhone(doctorDetails.getPhone());
        existingDoctor.setSpecialization(doctorDetails.getSpecialization());
        existingDoctor.setQualification(doctorDetails.getQualification());
        existingDoctor.setExperienceYears(doctorDetails.getExperienceYears());
        existingDoctor.setConsultationFee(doctorDetails.getConsultationFee());
        existingDoctor.setBio(doctorDetails.getBio());
        existingDoctor.setLanguagesSpoken(doctorDetails.getLanguagesSpoken());
        existingDoctor.setAcceptsOnlineBooking(doctorDetails.getAcceptsOnlineBooking());
        existingDoctor.setProfileImageUrl(doctorDetails.getProfileImageUrl());
        
        Doctor updatedDoctor = doctorRepository.save(existingDoctor);
        log.info("Successfully updated doctor with ID: {}", doctorId);
        
        return updatedDoctor;
    }

    /**
     * Get all active doctors with pagination
     */
    @Transactional(readOnly = true)
    public Page<Doctor> getAllActiveDoctors(Pageable pageable) {
        return doctorRepository.findByIsActive(true, pageable);
    }

 @Transactional(readOnly = true)
public List<DoctorResponse> getAllDoctorsForApp() {

    List<Doctor> doctors = doctorRepository.findAll();

    System.out.println("DOCTORS FOUND: " + doctors.size());

    return doctors.stream()
            // 🔥 FILTER doctors without facility (important)
            .filter(doc -> doc.getFacility() != null)
            .map(doc -> DoctorResponse.builder()
                    .doctorId(doc.getDoctorId())
                    .firstName(doc.getFirstName())
                    .lastName(doc.getLastName())
                    .specialization(doc.getSpecialization())
                    .experienceYears(doc.getExperienceYears())
                    .consultationFee(doc.getConsultationFee())
                    .rating(doc.getAverageRating())

                    // ✅ SAFE facility mapping
                    .facilityId(doc.getFacility().getFacilityId())

                    .build()
            )
            .toList();
}

    /**
     * Search doctors by specialization
     */
    @Transactional(readOnly = true)
    public List<Doctor> searchBySpecialization(String specialization) {
        return doctorRepository.findBySpecializationContainingAndIsActive(specialization, true);
    }

    /**
     * Search doctors by name
     */
    @Transactional(readOnly = true)
    public List<Doctor> searchDoctorsByName(String firstName, String lastName) {
        return doctorRepository.findByFirstNameContainingOrLastNameContaining(
                firstName, lastName);
    }

    /**
     * Get doctors accepting new patients
     */
    @Transactional(readOnly = true)
    public List<Doctor> getDoctorsAcceptingNewPatients() {
        return doctorRepository.findByIsActiveTrueAndAcceptsOnlineBookingTrue();
    }

    /**
     * Get doctors by minimum rating
     */
    @Transactional(readOnly = true)
    public List<Doctor> getDoctorsByMinimumRating(BigDecimal minRating) {
        return doctorRepository.findByAverageRatingGreaterThanEqualAndIsActive(minRating, true);
    }

    /**
     * Get doctors by experience range
     */
    @Transactional(readOnly = true)
    public List<Doctor> getDoctorsByExperienceRange(Integer minYears, Integer maxYears) {
        return doctorRepository.findByExperienceYearsBetweenAndIsActive(minYears, maxYears, true);
    }

    /**
     * Get doctors available on a specific day
     */
    @Transactional(readOnly = true)
    public List<Doctor> getDoctorsAvailableOnDay(DayOfWeek day) {
        // Note: This method may need adjustment based on actual availability schema
        return doctorRepository.findByIsActive(true, null).getContent();
    }

    /**
     * Advanced search for doctors
     */
    @Transactional(readOnly = true)
    public List<Doctor> advancedSearch(String specialization, String city, BigDecimal maxFee, BigDecimal minRating) {
        // Note: This needs custom repository implementation
        return doctorRepository.findByIsActive(true, null).getContent();
    }

    /**
     * Update doctor rating
     */
    public void updateDoctorRating(UUID doctorId, BigDecimal newRating) {
        log.info("Updating rating for doctor ID: {}", doctorId);
        
        Doctor doctor = getDoctorById(doctorId);
        
        // Calculate new average rating
        BigDecimal currentTotal = doctor.getAverageRating().multiply(new BigDecimal(doctor.getTotalReviews()));
        BigDecimal newTotal = currentTotal.add(newRating);
        int newCount = doctor.getTotalReviews() + 1;
        BigDecimal newAverage = newTotal.divide(new BigDecimal(newCount), 2, RoundingMode.HALF_UP);
        
        doctor.setAverageRating(newAverage);
        doctor.setTotalReviews(newCount);
        
        doctorRepository.save(doctor);
        log.info("Successfully updated rating for doctor ID: {}", doctorId);
    }

    /**
     * Deactivate doctor
     */
    public void deactivateDoctor(UUID doctorId) {
        log.info("Deactivating doctor with ID: {}", doctorId);
        
        Doctor doctor = getDoctorById(doctorId);
        doctor.setIsActive(false);
        doctorRepository.save(doctor);
        
        log.info("Successfully deactivated doctor with ID: {}", doctorId);
    }

    /**
     * Reactivate doctor
     */
    public void reactivateDoctor(UUID doctorId) {
        log.info("Reactivating doctor with ID: {}", doctorId);
        
        Doctor doctor = getDoctorById(doctorId);
        
        // Check if license is still valid
        if (doctor.getLicenseValidUntil() != null && doctor.getLicenseValidUntil().isBefore(LocalDateTime.now())) {
            throw new BusinessException("Cannot reactivate doctor with expired license", "LICENSE_EXPIRED");
        }
        
        doctor.setIsActive(true);
        doctorRepository.save(doctor);
        
        log.info("Successfully reactivated doctor with ID: {}", doctorId);
    }

    /**
     * Toggle accepting new patients status
     */
    public void toggleAcceptingNewPatients(UUID doctorId) {
        log.info("Toggling accepting new patients status for doctor ID: {}", doctorId);
        
        Doctor doctor = getDoctorById(doctorId);
        doctor.setAcceptsOnlineBooking(!doctor.getAcceptsOnlineBooking());
        doctorRepository.save(doctor);
        
        log.info("Doctor ID: {} is now {} accepting new patients", 
                doctorId, doctor.getAcceptsOnlineBooking() ? "" : "not");
    }

    /**
     * Get total count of active doctors
     */
    @Transactional(readOnly = true)
    public long getActiveDoctorCount() {
        return doctorRepository.countByIsActive(true);
    }

    /**
     * Get count of doctors by specialization
     */
    @Transactional(readOnly = true)
    public long getDoctorCountBySpecialization(String specialization) {
        return doctorRepository.countBySpecializationAndIsActive(specialization, true);
    }

    /**
     * Get all active doctors for a specific facility
     */
    @Transactional(readOnly = true)
    public List<Doctor> getDoctorsByFacility(UUID facilityId) {
        log.info("Fetching doctors for facility: {}", facilityId);
        return doctorRepository.findByFacility_FacilityIdAndIsActiveTrue(facilityId);
    }

    /**
     * Get doctors by facility and specialization
     */
    @Transactional(readOnly = true)
    public List<Doctor> getDoctorsByFacilityAndSpecialization(UUID facilityId, String specialization) {
        log.info("Fetching doctors for facility: {} with specialization: {}", facilityId, specialization);
        return doctorRepository.findBySpecializationAndFacility(specialization, facilityId);
    }
}
