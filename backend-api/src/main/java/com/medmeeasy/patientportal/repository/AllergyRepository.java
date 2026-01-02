package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.Allergy;
import com.medmeeasy.patientportal.model.enums.Severity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

/**
 * Allergy Repository - Data Access Layer for Allergy entity
 */
@Repository
public interface AllergyRepository extends JpaRepository<Allergy, UUID> {

    // Find by patient
    List<Allergy> findByPatient_PatientIdOrderByOnsetDateDesc(UUID patientId);

    // Find active allergies
    @Query("SELECT a FROM Allergy a WHERE a.patient.patientId = :patientId " +
           "AND a.isActive = true " +
           "ORDER BY a.severity DESC, a.onsetDate DESC")
    List<Allergy> findActiveAllergiesByPatient(@Param("patientId") UUID patientId);

    // Find severe allergies
    @Query("SELECT a FROM Allergy a WHERE a.patient.patientId = :patientId " +
           "AND a.severity IN ('SEVERE', 'CRITICAL') " +
           "AND a.isActive = true " +
           "ORDER BY a.severity DESC")
    List<Allergy> findSevereAllergiesByPatient(@Param("patientId") UUID patientId);

    // Find by allergen type
    List<Allergy> findByPatient_PatientIdAndAllergenTypeAndIsActiveTrueOrderBySeverityDesc(
            UUID patientId, String allergenType);

    // Find drug allergies
    @Query("SELECT a FROM Allergy a WHERE a.patient.patientId = :patientId " +
           "AND LOWER(a.allergenType) IN ('drug', 'medication') " +
           "AND a.isActive = true " +
           "ORDER BY a.severity DESC")
    List<Allergy> findDrugAllergiesByPatient(@Param("patientId") UUID patientId);

    // Find food allergies
    @Query("SELECT a FROM Allergy a WHERE a.patient.patientId = :patientId " +
           "AND LOWER(a.allergenType) = 'food' " +
           "AND a.isActive = true " +
           "ORDER BY a.severity DESC")
    List<Allergy> findFoodAllergiesByPatient(@Param("patientId") UUID patientId);

    // Search by allergen name
    @Query("SELECT a FROM Allergy a WHERE a.patient.patientId = :patientId " +
           "AND LOWER(a.allergenName) LIKE LOWER(CONCAT('%', :allergenName, '%')) " +
           "AND a.isActive = true")
    List<Allergy> searchByAllergenName(@Param("patientId") UUID patientId,
                                      @Param("allergenName") String allergenName);

    // Find allergies requiring EpiPen
    @Query("SELECT a FROM Allergy a WHERE a.patient.patientId = :patientId " +
           "AND a.requiresEpiPen = true " +
           "AND a.isActive = true")
    List<Allergy> findAllergiesRequiringEpiPen(@Param("patientId") UUID patientId);

    // Count active allergies
    long countByPatient_PatientIdAndIsActiveTrue(UUID patientId);

    // Count severe allergies
    long countByPatient_PatientIdAndSeverityAndIsActiveTrue(UUID patientId, Severity severity);
}
