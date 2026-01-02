package com.medmeeasy.diagnostic.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.UUID;

@Data
@AllArgsConstructor
public class RecentReportRow {
    private UUID reportId;
    private String patientName;
    private String testName;
    private String reportStatus;
}
