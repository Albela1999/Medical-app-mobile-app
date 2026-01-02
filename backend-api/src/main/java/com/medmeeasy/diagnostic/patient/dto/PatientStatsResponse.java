package com.medmeeasy.diagnostic.patient.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PatientStatsResponse {

    private Long totalPatients;
    private Long todaysTests;
    private Long pendingReports;
    private Long criticalCases;
}
