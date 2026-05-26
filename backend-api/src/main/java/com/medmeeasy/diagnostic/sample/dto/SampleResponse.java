package com.medmeeasy.diagnostic.sample.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SampleResponse {
    private UUID sampleId;
    private String patientName;
    private String patientCode;
    private String testRequestId;
    private String testName;
    private String sampleType;
    private String doctorName;
    private String status;
    private LocalDateTime collectionTime;
}
