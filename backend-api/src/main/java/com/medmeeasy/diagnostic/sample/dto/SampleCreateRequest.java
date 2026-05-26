package com.medmeeasy.diagnostic.sample.dto;

import lombok.Data;

@Data
public class SampleCreateRequest {

    private String patientName;
    private String patientCode;
    private String testRequestId;
    private String testName;
    private String sampleType;
    private String doctorName;
}
