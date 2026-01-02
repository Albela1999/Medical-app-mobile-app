package com.medmeeasy.diagnostic.testrequest.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateTestRequestRequest {
    private String testRequestId; // required only for CREATE
    private String patientName;
    private String testName;
    private String generatedBy;
    private String remarks;
    private String reportStatus; // optional
}
