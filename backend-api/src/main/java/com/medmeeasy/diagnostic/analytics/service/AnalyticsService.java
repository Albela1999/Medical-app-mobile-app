package com.medmeeasy.diagnostic.analytics.service;

import com.medmeeasy.diagnostic.analytics.dto.InvoiceReportRow;
import com.medmeeasy.diagnostic.analytics.dto.RevenueAnalyticsResponse;

import java.time.LocalDate;
import java.util.List;

import java.util.UUID;

public interface AnalyticsService {

    RevenueAnalyticsResponse getRevenueAnalytics(UUID facilityId);

    List<InvoiceReportRow> getInvoiceReport(
            UUID facilityId,
            LocalDate from,
            LocalDate to,
            String status
    );
}
