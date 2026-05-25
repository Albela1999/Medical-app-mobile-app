package com.medmeeasy.clinic.appointment.repository;

import com.medmeeasy.clinic.appointment.entity.ClinicAppointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public interface ClinicAppointmentRepository
        extends JpaRepository<ClinicAppointment, UUID> {

    // ✅ BY CLINIC
    List<ClinicAppointment> findByClinicId(String clinicId);

    // ✅ BY PATIENT
    List<ClinicAppointment> findByPatientId(String patientId);

    // ✅ COUNT TODAY
    @Query("""
        SELECT COUNT(a)
        FROM ClinicAppointment a
        WHERE a.appointmentDate = :today
    """)
    Long countTodayAppointments(@Param("today") LocalDate today);

    // ✅ LIST TODAY
    @Query("""
        SELECT a
        FROM ClinicAppointment a
        WHERE a.appointmentDate = :today
        ORDER BY a.appointmentTime
    """)
    List<ClinicAppointment> findTodayAppointments(
            @Param("today") LocalDate today
    );

    // ✅ GET BY DOCTOR + DATE
    List<ClinicAppointment> findByDoctorIdAndAppointmentDate(
            String doctorId,
            LocalDate appointmentDate
    );

    // ✅ ORDERED
    List<ClinicAppointment> findByDoctorIdAndAppointmentDateOrderByAppointmentTime(
            String doctorId,
            LocalDate appointmentDate
    );

    // ✅ SLOT CHECK
    boolean existsByDoctorIdAndAppointmentDateAndAppointmentTime(
            String doctorId,
            LocalDate appointmentDate,
            LocalTime appointmentTime
    );
}