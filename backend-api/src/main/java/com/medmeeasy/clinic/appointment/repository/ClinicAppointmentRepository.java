package com.medmeeasy.clinic.appointment.repository;

import com.medmeeasy.clinic.appointment.entity.ClinicAppointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface ClinicAppointmentRepository
        extends JpaRepository<ClinicAppointment, UUID> {

    // 🔹 Existing (keep this)
    List<ClinicAppointment> findByClinicId(String clinicId);

    // 🔹 COUNT today's appointments (Dashboard card)
    @Query("""
        SELECT COUNT(a)
        FROM ClinicAppointment a
        WHERE a.appointmentDate = :today
    """)
    Long countTodayAppointments(@Param("today") LocalDate today);

    // 🔹 LIST today's appointments (Dashboard table)
    @Query("""
        SELECT a
        FROM ClinicAppointment a
        WHERE a.appointmentDate = :today
        ORDER BY a.appointmentTime
    """)
    List<ClinicAppointment> findTodayAppointments(@Param("today") LocalDate today);
}
