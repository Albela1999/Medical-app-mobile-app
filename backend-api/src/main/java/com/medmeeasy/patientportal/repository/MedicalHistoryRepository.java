package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.MedicalHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

/**
 * MedicalHistory Repository - Data Access Layer for MedicalHistory entity
 */
@Repository
public interface MedicalHistoryRepository extends JpaRepository<MedicalHistory, UUID> {

    // Find by patient
    List<MedicalHistory> findByPatient_PatientIdOrderByDiagnosedDateDesc(UUID patientId);

    // Find active medical history
    @Query("SELECT mh FROM MedicalHistory mh WHERE mh.patient.patientId = :patientId " +
           "AND mh.isActive = true " +
           "ORDER BY mh.diagnosedDate DESC")
    List<MedicalHistory> findActiveHistoryByPatient(@Param("patientId") UUID patientId);

    // Find chronic conditions
    @Query("SELECT mh FROM MedicalHistory mh WHERE mh.patient.patientId = :patientId " +
           "AND mh.isChronic = true " +
           "AND mh.isActive = true " +
           "ORDER BY mh.diagnosedDate DESC")
    List<MedicalHistory> findChronicConditionsByPatient(@Param("patientId") UUID patientId);

    // Find by condition name
    @Query("SELECT mh FROM MedicalHistory mh WHERE mh.patient.patientId = :patientId " +
           "AND LOWER(mh.conditionName) LIKE LOWER(CONCAT('%', :conditionName, '%')) " +
           "ORDER BY mh.diagnosedDate DESC")
    List<MedicalHistory> findByConditionName(@Param("patientId") UUID patientId,
                                             @Param("conditionName") String conditionName);

    // Find by category
    List<MedicalHistory> findByPatient_PatientIdAndConditionCategoryOrderByDiagnosedDateDesc(
            UUID patientId, String category);

    // Find by ICD-10 code
    List<MedicalHistory> findByPatient_PatientIdAndIcd10CodeOrderByDiagnosedDateDesc(
            UUID patientId, String icd10Code);

    // Find resolved conditions
    @Query("SELECT mh FROM MedicalHistory mh WHERE mh.patient.patientId = :patientId " +
           "AND mh.resolvedDate IS NOT NULL " +
           "ORDER BY mh.resolvedDate DESC")
    List<MedicalHistory> findResolvedConditionsByPatient(@Param("patientId") UUID patientId);

    // Count active conditions
    long countByPatient_PatientIdAndIsActiveTrue(UUID patientId);

    // Count chronic conditions
    long countByPatient_PatientIdAndIsChronicTrueAndIsActiveTrue(UUID patientId);
}
