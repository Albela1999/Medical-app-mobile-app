package com.medmeeasy.patientportal.model.enums;

/**
 * Payment Status enumeration
 */
public enum PaymentStatus {
    PENDING("Pending"),
    PROCESSING("Processing"),
    COMPLETED("Completed"),
    FAILED("Failed"),
    REFUNDED("Refunded"),
    PARTIALLY_REFUNDED("Partially Refunded");

    private final String displayName;

    PaymentStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isSuccessful() {
        return this == COMPLETED;
    }

    public boolean canRefund() {
        return this == COMPLETED || this == PARTIALLY_REFUNDED;
    }
}
