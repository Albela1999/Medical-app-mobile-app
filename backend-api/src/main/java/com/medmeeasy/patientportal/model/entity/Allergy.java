package com.medmeeasy.patientportal.model.entity;

import com.medmeeasy.patientportal.model.enums.Severity;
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
 * Allergy Entity - Maps to medical_records.patient_allergies table
 */
@Entity
@Table(name = "patient_allergies", schema = "medical_records")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Allergy {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "allergy_id", updatable = false, nullable = false)
    private UUID allergyId;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Allergen Details
    @Column(name = "allergen_name", nullable = false, length = 200)
    private String allergenName;

    @Column(name = "allergen_type", length = 100)
    private String allergenType; // e.g., Drug, Food, Environmental, etc.

    @Column(name = "allergen_code", length = 50)
    private String allergenCode; // Standard medical code

    // Severity
    @Enumerated(EnumType.STRING)
    @Column(name = "severity", length = 50)
    private Severity severity;

    // Reactions
    @Column(name = "reaction", columnDefinition = "TEXT")
    private String reaction; // Description of allergic reaction

    @Column(name = "symptoms", columnDefinition = "TEXT")
    private String symptoms;

    // Timeline
    @Column(name = "onset_date")
    private LocalDate onsetDate;

    @Column(name = "last_reaction_date")
    private LocalDate lastReactionDate;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    // Medical Information
    @Column(name = "diagnosed_by", length = 200)
    private String diagnosedBy;

    @Column(name = "treatment_notes", columnDefinition = "TEXT")
    private String treatmentNotes;

    @Column(name = "requires_epi_pen", nullable = false)
    @Builder.Default
    private Boolean requiresEpiPen = false;

    // Additional Information
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "document_url", length = 500)
    private String documentUrl;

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
    public boolean isSevereAllergy() {
        return severity == Severity.SEVERE || severity == Severity.CRITICAL;
    }

    public boolean requiresImmediateAttention() {
        return isSevereAllergy() && isActive;
    }

    public boolean isDrugAllergy() {
        return allergenType != null && 
               (allergenType.equalsIgnoreCase("Drug") || 
                allergenType.equalsIgnoreCase("Medication"));
    }

    public boolean isFoodAllergy() {
        return allergenType != null && allergenType.equalsIgnoreCase("Food");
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
        if (requiresEpiPen == null) {
            requiresEpiPen = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
