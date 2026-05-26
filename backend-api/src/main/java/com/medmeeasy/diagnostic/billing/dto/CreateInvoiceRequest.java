package com.medmeeasy.diagnostic.billing.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
public class CreateInvoiceRequest {

    private String invoiceNumber;

    private String patientId;
    private String patientName;
    private String patientCode;
    private String testRequestId;

    private String facilityId;
    private String facilityName;

    private BigDecimal totalAmount;
    private BigDecimal amountPaid;

    private String paymentStatus;   // PAID / UNPAID / PARTIAL
    private String paymentMode;

    private List<InvoiceItemRequest> items;
}
