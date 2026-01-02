package com.medmeeasy.clinic.appointment.dto;

import lombok.Data;

@Data
public class ClinicAppointmentRequest {

    // Strings for dev flexibility
    private String clinicId;
    private String patientId;
    private String doctorId;

    private String patientName;
    private String doctorName;

    // Expecting ISO date/time strings from frontend
    private String appointmentDate;  // "2025-12-01"
    private String appointmentTime;  // "10:00"

    private String appointmentStatus;
    private String department;
    private String slot;
    private String paymentMode;
    private Double fees;
}
