package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.model.entity.ConsentManagement;
import com.medmeeasy.patientportal.model.entity.DataAuditLog;
import com.medmeeasy.patientportal.repository.ConsentManagementRepository;
import com.medmeeasy.patientportal.repository.DataAuditLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Consent Management Service - DPDP Act 2023/2025 Compliance
 * 
 * Handles all consent-related operations:
 * - Consent collection and storage
 * - Consent validation
 * - Consent withdrawal
 * - Audit logging
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ConsentManagementService {

    private final ConsentManagementRepository consentRepository;
    private final DataAuditLogRepository auditLogRepository;

    /**
     * Create new consent record
     */
    @Transactional
    public ConsentManagement createConsent(
            UUID patientId,
            String consentType,
            String purpose,
            List<String> dataCategories,
            List<String> dataRecipients,
            String privacyPolicyVersion,
            String consentMethod,
            String ipAddress,
            String userAgent,
            LocalDateTime expiresAt) {
        
        log.info("Creating consent for patient {} with type {}", patientId, consentType);

        ConsentManagement consent = ConsentManagement.builder()
                .patientId(patientId)
                .consentType(consentType)
                .purpose(purpose)
                .consentStatus("ACTIVE")
                .consentGivenAt(LocalDateTime.now())
                .consentExpiresAt(expiresAt)
                .dataCategories(dataCategories)
                .dataRecipients(dataRecipients)
                .privacyPolicyVersion(privacyPolicyVersion)
                .consentMethod(consentMethod)
                .ipAddress(ipAddress)
                .userAgent(userAgent)
                .build();

        ConsentManagement saved = consentRepository.save(consent);

        // Audit log
        logConsentAudit(patientId, "CONSENT_GRANTED", consentType, ipAddress, saved.getConsentId());

        log.info("Consent created successfully with ID: {}", saved.getConsentId());
        return saved;
    }

    /**
     * Validate if patient has active consent for specific type
     */
    public boolean hasActiveConsent(UUID patientId, String consentType) {
        return consentRepository.findByPatientIdAndConsentTypeAndConsentStatus(
                patientId, consentType, "ACTIVE"
        ).map(ConsentManagement::isValid).orElse(false);
    }

    /**
     * Validate if patient has consent for specific data category
     */
    public boolean hasConsentForDataCategory(UUID patientId, String dataCategory) {
        return consentRepository.hasActiveConsentForDataCategory(patientId, dataCategory);
    }

    /**
     * Get all active consents for patient
     */
    public List<ConsentManagement> getActiveConsents(UUID patientId) {
        return consentRepository.findByPatientIdAndConsentStatus(patientId, "ACTIVE");
    }

    /**
     * Get consent history for patient (for transparency and audit)
     */
    public List<ConsentManagement> getConsentHistory(UUID patientId) {
        return consentRepository.findByPatientIdOrderByConsentGivenAtDesc(patientId);
    }

    /**
     * Withdraw consent - DPDP Act Right to Withdraw
     */
    @Transactional
    public void withdrawConsent(UUID consentId, String reason, String ipAddress) {
        ConsentManagement consent = consentRepository.findById(consentId)
                .orElseThrow(() -> new IllegalArgumentException("Consent not found"));

        log.info("Withdrawing consent {} for patient {}", consentId, consent.getPatientId());

        consent.withdraw(reason);
        consentRepository.save(consent);

        // Audit log
        logConsentAudit(consent.getPatientId(), "CONSENT_WITHDRAWN", 
                       consent.getConsentType(), ipAddress, consentId);

        log.info("Consent withdrawn successfully");
    }

    /**
     * Update consent expiry
     */
    @Transactional
    public void updateConsentExpiry(UUID consentId, LocalDateTime newExpiryDate) {
        ConsentManagement consent = consentRepository.findById(consentId)
                .orElseThrow(() -> new IllegalArgumentException("Consent not found"));

        consent.setConsentExpiresAt(newExpiryDate);
        consentRepository.save(consent);

        log.info("Consent expiry updated for consent {}", consentId);
    }

    /**
     * Process expired consents (scheduled job)
     */
    @Transactional
    public int processExpiredConsents() {
        List<ConsentManagement> expired = consentRepository.findExpiredConsents(LocalDateTime.now());
        
        for (ConsentManagement consent : expired) {
            consent.setConsentStatus("EXPIRED");
            consentRepository.save(consent);
            
            logConsentAudit(consent.getPatientId(), "CONSENT_EXPIRED", 
                           consent.getConsentType(), "SYSTEM", consent.getConsentId());
        }

        log.info("Processed {} expired consents", expired.size());
        return expired.size();
    }

    /**
     * Get consents expiring soon (for reminders)
     */
    public List<ConsentManagement> getConsentsExpiringSoon(int daysAhead) {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime futureDate = now.plusDays(daysAhead);
        return consentRepository.findConsentsExpiringSoon(now, futureDate);
    }

    /**
     * Link ABDM consent artifact
     */
    @Transactional
    public void linkAbdmConsentArtifact(UUID consentId, String artifactId, String requestId) {
        ConsentManagement consent = consentRepository.findById(consentId)
                .orElseThrow(() -> new IllegalArgumentException("Consent not found"));

        consent.setAbdmConsentArtifactId(artifactId);
        consent.setAbdmConsentRequestId(requestId);
        consentRepository.save(consent);

        log.info("ABDM consent artifact linked: {}", artifactId);
    }

    /**
     * Validate consent before data operation
     * 
     * @throws IllegalStateException if consent is not valid
     */
    public void validateConsentForOperation(
            UUID patientId,
            String operationType,
            String dataCategory) {
        
        // Check if consent is required for this operation
        if (requiresConsent(operationType)) {
            boolean hasConsent = hasConsentForDataCategory(patientId, dataCategory);
            
            if (!hasConsent) {
                throw new IllegalStateException(
                    String.format("DPDP Act Violation: No active consent for %s operation on %s data",
                                operationType, dataCategory));
            }
        }
    }

    /**
     * Check if operation requires explicit consent
     */
    private boolean requiresConsent(String operationType) {
        return List.of("SHARE", "EXPORT", "RESEARCH", "MARKETING").contains(operationType);
    }

    /**
     * Get consent statistics for compliance dashboard
     */
    public Map<String, Object> getConsentStatistics() {
        List<Object[]> stats = consentRepository.getConsentStatistics();
        
        return Map.of(
            "total_active_consents", consentRepository.countByPatientIdAndConsentStatus(null, "ACTIVE"),
            "by_type", stats,
            "expired_count", consentRepository.findExpiredConsents(LocalDateTime.now()).size()
        );
    }

    /**
     * Log consent-related audit event
     */
    private void logConsentAudit(
            UUID patientId,
            String actionType,
            String consentType,
            String ipAddress,
            UUID consentReference) {
        
        DataAuditLog auditLog = DataAuditLog.builder()
                .tableName("consent_management")
                .recordId(consentReference)
                .patientId(patientId)
                .actionType(actionType)
                .actionCategory("CONSENT")
                .performedBy(patientId) // Patient performed the action
                .userRole("PATIENT")
                .ipAddress(ipAddress)
                .operationPurpose("DPDP Act consent management: " + consentType)
                .consentReference(consentReference)
                .isDpdpCompliant(true)
                .isHipaaCompliant(true)
                .encryptionUsed(true)
                .performedAt(LocalDateTime.now())
                .build();

        auditLogRepository.save(auditLog);
    }
}
