package com.medmeeasy.patientportal.model.enums;

/**
 * Facility Type enumeration
 */
public enum FacilityType {
    HOSPITAL("Hospital"),
    CLINIC("Clinic"),
    DIAGNOSTIC_CENTER("Diagnostic Center"),
    PHARMACY("Pharmacy"),
    LAB("Laboratory"),
    NURSING_HOME("Nursing Home"),
    SPECIALTY_CENTER("Specialty Center");

    private final String displayName;

    FacilityType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
