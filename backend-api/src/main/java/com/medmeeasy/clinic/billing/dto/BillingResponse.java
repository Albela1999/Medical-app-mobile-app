package com.medmeeasy.clinic.billing.dto;

import lombok.Data;

@Data
public class BillingResponse {

    private Integer invoiceId;
    private String invoiceNumber;

    private String patientUuid;   // FIXED
    private String patientName;
    private String service;

    private Double totalAmount;
    private Double amountPaid;
    private String paymentStatus;

    private String invoiceDate;
    private String dueDate;

    private String createdAt;
}
