package com.medmeeasy.clinic.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalTime;

@Data
@AllArgsConstructor
public class TodayAppointmentDTO {

    private String patientId;
    private String doctorId;
    private LocalTime time;
    private String status;
    private String department;
}
