package com.medmeeasy.fhir.repository;

import com.medmeeasy.fhir.entity.AppointmentEntity;
import com.medmeeasy.fhir.entity.PatientEntity;
import com.medmeeasy.fhir.entity.PractitionerEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository for Appointment Entity
 */
@Repository
public interface AppointmentRepository extends JpaRepository<AppointmentEntity, Long> {
    
    Optional<AppointmentEntity> findByFhirId(String fhirId);
    
    List<AppointmentEntity> findByPatient(PatientEntity patient);
    
    List<AppointmentEntity> findByPractitioner(PractitionerEntity practitioner);
    
    List<AppointmentEntity> findByStatus(AppointmentEntity.AppointmentStatus status);
    
    @Query("SELECT a FROM AppointmentEntity a WHERE " +
           "a.appointmentDateTime >= :startDate AND a.appointmentDateTime < :endDate")
    List<AppointmentEntity> findByDateRange(
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
    
    @Query("SELECT a FROM AppointmentEntity a WHERE " +
           "a.patient = :patient AND " +
           "a.appointmentDateTime >= :startDate AND a.appointmentDateTime < :endDate")
    List<AppointmentEntity> findByPatientAndDateRange(
        @Param("patient") PatientEntity patient,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
    
    @Query("SELECT a FROM AppointmentEntity a WHERE " +
           "a.practitioner = :practitioner AND " +
           "a.appointmentDateTime >= :startDate AND a.appointmentDateTime < :endDate")
    List<AppointmentEntity> findByPractitionerAndDateRange(
        @Param("practitioner") PractitionerEntity practitioner,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
    
    @Query("SELECT a FROM AppointmentEntity a WHERE " +
           "(:patientId IS NULL OR a.patient.fhirId = :patientId) AND " +
           "(:practitionerId IS NULL OR a.practitioner.fhirId = :practitionerId) AND " +
           "(:status IS NULL OR a.status = :status) AND " +
           "(:startDate IS NULL OR a.appointmentDateTime >= :startDate)")
    List<AppointmentEntity> searchAppointments(
        @Param("patientId") String patientId,
        @Param("practitionerId") String practitionerId,
        @Param("status") AppointmentEntity.AppointmentStatus status,
        @Param("startDate") LocalDateTime startDate
    );
    
    boolean existsByFhirId(String fhirId);
}
