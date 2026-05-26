package com.medmeeasy.diagnostic.notification.service.impl;

import com.medmeeasy.diagnostic.notification.dto.CreateNotificationRequest;
import com.medmeeasy.diagnostic.notification.dto.UpdateNotificationRequest;
import com.medmeeasy.diagnostic.notification.entity.DiagnosticNotification;
import com.medmeeasy.diagnostic.notification.repository.NotificationRepository;
import com.medmeeasy.diagnostic.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository repository;

    @Override
    public List<DiagnosticNotification> getAll(UUID facilityId) {
        return repository.findByFacilityIdOrderByCreatedAtDesc(facilityId);
    }

    @Override
    public DiagnosticNotification getById(UUID id, UUID facilityId) {
        return repository.findByIdAndFacilityId(id, facilityId)
                .orElseThrow(() -> new RuntimeException("Notification not found or access denied: " + id));
    }

    @Override
    public DiagnosticNotification create(CreateNotificationRequest request, UUID facilityId) {
        DiagnosticNotification notification = new DiagnosticNotification();
        notification.setFacilityId(facilityId);
        notification.setType(request.getType() != null ? request.getType() : "info");
        notification.setMessage(request.getMessage());
        notification.setDescription(request.getDescription());
        notification.setStatus(request.getStatus() != null ? request.getStatus() : "unread");
        notification.setPriority(request.getPriority() != null ? request.getPriority() : "medium");
        notification.setRecipient(request.getRecipient());
        notification.setSentAt(LocalDateTime.now());
        
        return repository.save(notification);
    }

    @Override
    public DiagnosticNotification update(UUID id, UpdateNotificationRequest request, UUID facilityId) {
        DiagnosticNotification notification = getById(id, facilityId);
        
        if (request.getType() != null) {
            notification.setType(request.getType());
        }
        if (request.getMessage() != null) {
            notification.setMessage(request.getMessage());
        }
        if (request.getDescription() != null) {
            notification.setDescription(request.getDescription());
        }
        if (request.getStatus() != null) {
            notification.setStatus(request.getStatus());
            // If marking as read, set the read timestamp
            if ("read".equalsIgnoreCase(request.getStatus()) && notification.getReadAt() == null) {
                notification.setReadAt(LocalDateTime.now());
            }
        }
        if (request.getPriority() != null) {
            notification.setPriority(request.getPriority());
        }
        if (request.getRecipient() != null) {
            notification.setRecipient(request.getRecipient());
        }
        
        return repository.save(notification);
    }

    @Override
    public void delete(UUID id, UUID facilityId) {
        DiagnosticNotification notification = getById(id, facilityId);
        repository.delete(notification);
    }

    @Override
    public List<DiagnosticNotification> getUnread(UUID facilityId) {
        return repository.findByFacilityIdAndStatusOrderByCreatedAtDesc(facilityId, "unread");
    }

    @Override
    public void markAsRead(UUID id, UUID facilityId) {
        DiagnosticNotification notification = getById(id, facilityId);
        notification.setStatus("read");
        notification.setReadAt(LocalDateTime.now());
        repository.save(notification);
    }

    @Override
    public void markAllAsRead(UUID facilityId) {
        List<DiagnosticNotification> unread = getUnread(facilityId);
        LocalDateTime now = LocalDateTime.now();
        for (DiagnosticNotification notification : unread) {
            notification.setStatus("read");
            notification.setReadAt(now);
        }
        repository.saveAll(unread);
    }
}
