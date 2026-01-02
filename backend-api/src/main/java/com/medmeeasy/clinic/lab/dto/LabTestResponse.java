package com.medmeeasy.clinic.lab.dto;

import lombok.Builder;
import lombok.Data;
import java.time.Instant;

@Data
@Builder
public class LabTestResponse {

    private String testId;

    private String patientUuid;
    private String patientName;

    private String testType;
    private Double baseCost;
    private Double chargedCost;

    private String status;
    private Instant createdAt;
}
