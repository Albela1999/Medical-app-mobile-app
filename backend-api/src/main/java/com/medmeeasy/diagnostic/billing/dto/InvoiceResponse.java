package com.medmeeasy.diagnostic.billing.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class InvoiceResponse {

    private UUID invoiceId;
    private String invoiceNumber;
    private UUID patientId;
    private String patientName;
    private String patientCode;
    private String testRequestId;
    private UUID facilityId;
    private String facilityName;
    private BigDecimal totalAmount;
    private BigDecimal amountPaid;
    private String paymentStatus;
    private String paymentMode;
    private LocalDate invoiceDate;
    private LocalDateTime createdAt;
}
