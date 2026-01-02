package com.medmeeasy.clinic.billing.dto;

import lombok.Data;

@Data
public class BillingRequest {

    private String patientUuid;   // FIXED
    private String patientName;
    private String service;

    private Double totalAmount;
    private Double amountPaid;

    private String paymentStatus;
    private String dueDate;      // String → parse in service
}
