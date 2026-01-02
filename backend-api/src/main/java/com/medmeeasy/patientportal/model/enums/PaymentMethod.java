package com.medmeeasy.patientportal.model.enums;

/**
 * Payment Method enumeration
 */
public enum PaymentMethod {
    CASH("Cash"),
    CREDIT_CARD("Credit Card"),
    DEBIT_CARD("Debit Card"),
    UPI("UPI"),
    NET_BANKING("Net Banking"),
    WALLET("Digital Wallet"),
    INSURANCE("Insurance");

    private final String displayName;

    PaymentMethod(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isOnline() {
        return this != CASH;
    }
}
