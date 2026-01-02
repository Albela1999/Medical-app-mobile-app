package com.medmeeasy.patientportal.model.entity;

import com.medmeeasy.patientportal.model.enums.NotificationType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Notification Entity - Maps to notifications.patient_notifications table
 */
@Entity
@Table(name = "patient_notifications", schema = "notifications")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "notification_id", updatable = false, nullable = false)
    private UUID notificationId;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Notification Type
    @Enumerated(EnumType.STRING)
    @Column(name = "notification_type", nullable = false, length = 100)
    private NotificationType notificationType;

    // Content
    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "message", columnDefinition = "TEXT", nullable = false)
    private String message;

    // Priority
    @Column(name = "priority", length = 50)
    @Builder.Default
    private String priority = "NORMAL"; // LOW, NORMAL, HIGH, URGENT

    // Delivery Channels
    @Column(name = "send_email", nullable = false)
    @Builder.Default
    private Boolean sendEmail = true;

    @Column(name = "send_sms", nullable = false)
    @Builder.Default
    private Boolean sendSms = false;

    @Column(name = "send_push", nullable = false)
    @Builder.Default
    private Boolean sendPush = true;

    // Status
    @Column(name = "is_read", nullable = false)
    @Builder.Default
    private Boolean isRead = false;

    @Column(name = "read_at")
    private LocalDateTime readAt;

    @Column(name = "is_sent", nullable = false)
    @Builder.Default
    private Boolean isSent = false;

    @Column(name = "sent_at")
    private LocalDateTime sentAt;

    // Delivery Status per Channel
    @Column(name = "email_sent", nullable = false)
    @Builder.Default
    private Boolean emailSent = false;

    @Column(name = "email_sent_at")
    private LocalDateTime emailSentAt;

    @Column(name = "sms_sent", nullable = false)
    @Builder.Default
    private Boolean smsSent = false;

    @Column(name = "sms_sent_at")
    private LocalDateTime smsSentAt;

    @Column(name = "push_sent", nullable = false)
    @Builder.Default
    private Boolean pushSent = false;

    @Column(name = "push_sent_at")
    private LocalDateTime pushSentAt;

    // Related Entity References
    @Column(name = "related_entity_type", length = 100)
    private String relatedEntityType; // e.g., "Appointment", "Billing"

    @Column(name = "related_entity_id")
    private UUID relatedEntityId;

    // Action URL
    @Column(name = "action_url", length = 500)
    private String actionUrl; // Deep link to specific page

    @Column(name = "action_label", length = 100)
    private String actionLabel; // e.g., "View Appointment", "Pay Now"

    // Scheduling
    @Column(name = "scheduled_for")
    private LocalDateTime scheduledFor;

    @Column(name = "expires_at")
    private LocalDateTime expiresAt;

    // Additional Data
    @Column(name = "metadata", columnDefinition = "TEXT")
    private String metadata; // JSON for additional data

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    // Business Methods
    public boolean isUnread() {
        return !isRead;
    }

    public boolean isExpired() {
        return expiresAt != null && expiresAt.isBefore(LocalDateTime.now());
    }

    public boolean shouldSendNow() {
        if (scheduledFor == null) {
            return true;
        }
        return scheduledFor.isBefore(LocalDateTime.now());
    }

    public boolean isUrgent() {
        return "URGENT".equalsIgnoreCase(priority) || "HIGH".equalsIgnoreCase(priority);
    }

    public void markAsRead() {
        this.isRead = true;
        this.readAt = LocalDateTime.now();
    }

    public void markAsSent() {
        this.isSent = true;
        this.sentAt = LocalDateTime.now();
    }

    public void markEmailSent() {
        this.emailSent = true;
        this.emailSentAt = LocalDateTime.now();
        updateSentStatus();
    }

    public void markSmsSent() {
        this.smsSent = true;
        this.smsSentAt = LocalDateTime.now();
        updateSentStatus();
    }

    public void markPushSent() {
        this.pushSent = true;
        this.pushSentAt = LocalDateTime.now();
        updateSentStatus();
    }

    private void updateSentStatus() {
        boolean allSent = true;
        if (sendEmail && !emailSent) allSent = false;
        if (sendSms && !smsSent) allSent = false;
        if (sendPush && !pushSent) allSent = false;
        
        if (allSent) {
            markAsSent();
        }
    }

    public boolean requiresEmail() {
        return sendEmail && !emailSent;
    }

    public boolean requiresSms() {
        return sendSms && !smsSent;
    }

    public boolean requiresPush() {
        return sendPush && !pushSent;
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (priority == null) {
            priority = "NORMAL";
        }
        if (isRead == null) {
            isRead = false;
        }
        if (isSent == null) {
            isSent = false;
        }
        if (sendEmail == null) {
            sendEmail = true;
        }
        if (sendSms == null) {
            sendSms = false;
        }
        if (sendPush == null) {
            sendPush = true;
        }
    }
}
