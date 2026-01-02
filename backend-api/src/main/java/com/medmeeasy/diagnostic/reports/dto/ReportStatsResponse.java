package com.medmeeasy.diagnostic.reports.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReportStatsResponse {
    private long total;
    private long completed;
    private long processing;
    private long pendingReview;
}
