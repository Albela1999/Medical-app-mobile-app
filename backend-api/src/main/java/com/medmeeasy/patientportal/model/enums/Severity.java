package com.medmeeasy.patientportal.model.enums;

/**
 * Severity Level enumeration (for allergies, conditions)
 */
public enum Severity {
    MILD("Mild"),
    MODERATE("Moderate"),
    SEVERE("Severe"),
    CRITICAL("Critical");

    private final String displayName;

    Severity(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
