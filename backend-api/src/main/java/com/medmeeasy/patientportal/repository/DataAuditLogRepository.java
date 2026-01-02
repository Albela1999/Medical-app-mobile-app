package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.DataAuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Repository for DataAuditLog entity
 * 
 * Handles DPDP Act & HIPAA compliant audit trail operations
 */
@Repository
public interface DataAuditLogRepository extends JpaRepository<DataAuditLog, UUID> {

    /**
     * Find audit logs for a specific patient
     */
    Page<DataAuditLog> findByPatientIdOrderByPerformedAtDesc(UUID patientId, Pageable pageable);

    /**
     * Find audit logs for a specific record
     */
    List<DataAuditLog> findByTableNameAndRecordIdOrderByPerformedAtDesc(
            String tableName, UUID recordId);

    /**
     * Find audit logs by action type
     */
    List<DataAuditLog> findByActionTypeAndPerformedAtBetween(
            String actionType, LocalDateTime startDate, LocalDateTime endDate);

    /**
     * Find audit logs by user
     */
    Page<DataAuditLog> findByPerformedByOrderByPerformedAtDesc(UUID userId, Pageable pageable);

    /**
     * Find sensitive operations (READ, EXPORT, SHARE)
     */
    @Query("SELECT a FROM DataAuditLog a WHERE a.actionType IN ('READ', 'EXPORT', 'SHARE') " +
           "AND a.performedAt BETWEEN :startDate AND :endDate " +
           "ORDER BY a.performedAt DESC")
    List<DataAuditLog> findSensitiveOperations(
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    /**
     * Find failed compliance operations
     */
    @Query("SELECT a FROM DataAuditLog a WHERE " +
           "(a.isDpdpCompliant = false OR a.isHipaaCompliant = false) " +
           "AND a.performedAt BETWEEN :startDate AND :endDate")
    List<DataAuditLog> findComplianceViolations(
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    /**
     * Find operations without consent
     */
    @Query("SELECT a FROM DataAuditLog a WHERE a.consentReference IS NULL " +
           "AND a.actionType IN ('SHARE', 'EXPORT') " +
           "AND a.performedAt BETWEEN :startDate AND :endDate")
    List<DataAuditLog> findOperationsWithoutConsent(
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    /**
     * Get audit statistics by action type
     */
    @Query("SELECT a.actionType, COUNT(a) FROM DataAuditLog a " +
           "WHERE a.performedAt BETWEEN :startDate AND :endDate " +
           "GROUP BY a.actionType")
    List<Object[]> getAuditStatistics(
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    /**
     * Find audit logs by IP address (for security investigation)
     */
    List<DataAuditLog> findByIpAddressAndPerformedAtBetween(
            String ipAddress, LocalDateTime startDate, LocalDateTime endDate);

    /**
     * Find recent audit logs for dashboard
     */
    Page<DataAuditLog> findAllByOrderByPerformedAtDesc(Pageable pageable);

    /**
     * Count operations by user in time period
     */
    long countByPerformedByAndPerformedAtBetween(
            UUID userId, LocalDateTime startDate, LocalDateTime endDate);

    /**
     * Find data modifications (for DPDP Act compliance reporting)
     */
    @Query("SELECT a FROM DataAuditLog a WHERE a.actionType IN ('CREATE', 'UPDATE', 'DELETE') " +
           "AND a.patientId = :patientId " +
           "ORDER BY a.performedAt DESC")
    List<DataAuditLog> findDataModificationsForPatient(@Param("patientId") UUID patientId);

    /**
     * Get user activity summary
     */
    @Query("SELECT a.performedBy, a.userRole, COUNT(a), MAX(a.performedAt) " +
           "FROM DataAuditLog a " +
           "WHERE a.performedAt BETWEEN :startDate AND :endDate " +
           "GROUP BY a.performedBy, a.userRole " +
           "ORDER BY COUNT(a) DESC")
    List<Object[]> getUserActivitySummary(
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);
}
