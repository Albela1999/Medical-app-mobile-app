package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

/**
 * Patient Repository - Data Access Layer for Patient entity
 */
@Repository
public interface PatientRepository extends JpaRepository<Patient, UUID> {

    // Find by Email
    Optional<Patient> findByEmail(String email);

    // Find by Phone
    Optional<Patient> findByPhone(String phone);

    // Find by ABHA ID
    Optional<Patient> findByAbhaId(String abhaId);

    // Find by ABHA Address
    Optional<Patient> findByAbhaAddress(String abhaAddress);
    
    // Find by ABHA Number
    Optional<Patient> findByAbhaNumber(String abhaNumber);

    // Check if email exists
    boolean existsByEmail(String email);

    // Check if phone exists
    boolean existsByPhone(String phone);

    // Check if ABHA ID exists
    boolean existsByAbhaId(String abhaId);

    // Find active patients
    @Query("SELECT p FROM Patient p WHERE p.isActive = true")
    java.util.List<Patient> findAllActivePatients();

    // Search patients by name
    @Query("SELECT p FROM Patient p WHERE " +
           "LOWER(p.firstName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.lastName) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    java.util.List<Patient> searchByName(@Param("searchTerm") String searchTerm);
    
    // Find by full name containing (case-insensitive)
    java.util.List<Patient> findByFullNameContainingIgnoreCase(String fullName);

    // Find patients by city
    java.util.List<Patient> findByCityAndIsActiveTrue(String city);

    // Find patients by age range
    @Query("SELECT p FROM Patient p WHERE " +
           "(YEAR(CURRENT_DATE) - YEAR(p.dateOfBirth)) BETWEEN :minAge AND :maxAge " +
           "AND p.isActive = true")
    java.util.List<Patient> findByAgeRange(@Param("minAge") int minAge, @Param("maxAge") int maxAge);

    // Count active patients
    long countByIsActiveTrue();

    // Find patients with email verified
    java.util.List<Patient> findByEmailVerifiedTrue();

    // Find patients with phone verified
    java.util.List<Patient> findByPhoneVerifiedTrue();
    
    // Find by active status with pagination
    org.springframework.data.domain.Page<Patient> findByIsActive(Boolean isActive, org.springframework.data.domain.Pageable pageable);
    
    // Search by first or last name
    java.util.List<Patient> findByFirstNameContainingOrLastNameContaining(String firstName, String lastName);
    
    // Find by blood group
    java.util.List<Patient> findByBloodGroup(com.medmeeasy.patientportal.model.enums.BloodGroup bloodGroup);
}
