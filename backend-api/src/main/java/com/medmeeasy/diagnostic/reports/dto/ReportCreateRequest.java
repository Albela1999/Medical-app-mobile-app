package com.medmeeasy.diagnostic.reports.dto;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class ReportCreateRequest {
    private String patientName;
    private String testName;
    private String verifiedBy;   // optional
    private String doctorNotes;  // optional
}
