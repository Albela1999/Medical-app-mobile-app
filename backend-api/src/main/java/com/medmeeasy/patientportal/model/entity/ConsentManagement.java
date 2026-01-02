package com.medmeeasy.patientportal.model.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.GenericGenerator;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * ConsentManagement Entity - DPDP Act 2023/2025 Compliance
 * 
 * Tracks all consent-related activities for data processing, sharing, and usage.
 * Implements purpose-specific consent management as required by DPDP Act.
 * 
 * Maps to: patient_portal.consent_management table
 */
@Entity
@Table(name = "consent_management", schema = "patient_portal", indexes = {
    @Index(name = "idx_consent_patient", columnList = "patient_id"),
    @Index(name = "idx_consent_status", columnList = "consent_status"),
    @Index(name = "idx_consent_type", columnList = "consent_type")
})
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConsentManagement {

    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    @Column(name = "consent_id", updatable = false, nullable = false)
    private UUID consentId;

    @Column(name = "patient_id", nullable = false)
    private UUID patientId;

    // Consent Details
    @Column(name = "consent_type", nullable = false, length = 100)
    private String consentType; // DATA_PROCESSING, DATA_SHARING, MARKETING, RESEARCH, ABDM_LINKING, NHCX_CLAIM

    @Column(name = "purpose", nullable = false, columnDefinition = "TEXT")
    private String purpose; // Specific purpose for data collection/usage

    @Column(name = "consent_status", nullable = false, length = 20)
    private String consentStatus = "ACTIVE"; // ACTIVE, WITHDRAWN, EXPIRED

    // Timestamps
    @Column(name = "consent_given_at", nullable = false)
    private LocalDateTime consentGivenAt;

    @Column(name = "consent_expires_at")
    private LocalDateTime consentExpiresAt;

    @Column(name = "consent_withdrawn_at")
    private LocalDateTime consentWithdrawnAt;

    @Column(name = "withdrawal_reason", columnDefinition = "TEXT")
    private String withdrawalReason;

    // Data Scope - stored as JSON
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "data_categories", columnDefinition = "jsonb")
    private List<String> dataCategories; // ["personal_info", "medical_history", "insurance_details"]

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "data_recipients", columnDefinition = "jsonb")
    private List<String> dataRecipients; // ["hospital", "insurance_provider", "research_institute"]

    // Legal & Compliance
    @Column(name = "privacy_policy_version", nullable = false, length = 10)
    private String privacyPolicyVersion;

    @Column(name = "consent_method", length = 50)
    private String consentMethod; // WEB_FORM, MOBILE_APP, PHYSICAL_FORM

    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    @Column(name = "user_agent", columnDefinition = "TEXT")
    private String userAgent;

    // ABDM Consent Artifact
    @Column(name = "abdm_consent_artifact_id")
    private String abdmConsentArtifactId; // ABDM Consent Manager ID

    @Column(name = "abdm_consent_request_id")
    private String abdmConsentRequestId;

    // Audit Trail
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @CreatedBy
    @Column(name = "created_by")
    private UUID createdBy;

    // Lifecycle Callbacks
    @PrePersist
    protected void onCreate() {
        if (consentGivenAt == null) {
            consentGivenAt = LocalDateTime.now();
        }
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Business Methods
    
    /**
     * Check if consent is currently valid
     */
    public boolean isValid() {
        if (!"ACTIVE".equals(consentStatus)) {
            return false;
        }
        if (consentExpiresAt != null && consentExpiresAt.isBefore(LocalDateTime.now())) {
            return false;
        }
        return true;
    }

    /**
     * Withdraw consent
     */
    public void withdraw(String reason) {
        this.consentStatus = "WITHDRAWN";
        this.consentWithdrawnAt = LocalDateTime.now();
        this.withdrawalReason = reason;
    }

    /**
     * Check if consent has expired
     */
    public boolean isExpired() {
        return consentExpiresAt != null && consentExpiresAt.isBefore(LocalDateTime.now());
    }

    /**
     * Get days until expiry
     */
    public Long getDaysUntilExpiry() {
        if (consentExpiresAt == null) {
            return null; // No expiry
        }
        return java.time.Duration.between(LocalDateTime.now(), consentExpiresAt).toDays();
    }

    /**
     * Check if consent covers specific data category
     */
    public boolean coversDataCategory(String category) {
        return dataCategories != null && dataCategories.contains(category);
    }

    /**
     * Check if data can be shared with specific recipient
     */
    public boolean allowsDataRecipient(String recipient) {
        return dataRecipients != null && dataRecipients.contains(recipient);
    }
}
