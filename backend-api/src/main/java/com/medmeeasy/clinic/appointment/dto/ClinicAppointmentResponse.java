package com.medmeeasy.clinic.appointment.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
public class ClinicAppointmentResponse {

    private String appointmentId;
    private String clinicId;
    private String patientId;
    private String doctorId;

    // ✅ NEW FIELDS
    private String doctorName;
    private Integer queuePosition;
    private Integer totalInQueue;
    private Integer estimatedWait;

    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    private String appointmentStatus;
    private String department;
    private String slot;
    private String paymentMode;
    private Double fees;
}