package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.Medication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

/**
 * Medication Repository - Data Access Layer for Medication entity
 */
@Repository
public interface MedicationRepository extends JpaRepository<Medication, UUID> {

    // Find by patient
    List<Medication> findByPatient_PatientIdOrderByStartDateDesc(UUID patientId);

    // Find current medications
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND m.isCurrent = true " +
           "AND m.isActive = true " +
           "ORDER BY m.startDate DESC")
    List<Medication> findCurrentMedicationsByPatient(@Param("patientId") UUID patientId);

    // Find long-term medications
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND m.isLongTerm = true " +
           "AND m.isActive = true " +
           "ORDER BY m.startDate DESC")
    List<Medication> findLongTermMedicationsByPatient(@Param("patientId") UUID patientId);

    // Find medications needing refill
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND m.isCurrent = true " +
           "AND m.nextRefillDue <= :date " +
           "AND m.refillsRemaining > 0")
    List<Medication> findMedicationsNeedingRefill(@Param("patientId") UUID patientId,
                                                  @Param("date") LocalDate date);

    // Search by medication name
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND (LOWER(m.medicationName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(m.genericName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(m.brandName) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) " +
           "AND m.isActive = true")
    List<Medication> searchMedications(@Param("patientId") UUID patientId,
                                      @Param("searchTerm") String searchTerm);

    // Find by prescribed doctor
    List<Medication> findByPatient_PatientIdAndPrescribedByOrderByStartDateDesc(
            UUID patientId, UUID doctorId);

    // Find discontinued medications
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND m.discontinuedDate IS NOT NULL " +
           "ORDER BY m.discontinuedDate DESC")
    List<Medication> findDiscontinuedMedicationsByPatient(@Param("patientId") UUID patientId);

    // Find medications by date range
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND m.startDate BETWEEN :startDate AND :endDate " +
           "ORDER BY m.startDate DESC")
    List<Medication> findByPatientAndDateRange(@Param("patientId") UUID patientId,
                                               @Param("startDate") LocalDate startDate,
                                               @Param("endDate") LocalDate endDate);

    // Count current medications
    long countByPatient_PatientIdAndIsCurrentTrueAndIsActiveTrue(UUID patientId);

    // Find expired medications
    @Query("SELECT m FROM Medication m WHERE m.patient.patientId = :patientId " +
           "AND m.endDate < CURRENT_DATE " +
           "AND m.isCurrent = true")
    List<Medication> findExpiredMedicationsByPatient(@Param("patientId") UUID patientId);
}
