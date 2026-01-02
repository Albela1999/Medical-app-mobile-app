package com.medmeeasy.diagnostic.analytics.service;

import com.medmeeasy.diagnostic.analytics.dto.InvoiceReportRow;
import com.medmeeasy.diagnostic.analytics.dto.RevenueAnalyticsResponse;

import java.time.LocalDate;
import java.util.List;

public interface AnalyticsService {

    RevenueAnalyticsResponse getRevenueAnalytics();

    List<InvoiceReportRow> getInvoiceReport(
            LocalDate from,
            LocalDate to,
            String status
    );
}
