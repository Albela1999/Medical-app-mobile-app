package com.medmeeasy.clinic.billing.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
@Entity
@Table(name = "clinic_billing")
public class ClinicBilling {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer invoiceId;

    @Column(nullable = false, unique = true)
    private String invoiceNumber;

    // FIXED: using patient_uuid from DB
    @Column(name = "patient_uuid", nullable = false)
    private UUID patientUuid;

    private String patientName;
    private String service;

    private Double totalAmount;
    private Double amountPaid;

    @Column(nullable = false)
    private String paymentStatus;

    @Column(nullable = false)
    private LocalDate invoiceDate;

    private LocalDate dueDate;

    @Column(columnDefinition = "timestamp with time zone")
    private OffsetDateTime createdAt = OffsetDateTime.now();
}
