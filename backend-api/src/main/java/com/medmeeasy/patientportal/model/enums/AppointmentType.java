package com.medmeeasy.patientportal.model.enums;

/**
 * Appointment Type enumeration
 */
public enum AppointmentType {
    WALK_IN("Walk-in"),
    SCHEDULED("Scheduled"),
    EMERGENCY("Emergency"),
    FOLLOW_UP("Follow-up"),
    CONSULTATION("Consultation"),
    VIDEO_CALL("Video Call"),
    HOME_VISIT("Home Visit");

    private final String displayName;

    AppointmentType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isOnline() {
        return this == VIDEO_CALL;
    }

    public boolean requiresPhysicalPresence() {
        return this == WALK_IN || this == EMERGENCY || this == HOME_VISIT;
    }
}
