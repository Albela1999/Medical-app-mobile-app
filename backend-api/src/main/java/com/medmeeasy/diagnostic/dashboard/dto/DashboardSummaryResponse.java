package com.medmeeasy.diagnostic.dashboard.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class DashboardSummaryResponse {

    private long pendingReports;
    private long totalTests;
    private BigDecimal totalRevenue;
}
