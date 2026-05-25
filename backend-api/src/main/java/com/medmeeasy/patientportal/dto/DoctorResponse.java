package com.medmeeasy.patientportal.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
public class DoctorResponse {

    private UUID doctorId;
    private String firstName;
    private String lastName;
    private String specialization;
    private Integer experienceYears;
    private BigDecimal consultationFee;
    private BigDecimal rating;

    // 🔥 MOST IMPORTANT
    private UUID facilityId;
}