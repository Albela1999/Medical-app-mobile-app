package com.medmeeasy.patientportal.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Medication Entity - Maps to medical_records.patient_medications table
 */
@Entity
@Table(name = "patient_medications", schema = "medical_records")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Medication {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "medication_id", updatable = false, nullable = false)
    private UUID medicationId;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Medication Details
    @Column(name = "medication_name", nullable = false, length = 200)
    private String medicationName;

    @Column(name = "generic_name", length = 200)
    private String genericName;

    @Column(name = "brand_name", length = 200)
    private String brandName;

    @Column(name = "medication_code", length = 50)
    private String medicationCode; // NDC or other standard code

    // Dosage Information
    @Column(name = "dosage", length = 100)
    private String dosage; // e.g., "500mg"

    @Column(name = "dosage_form", length = 100)
    private String dosageForm; // e.g., "Tablet", "Capsule", "Syrup"

    @Column(name = "frequency", length = 100)
    private String frequency; // e.g., "Twice daily", "Every 8 hours"

    @Column(name = "route", length = 100)
    private String route; // e.g., "Oral", "Topical", "Injection"

    // Timeline
    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "is_current", nullable = false)
    @Builder.Default
    private Boolean isCurrent = true;

    @Column(name = "is_long_term", nullable = false)
    @Builder.Default
    private Boolean isLongTerm = false;

    // Prescription Information
    @Column(name = "prescribed_by")
    private UUID prescribedBy; // Doctor ID

    @Column(name = "prescribed_by_name", length = 200)
    private String prescribedByName;

    @Column(name = "prescription_date")
    private LocalDate prescriptionDate;

    @Column(name = "prescription_number", length = 100)
    private String prescriptionNumber;

    // Purpose and Instructions
    @Column(name = "purpose", columnDefinition = "TEXT")
    private String purpose; // Why medication is prescribed

    @Column(name = "instructions", columnDefinition = "TEXT")
    private String instructions; // Special instructions

    @Column(name = "side_effects", columnDefinition = "TEXT")
    private String sideEffects;

    @Column(name = "precautions", columnDefinition = "TEXT")
    private String precautions;

    // Refill Information
    @Column(name = "refills_remaining")
    private Integer refillsRemaining;

    @Column(name = "last_refill_date")
    private LocalDate lastRefillDate;

    @Column(name = "next_refill_due")
    private LocalDate nextRefillDue;

    // Status
    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "discontinued_date")
    private LocalDate discontinuedDate;

    @Column(name = "discontinued_reason", columnDefinition = "TEXT")
    private String discontinuedReason;

    // Additional Information
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "pharmacy_name", length = 200)
    private String pharmacyName;

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Column(name = "created_by")
    private UUID createdBy;

    @Version
    @Column(name = "version", nullable = false)
    @Builder.Default
    private Integer version = 1;

    // Business Methods
    public boolean isExpired() {
        return endDate != null && endDate.isBefore(LocalDate.now());
    }

    public boolean needsRefill() {
        if (nextRefillDue == null || !isCurrent) {
            return false;
        }
        return nextRefillDue.isBefore(LocalDate.now().plusDays(7)); // Within 7 days
    }

    public boolean canBeRefilled() {
        return refillsRemaining != null && refillsRemaining > 0;
    }

    public int getDurationInDays() {
        if (startDate == null) {
            return 0;
        }
        LocalDate compareDate = endDate != null ? endDate : LocalDate.now();
        return (int) java.time.temporal.ChronoUnit.DAYS.between(startDate, compareDate);
    }

    public boolean isDiscontinued() {
        return discontinuedDate != null;
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (isActive == null) {
            isActive = true;
        }
        if (isCurrent == null) {
            isCurrent = true;
        }
        if (isLongTerm == null) {
            isLongTerm = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
