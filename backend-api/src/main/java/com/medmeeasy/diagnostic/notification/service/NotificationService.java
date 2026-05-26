package com.medmeeasy.diagnostic.notification.service;

import com.medmeeasy.diagnostic.notification.dto.CreateNotificationRequest;
import com.medmeeasy.diagnostic.notification.dto.UpdateNotificationRequest;
import com.medmeeasy.diagnostic.notification.entity.DiagnosticNotification;

import java.util.List;
import java.util.UUID;

public interface NotificationService {
    List<DiagnosticNotification> getAll(UUID facilityId);
    DiagnosticNotification getById(UUID id, UUID facilityId);
    DiagnosticNotification create(CreateNotificationRequest request, UUID facilityId);
    DiagnosticNotification update(UUID id, UpdateNotificationRequest request, UUID facilityId);
    void delete(UUID id, UUID facilityId);
    List<DiagnosticNotification> getUnread(UUID facilityId);
    void markAsRead(UUID id, UUID facilityId);
    void markAllAsRead(UUID facilityId);
}

