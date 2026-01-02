package com.medmeeasy.clinic.lab.dto;

import lombok.Data;

@Data
public class CreateLabTestRequest {

    private String patientUuid;
    private Long testTypeId;
    private Double chargedCost;
}
