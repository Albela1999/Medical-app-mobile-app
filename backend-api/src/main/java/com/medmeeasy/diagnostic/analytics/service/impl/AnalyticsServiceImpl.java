package com.medmeeasy.diagnostic.analytics.service.impl;

import com.medmeeasy.diagnostic.analytics.dto.InvoiceReportRow;
import com.medmeeasy.diagnostic.analytics.dto.RevenueAnalyticsResponse;
import com.medmeeasy.diagnostic.analytics.service.AnalyticsService;
import com.medmeeasy.diagnostic.billing.entity.Invoice;
import com.medmeeasy.diagnostic.billing.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService {

    private final InvoiceRepository invoiceRepository;

    // ---------------- REVENUE ANALYTICS ----------------
    @Override
    public RevenueAnalyticsResponse getRevenueAnalytics(UUID facilityId) {

        List<Invoice> invoices = invoiceRepository.findByFacilityId(facilityId);

    BigDecimal totalRevenue = BigDecimal.ZERO;
    BigDecimal paidAmount = BigDecimal.ZERO;

    for (Invoice invoice : invoices) {
        if (invoice.getTotalAmount() != null) {
            totalRevenue = totalRevenue.add(invoice.getTotalAmount());
        }
        if (invoice.getAmountPaid() != null) {
            paidAmount = paidAmount.add(invoice.getAmountPaid());
        }
    }

    BigDecimal pendingAmount = totalRevenue.subtract(paidAmount);

    return new RevenueAnalyticsResponse(
            totalRevenue.doubleValue(),
            paidAmount.doubleValue(),
            pendingAmount.doubleValue(),
            (long) invoices.size()
    );
}


    // ---------------- INVOICE REPORT ----------------
    @Override
    public List<InvoiceReportRow> getInvoiceReport(
            UUID facilityId,
            LocalDate from,
            LocalDate to,
            String status
    ) {

        return invoiceRepository.findByFacilityId(facilityId).stream()
                .filter(i -> {
                    LocalDate date = i.getInvoiceDate();
                    return (from == null || !date.isBefore(from)) &&
                           (to == null || !date.isAfter(to));
                })
                .filter(i ->
                        status == null ||
                        status.isBlank() ||
                        i.getPaymentStatus().equalsIgnoreCase(status)
                )
                .map(i -> new InvoiceReportRow(
                        i.getInvoiceId(),          // ✅ UUID (correct)
                        i.getInvoiceNumber(),
                        i.getPatientName(),
                        i.getTotalAmount(),
                        i.getAmountPaid(),
                        i.getPaymentStatus(),
                        i.getInvoiceDate()
                ))
                .collect(Collectors.toList());
    }
}
