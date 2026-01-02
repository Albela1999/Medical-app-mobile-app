package com.medmeeasy.diagnostic.analytics.controller;

import com.medmeeasy.diagnostic.analytics.dto.InvoiceReportRow;
import com.medmeeasy.diagnostic.analytics.dto.RevenueAnalyticsResponse;
import com.medmeeasy.diagnostic.analytics.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/revenue")
    public RevenueAnalyticsResponse revenueSummary() {
        return analyticsService.getRevenueAnalytics();
    }

    @GetMapping("/invoices")
    public List<InvoiceReportRow> invoiceReport(
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to,
            @RequestParam(required = false) String status
    ) {
        return analyticsService.getInvoiceReport(from, to, status);
    }
}
