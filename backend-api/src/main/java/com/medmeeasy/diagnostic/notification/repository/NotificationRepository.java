package com.medmeeasy.diagnostic.notification.repository;

import com.medmeeasy.diagnostic.notification.entity.DiagnosticNotification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository("diagnosticNotificationRepository")
public interface NotificationRepository extends JpaRepository<DiagnosticNotification, UUID> {
    List<DiagnosticNotification> findByFacilityId(UUID facilityId);
    List<DiagnosticNotification> findByStatus(String status);
    List<DiagnosticNotification> findByRecipient(String recipient);
    List<DiagnosticNotification> findByStatusOrderByCreatedAtDesc(String status);
    List<DiagnosticNotification> findByFacilityIdOrderByCreatedAtDesc(UUID facilityId);
    java.util.Optional<DiagnosticNotification> findByIdAndFacilityId(UUID notificationId, UUID facilityId);
    List<DiagnosticNotification> findByFacilityIdAndStatusOrderByCreatedAtDesc(UUID facilityId, String status);
}

