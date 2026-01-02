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
 * MedicalHistory Entity - Maps to medical_records.patient_medical_history table
 */
@Entity
@Table(name = "patient_medical_history", schema = "medical_records")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalHistory {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "history_id", updatable = false, nullable = false)
    private UUID historyId;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Condition Details
    @Column(name = "condition_name", nullable = false, length = 200)
    private String conditionName;

    @Column(name = "condition_category", length = 100)
    private String conditionCategory;

    @Column(name = "icd_10_code", length = 20)
    private String icd10Code; // International Classification of Diseases

    // Timeline
    @Column(name = "diagnosed_date")
    private LocalDate diagnosedDate;

    @Column(name = "resolved_date")
    private LocalDate resolvedDate;

    @Column(name = "is_chronic", nullable = false)
    @Builder.Default
    private Boolean isChronic = false;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    // Details
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "symptoms", columnDefinition = "TEXT")
    private String symptoms;

    @Column(name = "treatment", columnDefinition = "TEXT")
    private String treatment;

    // Doctor Information
    @Column(name = "diagnosed_by", length = 200)
    private String diagnosedBy;

    @Column(name = "treating_doctor_id")
    private UUID treatingDoctorId;

    @Column(name = "facility_name", length = 200)
    private String facilityName;

    // Additional Information
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "document_url", length = 500)
    private String documentUrl; // Medical reports/documents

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
    public boolean isResolved() {
        return resolvedDate != null && resolvedDate.isBefore(LocalDate.now());
    }

    public int getDurationInYears() {
        if (diagnosedDate == null) {
            return 0;
        }
        LocalDate endDate = resolvedDate != null ? resolvedDate : LocalDate.now();
        return endDate.getYear() - diagnosedDate.getYear();
    }

    public boolean requiresOngoingTreatment() {
        return isChronic && isActive;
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
        if (isChronic == null) {
            isChronic = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
