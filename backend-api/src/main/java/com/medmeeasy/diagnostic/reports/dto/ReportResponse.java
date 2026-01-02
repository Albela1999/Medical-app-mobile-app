package com.medmeeasy.diagnostic.reports.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ReportResponse {

    private String reportId;
    private String reportCode;
    private String patientName;
    private String testName;
    private String status;
    private LocalDateTime generatedAt;
    private String verifiedBy;
    private String doctorNotes;
    private String filePath;
}
