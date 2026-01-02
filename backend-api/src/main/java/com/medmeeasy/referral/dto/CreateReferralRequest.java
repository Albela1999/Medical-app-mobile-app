package com.medmeeasy.referral.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
public class CreateReferralRequest {

    // =========================
    // WHO IS REFERRING
    // =========================
    private String referredByType;   // CLINIC / DOCTOR / DIAGNOSTIC
    private UUID referredById;

    // =========================
    // WHO IS RECEIVING REFERRAL
    // =========================
    private String referredToType;   // DIAGNOSTIC / CLINIC / DOCTOR
    private UUID referredToId;

    // =========================
    // PATIENT DETAILS
    // =========================
    private UUID patientId;
    private String patientName;
    private String patientPhone;

    // =========================
    // SERVICE DETAILS
    // =========================
    private String serviceType;      // LAB_TEST / CONSULTATION
    private String serviceName;      // CBC / MRI / etc.

    // =========================
    // COMMISSION DETAILS
    // =========================
    private String commissionType;   // FIXED / PERCENTAGE / NONE
    private BigDecimal commissionValue; // 100 (₹) or 10 (%)
}
