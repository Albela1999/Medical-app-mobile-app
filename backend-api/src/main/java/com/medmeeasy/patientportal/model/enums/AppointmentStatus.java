package com.medmeeasy.patientportal.model.enums;

/**
 * Appointment Status enumeration
 */
public enum AppointmentStatus {
    SCHEDULED("Scheduled"),
    CONFIRMED("Confirmed"),
    IN_PROGRESS("In Progress"),
    COMPLETED("Completed"),
    CANCELLED("Cancelled"),
    NO_SHOW("No Show"),
    RESCHEDULED("Rescheduled");

    private final String displayName;

    AppointmentStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isActive() {
        return this == SCHEDULED || this == CONFIRMED || this == IN_PROGRESS;
    }

    public boolean canCancel() {
        return this == SCHEDULED || this == CONFIRMED;
    }

    public boolean canReschedule() {
        return this == SCHEDULED || this == CONFIRMED;
    }
}
