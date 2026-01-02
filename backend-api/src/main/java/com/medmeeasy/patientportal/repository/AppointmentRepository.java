package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.Appointment;
import com.medmeeasy.patientportal.model.enums.AppointmentStatus;
import com.medmeeasy.patientportal.model.enums.AppointmentType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Appointment Repository - Data Access Layer for Appointment entity
 */
@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {

    // Find by patient
    List<Appointment> findByPatient_PatientIdOrderByAppointmentDateDescAppointmentTimeDesc(UUID patientId);

    // Find by doctor
    List<Appointment> findByDoctor_DoctorIdOrderByAppointmentDateDescAppointmentTimeDesc(UUID doctorId);

    // Find by facility
    List<Appointment> findByFacility_FacilityIdOrderByAppointmentDateDescAppointmentTimeDesc(UUID facilityId);

    // Find by status
    List<Appointment> findByStatusOrderByAppointmentDateDescAppointmentTimeDesc(AppointmentStatus status);

    // Find patient's upcoming appointments
    @Query("SELECT a FROM Appointment a WHERE a.patient.patientId = :patientId " +
           "AND a.appointmentDate >= CURRENT_DATE " +
           "AND a.status IN ('SCHEDULED', 'CONFIRMED') " +
           "ORDER BY a.appointmentDate ASC, a.appointmentTime ASC")
    List<Appointment> findUpcomingAppointmentsByPatient(@Param("patientId") UUID patientId);

    // Find patient's past appointments
    @Query("SELECT a FROM Appointment a WHERE a.patient.patientId = :patientId " +
           "AND (a.appointmentDate < CURRENT_DATE OR a.status IN ('COMPLETED', 'CANCELLED', 'NO_SHOW')) " +
           "ORDER BY a.appointmentDate DESC, a.appointmentTime DESC")
    List<Appointment> findPastAppointmentsByPatient(@Param("patientId") UUID patientId);

    // Find today's appointments by doctor
    @Query("SELECT a FROM Appointment a WHERE a.doctor.doctorId = :doctorId " +
           "AND a.appointmentDate = CURRENT_DATE " +
           "AND a.status NOT IN ('CANCELLED', 'NO_SHOW') " +
           "ORDER BY a.appointmentTime ASC")
    List<Appointment> findTodaysAppointmentsByDoctor(@Param("doctorId") UUID doctorId);

    // Find appointments by date range
    @Query("SELECT a FROM Appointment a WHERE a.patient.patientId = :patientId " +
           "AND a.appointmentDate BETWEEN :startDate AND :endDate " +
           "ORDER BY a.appointmentDate ASC, a.appointmentTime ASC")
    List<Appointment> findByPatientAndDateRange(@Param("patientId") UUID patientId,
                                                @Param("startDate") LocalDate startDate,
                                                @Param("endDate") LocalDate endDate);

    // Check for conflicting appointments (same doctor, date, time)
    @Query("SELECT COUNT(a) > 0 FROM Appointment a WHERE a.doctor.doctorId = :doctorId " +
           "AND a.appointmentDate = :date " +
           "AND a.appointmentTime = :time " +
           "AND a.status NOT IN ('CANCELLED', 'NO_SHOW') " +
           "AND (:excludeId IS NULL OR a.appointmentId != :excludeId)")
    boolean hasConflictingAppointment(@Param("doctorId") UUID doctorId,
                                     @Param("date") LocalDate date,
                                     @Param("time") java.time.LocalTime time,
                                     @Param("excludeId") UUID excludeAppointmentId);

    // Find appointments requiring reminder
    @Query("SELECT a FROM Appointment a WHERE a.reminderSent = false " +
           "AND a.appointmentDate = :date " +
           "AND a.status IN ('SCHEDULED', 'CONFIRMED')")
    List<Appointment> findAppointmentsRequiringReminder(@Param("date") LocalDate date);

    // Count appointments by status for a patient
    @Query("SELECT COUNT(a) FROM Appointment a WHERE a.patient.patientId = :patientId " +
           "AND a.status = :status")
    long countByPatientAndStatus(@Param("patientId") UUID patientId,
                                 @Param("status") AppointmentStatus status);

    // Find appointments by type
    List<Appointment> findByAppointmentTypeAndStatusNot(AppointmentType type, AppointmentStatus status);

    // Get appointment statistics for doctor
    @Query("SELECT a.status, COUNT(a) FROM Appointment a " +
           "WHERE a.doctor.doctorId = :doctorId " +
           "AND a.appointmentDate BETWEEN :startDate AND :endDate " +
           "GROUP BY a.status")
    List<Object[]> getAppointmentStatisticsByDoctor(@Param("doctorId") UUID doctorId,
                                                    @Param("startDate") LocalDate startDate,
                                                    @Param("endDate") LocalDate endDate);

    // Find appointments needing follow-up
    @Query("SELECT a FROM Appointment a WHERE a.followUpRequired = true " +
           "AND a.status = 'COMPLETED' " +
           "AND (a.followUpDate IS NULL OR a.followUpDate <= CURRENT_DATE)")
    List<Appointment> findAppointmentsNeedingFollowUp();

    // Search appointments
    @Query("SELECT a FROM Appointment a WHERE " +
           "(:patientId IS NULL OR a.patient.patientId = :patientId) " +
           "AND (:doctorId IS NULL OR a.doctor.doctorId = :doctorId) " +
           "AND (:facilityId IS NULL OR a.facility.facilityId = :facilityId) " +
           "AND (:status IS NULL OR a.status = :status) " +
           "AND (:startDate IS NULL OR a.appointmentDate >= :startDate) " +
           "AND (:endDate IS NULL OR a.appointmentDate <= :endDate) " +
           "ORDER BY a.appointmentDate DESC, a.appointmentTime DESC")
    List<Appointment> searchAppointments(@Param("patientId") UUID patientId,
                                        @Param("doctorId") UUID doctorId,
                                        @Param("facilityId") UUID facilityId,
                                        @Param("status") AppointmentStatus status,
                                        @Param("startDate") LocalDate startDate,
                                        @Param("endDate") LocalDate endDate);

    // Count total appointments
    long count();

    // Count appointments by date
    long countByAppointmentDate(LocalDate date);

    // Find available slots for a doctor on a specific date
    @Query("SELECT a.appointmentTime FROM Appointment a WHERE a.doctor.doctorId = :doctorId " +
           "AND a.appointmentDate = :date " +
           "AND a.status NOT IN ('CANCELLED', 'NO_SHOW')")
    List<java.time.LocalTime> findBookedSlotsByDoctorAndDate(@Param("doctorId") UUID doctorId,
                                                             @Param("date") LocalDate date);
    
    // Additional methods for service layer
    List<Appointment> findByDoctorDoctorIdAndAppointmentDateAndAppointmentTime(UUID doctorId, LocalDate date, java.time.LocalTime time);
    List<Appointment> findByDoctorDoctorIdAndAppointmentDate(UUID doctorId, LocalDate date);
    org.springframework.data.domain.Page<Appointment> findByPatientPatientId(UUID patientId, org.springframework.data.domain.Pageable pageable);
    org.springframework.data.domain.Page<Appointment> findByDoctorDoctorId(UUID doctorId, org.springframework.data.domain.Pageable pageable);
    List<Appointment> findByStatus(AppointmentStatus status);
    List<Appointment> findByPatientPatientIdAndAppointmentDateGreaterThanEqual(UUID patientId, LocalDate date);
    List<Appointment> findByAppointmentDateBetween(LocalDate startDate, LocalDate endDate);
    long countByDoctorDoctorIdAndStatus(UUID doctorId, AppointmentStatus status);
    List<Appointment> findByAppointmentDateAndStatus(LocalDate date, AppointmentStatus status);
}
