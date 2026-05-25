package com.medmeeasy.clinic.lab.dto;

import lombok.Data;

import java.util.UUID;

@Data
public class CreateLabTestRequest {

    private UUID facilityId;

    private String patientUuid;

    private Long testTypeId;

    private Double chargedCost;
}