package com.medmeeasy.patientportal.model.enums;

/**
 * Notification Type enumeration
 */
public enum NotificationType {
    APPOINTMENT_SCHEDULED("Appointment Scheduled"),
    APPOINTMENT_CONFIRMED("Appointment Confirmed"),
    APPOINTMENT_REMINDER("Appointment Reminder"),
    APPOINTMENT_CANCELLED("Appointment Cancelled"),
    APPOINTMENT_RESCHEDULED("Appointment Rescheduled"),
    QUEUE_UPDATE("Queue Update"),
    PAYMENT_SUCCESS("Payment Successful"),
    PAYMENT_FAILED("Payment Failed"),
    PRESCRIPTION_READY("Prescription Ready"),
    LAB_REPORT_READY("Lab Report Ready"),
    ACCOUNT_CREATED("Account Created"),
    PASSWORD_RESET("Password Reset"),
    GENERAL("General Notification");

    private final String displayName;

    NotificationType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isAppointmentRelated() {
        return name().startsWith("APPOINTMENT_");
    }

    public boolean isPaymentRelated() {
        return name().startsWith("PAYMENT_");
    }
}
