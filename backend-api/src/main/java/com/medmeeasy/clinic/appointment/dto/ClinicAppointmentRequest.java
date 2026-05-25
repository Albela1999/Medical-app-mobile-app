package com.medmeeasy.clinic.appointment.dto;

import lombok.Data;

@Data
public class ClinicAppointmentRequest {

    private String clinicId;
    private String patientId;
    private String doctorId;

    private String patientName;
    private String doctorName;

    private String appointmentDate;
    private String appointmentTime;

    private String appointmentStatus;
    private String department;
    private String slot;
    private String paymentMode;
    private Double fees;
}