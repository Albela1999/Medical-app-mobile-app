package com.medmeeasy.diagnostic.analytics.controller;

import com.medmeeasy.diagnostic.analytics.dto.InvoiceReportRow;
import com.medmeeasy.diagnostic.analytics.dto.RevenueAnalyticsResponse;
import com.medmeeasy.diagnostic.analytics.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/diagnostic/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/revenue")
    public RevenueAnalyticsResponse revenueSummary(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return analyticsService.getRevenueAnalytics(facilityId);
    }

    @GetMapping("/invoices")
    public List<InvoiceReportRow> invoiceReport(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId,
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to,
            @RequestParam(required = false) String status
    ) {
        return analyticsService.getInvoiceReport(facilityId, from, to, status);
    }
}
