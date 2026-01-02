package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.ConsentManagement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Repository for ConsentManagement entity
 * 
 * Handles DPDP Act 2023/2025 compliant consent management
 */
@Repository
public interface ConsentManagementRepository extends JpaRepository<ConsentManagement, UUID> {

    /**
     * Find all active consents for a patient
     */
    List<ConsentManagement> findByPatientIdAndConsentStatus(UUID patientId, String consentStatus);

    /**
     * Find active consents of specific type for a patient
     */
    Optional<ConsentManagement> findByPatientIdAndConsentTypeAndConsentStatus(
            UUID patientId, String consentType, String consentStatus);

    /**
     * Find all consents for a patient (for audit/history)
     */
    List<ConsentManagement> findByPatientIdOrderByConsentGivenAtDesc(UUID patientId);

    /**
     * Find consents expiring soon
     */
    @Query("SELECT c FROM ConsentManagement c WHERE c.consentStatus = 'ACTIVE' " +
           "AND c.consentExpiresAt IS NOT NULL " +
           "AND c.consentExpiresAt BETWEEN :now AND :futureDate")
    List<ConsentManagement> findConsentsExpiringSoon(
            @Param("now") LocalDateTime now,
            @Param("futureDate") LocalDateTime futureDate);

    /**
     * Find expired consents that need status update
     */
    @Query("SELECT c FROM ConsentManagement c WHERE c.consentStatus = 'ACTIVE' " +
           "AND c.consentExpiresAt IS NOT NULL " +
           "AND c.consentExpiresAt < :now")
    List<ConsentManagement> findExpiredConsents(@Param("now") LocalDateTime now);

    /**
     * Check if patient has active consent for specific data category
     */
    @Query("SELECT CASE WHEN COUNT(c) > 0 THEN true ELSE false END FROM ConsentManagement c " +
           "JOIN c.dataCategories dc " +
           "WHERE c.patientId = :patientId " +
           "AND c.consentStatus = 'ACTIVE' " +
           "AND dc = :dataCategory")
    boolean hasActiveConsentForDataCategory(
            @Param("patientId") UUID patientId,
            @Param("dataCategory") String dataCategory);

    /**
     * Find consents by ABDM artifact ID
     */
    Optional<ConsentManagement> findByAbdmConsentArtifactId(String artifactId);

    /**
     * Count active consents for a patient
     */
    long countByPatientIdAndConsentStatus(UUID patientId, String consentStatus);

    /**
     * Find all withdrawn consents for audit
     */
    List<ConsentManagement> findByConsentStatusAndConsentWithdrawnAtNotNull(String consentStatus);

    /**
     * Get consent statistics
     */
    @Query("SELECT c.consentType, COUNT(c) FROM ConsentManagement c " +
           "WHERE c.consentStatus = 'ACTIVE' GROUP BY c.consentType")
    List<Object[]> getConsentStatistics();
}
