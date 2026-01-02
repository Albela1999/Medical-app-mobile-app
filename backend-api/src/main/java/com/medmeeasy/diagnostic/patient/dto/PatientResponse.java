package com.medmeeasy.diagnostic.patient.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class PatientResponse {
    private UUID patientId;
    private String patientCode;
    private String name;
    private Integer age;
    private String gender;
    private String phone;
    private LocalDate lastVisitDate;
    private Integer testsDone;
}
