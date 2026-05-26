package com.medmeeasy.diagnostic.notification.controller;

import com.medmeeasy.diagnostic.notification.dto.CreateNotificationRequest;
import com.medmeeasy.diagnostic.notification.dto.UpdateNotificationRequest;
import com.medmeeasy.diagnostic.notification.entity.DiagnosticNotification;
import com.medmeeasy.diagnostic.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService service;

    /**
     * Get all notifications
     */
    @GetMapping
    public List<DiagnosticNotification> getAll(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getAll(facilityId);
    }

    /**
     * Get notification by ID
     */
    @GetMapping("/{id}")
    public DiagnosticNotification getById(
            @PathVariable UUID id,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getById(id, facilityId);
    }

    /**
     * Create new notification
    */
    @PostMapping
    public DiagnosticNotification create(
            @RequestBody CreateNotificationRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.create(request, facilityId);
    }

    /**
     * Update notification
     */
    @PutMapping("/{id}")
    public DiagnosticNotification update(
            @PathVariable UUID id,
            @RequestBody UpdateNotificationRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.update(id, request, facilityId);
    }

    /**
     * Delete notification
     */
    @DeleteMapping("/{id}")
    public void delete(
            @PathVariable UUID id,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        service.delete(id, facilityId);
    }

    /**
     * Get unread notifications
     */
    @GetMapping("/unread")
    public List<DiagnosticNotification> getUnread(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getUnread(facilityId);
    }

    /**
     * Mark notification as read
     */
    @PutMapping("/{id}/read")
    public DiagnosticNotification markAsRead(
            @PathVariable UUID id,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        service.markAsRead(id, facilityId);
        return service.getById(id, facilityId);
    }

    /**
     * Mark all notifications as read
     */
    @PutMapping("/read-all")
    public void markAllAsRead(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        service.markAllAsRead(facilityId);
    }
}


