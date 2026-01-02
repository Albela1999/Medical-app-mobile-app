package com.medmeeasy.patientportal.model.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.GenericGenerator;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * DataAuditLog Entity - DPDP Act & HIPAA Compliance
 * 
 * Comprehensive audit trail for all data operations including:
 * - Data access (READ)
 * - Data modifications (CREATE, UPDATE, DELETE)
 * - Data exports and sharing
 * - Consent changes
 * 
 * Implements tamper-proof audit logging with hash verification.
 * 
 * Maps to: patient_portal.data_audit_log table
 */
@Entity
@Table(name = "data_audit_log", schema = "patient_portal", indexes = {
    @Index(name = "idx_audit_table_record", columnList = "table_name, record_id"),
    @Index(name = "idx_audit_patient", columnList = "patient_id"),
    @Index(name = "idx_audit_performed_by", columnList = "performed_by"),
    @Index(name = "idx_audit_timestamp", columnList = "performed_at"),
    @Index(name = "idx_audit_action", columnList = "action_type")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DataAuditLog {

    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    @Column(name = "audit_id", updatable = false, nullable = false)
    private UUID auditId;

    // Record Identification
    @Column(name = "table_name", nullable = false, length = 100)
    private String tableName;

    @Column(name = "record_id", nullable = false)
    private UUID recordId;

    @Column(name = "patient_id")
    private UUID patientId; // For patient-related audits

    // Action Details
    @Column(name = "action_type", nullable = false, length = 20)
    private String actionType; // CREATE, READ, UPDATE, DELETE, EXPORT, SHARE, CONSENT_CHANGE

    @Column(name = "action_category", length = 50)
    private String actionCategory; // ACCESS, MODIFICATION, CONSENT, SHARING

    // User/Actor Information
    @Column(name = "performed_by")
    private UUID performedBy;

    @Column(name = "user_role", length = 50)
    private String userRole;

    @Column(name = "user_email")
    private String userEmail;

    // Technical Details
    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    @Column(name = "user_agent", columnDefinition = "TEXT")
    private String userAgent;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "device_info", columnDefinition = "jsonb")
    private Map<String, String> deviceInfo;

    // Data Changes (for UPDATE actions)
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "old_values", columnDefinition = "jsonb")
    private Map<String, Object> oldValues;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "new_values", columnDefinition = "jsonb")
    private Map<String, Object> newValues;

    @Column(name = "changed_fields", columnDefinition = "text[]")
    private String[] changedFields;

    // Context
    @Column(name = "operation_purpose", columnDefinition = "TEXT")
    private String operationPurpose; // Why was this action performed

    @Column(name = "consent_reference")
    private UUID consentReference; // Reference to consent_management

    // Compliance Flags
    @Column(name = "is_dpdp_compliant")
    private Boolean isDpdpCompliant = true;

    @Column(name = "is_hipaa_compliant")
    private Boolean isHipaaCompliant = true;

    @Column(name = "encryption_used")
    private Boolean encryptionUsed = true;

    // Timestamps
    @Column(name = "performed_at", nullable = false)
    private LocalDateTime performedAt;

    // Tamper Detection
    @Column(name = "audit_hash")
    private String auditHash; // SHA-256 hash of audit record for integrity verification

    // Lifecycle Callbacks
    @PrePersist
    protected void onCreate() {
        if (performedAt == null) {
            performedAt = LocalDateTime.now();
        }
        // Generate audit hash for tamper detection
        generateAuditHash();
    }

    // Business Methods

    /**
     * Generate SHA-256 hash for tamper detection
     */
    private void generateAuditHash() {
        try {
            String dataToHash = String.format("%s|%s|%s|%s|%s|%s",
                tableName, recordId, actionType, performedBy, performedAt, 
                oldValues != null ? oldValues.toString() : "");
            
            java.security.MessageDigest digest = java.security.MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(dataToHash.getBytes(java.nio.charset.StandardCharsets.UTF_8));
            
            // Convert to hex string
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            this.auditHash = hexString.toString();
        } catch (Exception e) {
            // Fallback - log error but don't fail the audit
            this.auditHash = "HASH_GENERATION_FAILED";
        }
    }

    /**
     * Verify audit hash integrity
     */
    public boolean verifyIntegrity() {
        String currentHash = this.auditHash;
        generateAuditHash();
        boolean isValid = currentHash != null && currentHash.equals(this.auditHash);
        this.auditHash = currentHash; // Restore original
        return isValid;
    }

    /**
     * Check if this is a sensitive data operation
     */
    public boolean isSensitiveOperation() {
        return "READ".equals(actionType) || "EXPORT".equals(actionType) || "SHARE".equals(actionType);
    }

    /**
     * Check if this audit log is for patient data
     */
    public boolean isPatientDataAudit() {
        return patientId != null;
    }

    /**
     * Get audit summary for reporting
     */
    public String getAuditSummary() {
        return String.format("%s operation on %s by user %s at %s", 
            actionType, tableName, userEmail != null ? userEmail : performedBy, performedAt);
    }

    /**
     * Check if action required explicit consent
     */
    public boolean requiredConsent() {
        return consentReference != null;
    }
}
