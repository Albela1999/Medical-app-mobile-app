package com.medmeeasy.diagnostic.sample.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
public class SampleResponse {

    private UUID sampleId;   // ✅ MUST BE UUID
    private String patientName;
    private String testName;
    private String sampleType;
    private String status;
    private LocalDateTime collectionTime;
}
