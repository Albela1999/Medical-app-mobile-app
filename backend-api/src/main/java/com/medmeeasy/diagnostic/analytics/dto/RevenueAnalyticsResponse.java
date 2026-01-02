package com.medmeeasy.diagnostic.analytics.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RevenueAnalyticsResponse {

    private Double totalRevenue;
    private Double paidAmount;
    private Double pendingAmount;
    private Long totalInvoices;
}
