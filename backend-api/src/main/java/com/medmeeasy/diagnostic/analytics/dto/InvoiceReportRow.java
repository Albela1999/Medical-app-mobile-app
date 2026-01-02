package com.medmeeasy.diagnostic.analytics.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
@AllArgsConstructor
public class InvoiceReportRow {

    private UUID invoiceId;        // ✅ UUID (matches entity)
    private String invoiceNumber;
    private String patientName;
    private BigDecimal totalAmount;
    private BigDecimal amountPaid;
    private String paymentStatus;
    private LocalDate invoiceDate;
}
