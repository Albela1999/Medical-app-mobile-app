package com.medmeeasy.fhir.repository;

import com.medmeeasy.fhir.entity.ObservationEntity;
import com.medmeeasy.fhir.entity.PatientEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository for Observation Entity
 */
@Repository
public interface ObservationRepository extends JpaRepository<ObservationEntity, Long> {
    
    Optional<ObservationEntity> findByFhirId(String fhirId);
    
    List<ObservationEntity> findByPatient(PatientEntity patient);
    
    List<ObservationEntity> findByPatientAndCategory(PatientEntity patient, String category);
    
    List<ObservationEntity> findByPatientAndCode(PatientEntity patient, String code);
    
    @Query("SELECT o FROM ObservationEntity o WHERE " +
           "o.patient = :patient AND " +
           "o.effectiveDateTime >= :startDate AND o.effectiveDateTime < :endDate")
    List<ObservationEntity> findByPatientAndDateRange(
        @Param("patient") PatientEntity patient,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
    
    @Query("SELECT o FROM ObservationEntity o WHERE " +
           "(:patientId IS NULL OR o.patient.fhirId = :patientId) AND " +
           "(:category IS NULL OR o.category = :category) AND " +
           "(:code IS NULL OR o.code = :code)")
    List<ObservationEntity> searchObservations(
        @Param("patientId") String patientId,
        @Param("category") String category,
        @Param("code") String code
    );
    
    List<ObservationEntity> findByStatus(ObservationEntity.ObservationStatus status);
    
    boolean existsByFhirId(String fhirId);
}
