package com.medmeeasy.diagnostic.sample.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SampleUpdateRequest {

    private String patientName;
    private String patientCode;
    private String testRequestId;
    private String testName;
    private String sampleType;
    private String doctorName;
    private String status;
}
