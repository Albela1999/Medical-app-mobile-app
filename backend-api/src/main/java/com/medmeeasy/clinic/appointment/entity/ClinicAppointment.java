package com.medmeeasy.clinic.appointment.entity;

import jakarta.persistence.*;
import lombok.*;

import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

@Entity
@Table(name = "clinic_appointments")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClinicAppointment {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "appointment_id")
    private UUID appointmentId;

    // ✅ KEEP STRING
    @Column(name = "clinic_id")
    private String clinicId;

    // ✅ FIXED
    @Column(name = "patient_id", nullable = false)
    private String patientId;

    // ✅ FIXED
    @Column(name = "doctor_id", nullable = false)
    private String doctorId;

    @Column(name = "appointment_date", nullable = false)
    private LocalDate appointmentDate;

    @Column(name = "appointment_time", nullable = false)
    private LocalTime appointmentTime;

    @Column(name = "appointment_status")
    private String appointmentStatus;

    @Column(name = "department")
    private String department;

    @Column(name = "slot")
    private String slot;

    @Column(name = "payment_mode")
    private String paymentMode;

    @Column(name = "fees")
    private Double fees;

    @Column(name = "created_at")
    private Timestamp createdAt;

    @Column(name = "updated_at")
    private Timestamp updatedAt;

    @PrePersist
    public void onCreate() {
        Timestamp now = new Timestamp(System.currentTimeMillis());
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    public void onUpdate() {
        this.updatedAt = new Timestamp(System.currentTimeMillis());
    }
}