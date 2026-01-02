package com.medmeeasy.patientportal.model.enums;

/**
 * User Role enumeration
 */
public enum UserRole {
    PATIENT("Patient"),
    DOCTOR("Doctor"),
    ADMIN("Administrator"),
    STAFF("Staff"),
    RECEPTIONIST("Receptionist");

    private final String displayName;

    UserRole(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean hasAdminAccess() {
        return this == ADMIN;
    }

    public boolean canManageAppointments() {
        return this == ADMIN || this == RECEPTIONIST || this == STAFF;
    }
}
