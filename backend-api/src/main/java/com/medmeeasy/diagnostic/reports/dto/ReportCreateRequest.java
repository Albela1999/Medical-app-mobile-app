package com.medmeeasy.diagnostic.reports.dto;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class ReportCreateRequest {
    private String patientName;
    private String patientCode;
    private String testRequestId;
    private String testName;
    private String generatedBy; // optional, user who generated the report
    private String verifiedBy;   // optional
    private String doctorNotes;  // optional
    private String doctorName;   // optional
}
