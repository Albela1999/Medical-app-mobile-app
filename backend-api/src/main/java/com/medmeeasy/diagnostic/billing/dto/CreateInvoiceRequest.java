package com.medmeeasy.diagnostic.billing.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class CreateInvoiceRequest {

    private String invoiceNumber;

    private UUID patientId;
    private String patientName;

    private UUID facilityId;
    private String facilityName;

    private BigDecimal totalAmount;
    private BigDecimal amountPaid;

    private String paymentStatus;   // PAID / UNPAID / PARTIAL
    private String paymentMode;
}
