package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.Notification;
import com.medmeeasy.patientportal.model.enums.NotificationType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Notification Repository - Data Access Layer for Notification entity
 */
@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {

    // Find by patient
    List<Notification> findByPatient_PatientIdOrderByCreatedAtDesc(UUID patientId);

    // Find unread notifications
    @Query("SELECT n FROM Notification n WHERE n.patient.patientId = :patientId " +
           "AND n.isRead = false " +
           "ORDER BY n.createdAt DESC")
    List<Notification> findUnreadNotificationsByPatient(@Param("patientId") UUID patientId);

    // Find by notification type
    List<Notification> findByNotificationTypeAndPatient_PatientIdOrderByCreatedAtDesc(
            NotificationType type, UUID patientId);

    // Find unsent notifications
    @Query("SELECT n FROM Notification n WHERE n.isSent = false " +
           "AND (n.scheduledFor IS NULL OR n.scheduledFor <= CURRENT_TIMESTAMP) " +
           "AND (n.expiresAt IS NULL OR n.expiresAt > CURRENT_TIMESTAMP) " +
           "ORDER BY n.createdAt ASC")
    List<Notification> findUnsentNotifications();

    // Find urgent notifications
    @Query("SELECT n FROM Notification n WHERE n.patient.patientId = :patientId " +
           "AND n.priority IN ('URGENT', 'HIGH') " +
           "AND n.isRead = false " +
           "ORDER BY n.createdAt DESC")
    List<Notification> findUrgentNotificationsByPatient(@Param("patientId") UUID patientId);

    // Mark as read
    @Modifying
    @Query("UPDATE Notification n SET n.isRead = true, n.readAt = CURRENT_TIMESTAMP " +
           "WHERE n.notificationId = :notificationId")
    void markAsRead(@Param("notificationId") UUID notificationId);

    // Mark all as read for patient
    @Modifying
    @Query("UPDATE Notification n SET n.isRead = true, n.readAt = CURRENT_TIMESTAMP " +
           "WHERE n.patient.patientId = :patientId AND n.isRead = false")
    void markAllAsReadForPatient(@Param("patientId") UUID patientId);

    // Count unread notifications
    long countByPatient_PatientIdAndIsReadFalse(UUID patientId);

    // Find notifications by related entity
    @Query("SELECT n FROM Notification n WHERE n.relatedEntityType = :entityType " +
           "AND n.relatedEntityId = :entityId " +
           "ORDER BY n.createdAt DESC")
    List<Notification> findByRelatedEntity(@Param("entityType") String entityType,
                                          @Param("entityId") UUID entityId);

    // Delete old read notifications
    @Modifying
    @Query("DELETE FROM Notification n WHERE n.isRead = true " +
           "AND n.readAt < :cutoffDate")
    void deleteOldReadNotifications(@Param("cutoffDate") LocalDateTime cutoffDate);

    // Find expired notifications
    @Query("SELECT n FROM Notification n WHERE n.expiresAt IS NOT NULL " +
           "AND n.expiresAt < CURRENT_TIMESTAMP " +
           "AND n.isRead = false")
    List<Notification> findExpiredNotifications();

    // Find pending email notifications
    @Query("SELECT n FROM Notification n WHERE n.sendEmail = true " +
           "AND n.emailSent = false " +
           "AND n.isSent = false " +
           "ORDER BY n.createdAt ASC")
    List<Notification> findPendingEmailNotifications();

    // Find pending SMS notifications
    @Query("SELECT n FROM Notification n WHERE n.sendSms = true " +
           "AND n.smsSent = false " +
           "AND n.isSent = false " +
           "ORDER BY n.createdAt ASC")
    List<Notification> findPendingSmsNotifications();

    // Find pending push notifications
    @Query("SELECT n FROM Notification n WHERE n.sendPush = true " +
           "AND n.pushSent = false " +
           "AND n.isSent = false " +
           "ORDER BY n.createdAt ASC")
    List<Notification> findPendingPushNotifications();

    // Get recent notifications
    @Query("SELECT n FROM Notification n WHERE n.patient.patientId = :patientId " +
           "ORDER BY n.createdAt DESC")
    List<Notification> findRecentNotificationsByPatient(@Param("patientId") UUID patientId,
                                                        org.springframework.data.domain.Pageable pageable);

    // Search notifications
    @Query("SELECT n FROM Notification n WHERE n.patient.patientId = :patientId " +
           "AND (:notificationType IS NULL OR n.notificationType = :notificationType) " +
           "AND (:isRead IS NULL OR n.isRead = :isRead) " +
           "ORDER BY n.createdAt DESC")
    List<Notification> searchNotifications(@Param("patientId") UUID patientId,
                                          @Param("notificationType") NotificationType notificationType,
                                          @Param("isRead") Boolean isRead);
}
