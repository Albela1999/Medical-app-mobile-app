package com.medmeeasy.diagnostic.patient.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class SimplePatientDropdownResponse {

    private UUID patientId;
    private String patientCode;
    private String name;
}
