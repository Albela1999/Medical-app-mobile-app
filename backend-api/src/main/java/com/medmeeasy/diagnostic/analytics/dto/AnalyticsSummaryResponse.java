package com.medmeeasy.diagnostic.analytics.dto;

import lombok.*;
import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AnalyticsSummaryResponse {

    private long totalInvoices;
    private long paidInvoices;
    private long unpaidInvoices;
    private long partialInvoices;

    private BigDecimal totalRevenue;
    private BigDecimal todayRevenue;
    private BigDecimal monthlyRevenue;
}
