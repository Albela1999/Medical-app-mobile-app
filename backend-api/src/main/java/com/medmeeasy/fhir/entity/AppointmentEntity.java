package com.medmeeasy.fhir.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * JPA Entity for Appointment (FHIR Resource)
 */
@Data
@Entity
@Table(name = "fhir_appointments")
public class AppointmentEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String fhirId; // FHIR resource ID (e.g., APT-001)
    
    // References
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private PatientEntity patient;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "practitioner_id", nullable = false)
    private PractitionerEntity practitioner;
    
    // Appointment Details
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private AppointmentStatus status;
    
    @Column(nullable = false)
    private LocalDateTime appointmentDateTime;
    
    private LocalDateTime endDateTime;
    
    private Integer durationMinutes;
    
    // Type and Description
    private String appointmentType; // New Patient, Follow-up, Emergency, etc.
    
    @Column(length = 1000)
    private String description;
    
    @Column(length = 2000)
    private String reasonForVisit;
    
    private String specialtyRequired;
    
    // Priority
    @Enumerated(EnumType.STRING)
    private Priority priority;
    
    // Location
    private String locationName;
    
    private String roomNumber;
    
    // Cancellation
    private LocalDateTime cancelledAt;
    
    private String cancellationReason;
    
    private String cancelledBy;
    
    // Check-in/Check-out
    private LocalDateTime checkedInAt;
    
    private LocalDateTime checkedOutAt;
    
    // Follow-up
    private Boolean followUpRequired = false;
    
    private LocalDateTime followUpDate;
    
    // Notifications
    private Boolean patientNotified = false;
    
    private Boolean reminderSent = false;
    
    private LocalDateTime reminderSentAt;
    
    // Payment
    private Double consultationFee;
    
    private Boolean paid = false;
    
    private String paymentMethod;
    
    // Metadata
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    
    private String createdBy;
    
    private String updatedBy;
    
    @Version
    private Integer version;
    
    @Column(length = 1000)
    private String notes;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (fhirId == null) {
            fhirId = "APT-" + System.currentTimeMillis();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum AppointmentStatus {
        PROPOSED,
        PENDING,
        BOOKED,
        ARRIVED,
        FULFILLED,
        CANCELLED,
        NOSHOW,
        ENTERED_IN_ERROR,
        CHECKED_IN,
        WAITLIST
    }
    
    public enum Priority {
        ROUTINE,
        URGENT,
        ASAP,
        STAT
    }
}
