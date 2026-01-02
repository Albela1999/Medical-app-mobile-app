package com.medmeeasy.integration.service;

import com.medmeeasy.integration.core.IntegrationRequest;
import com.medmeeasy.integration.core.IntegrationResponse;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Webhook Manager Service
 * 
 * Manages webhooks for real-time data synchronization with external healthcare systems.
 * Enables external systems to push updates to our patient app automatically.
 * 
 * Use Cases:
 * - Real-time appointment updates from Practo
 * - Patient record changes from Epic
 * - Lab results from external systems
 * - Prescription updates from pharmacies
 */
@Slf4j
@Service
public class WebhookManager {
    
    private final Map<String, WebhookRegistration> webhooks = new ConcurrentHashMap<>();
    private final Map<String, List<WebhookEvent>> eventHistory = new ConcurrentHashMap<>();
    
    /**
     * Register a webhook for a system
     */
    public String registerWebhook(WebhookRegistration registration) {
        String webhookId = UUID.randomUUID().toString();
        registration.setWebhookId(webhookId);
        registration.setCreatedAt(LocalDateTime.now());
        registration.setActive(true);
        
        webhooks.put(webhookId, registration);
        log.info("Registered webhook {} for system: {} on event: {}", 
            webhookId, registration.getSystemName(), registration.getEventType());
        
        return webhookId;
    }
    
    /**
     * Unregister a webhook
     */
    public boolean unregisterWebhook(String webhookId) {
        WebhookRegistration removed = webhooks.remove(webhookId);
        if (removed != null) {
            log.info("Unregistered webhook: {}", webhookId);
            return true;
        }
        return false;
    }
    
    /**
     * Process incoming webhook event
     */
    public WebhookProcessingResult processWebhookEvent(String webhookId, Map<String, Object> payload) {
        long startTime = System.currentTimeMillis();
        
        WebhookRegistration webhook = webhooks.get(webhookId);
        if (webhook == null) {
            log.warn("Webhook not found: {}", webhookId);
            return WebhookProcessingResult.builder()
                .success(false)
                .message("Webhook not found")
                .build();
        }
        
        if (!webhook.isActive()) {
            log.warn("Webhook inactive: {}", webhookId);
            return WebhookProcessingResult.builder()
                .success(false)
                .message("Webhook inactive")
                .build();
        }
        
        try {
            // Validate signature if configured
            if (webhook.getSecret() != null && !validateSignature(payload, webhook.getSecret())) {
                log.warn("Invalid webhook signature for: {}", webhookId);
                return WebhookProcessingResult.builder()
                    .success(false)
                    .message("Invalid signature")
                    .build();
            }
            
            // Create event record
            WebhookEvent event = WebhookEvent.builder()
                .eventId(UUID.randomUUID().toString())
                .webhookId(webhookId)
                .systemName(webhook.getSystemName())
                .eventType(webhook.getEventType())
                .payload(payload)
                .receivedAt(LocalDateTime.now())
                .processed(false)
                .build();
            
            // Store event
            eventHistory.computeIfAbsent(webhookId, k -> new ArrayList<>()).add(event);
            
            // Process event based on type
            processEvent(event, webhook);
            
            event.setProcessed(true);
            event.setProcessedAt(LocalDateTime.now());
            
            long processingTime = System.currentTimeMillis() - startTime;
            
            log.info("Processed webhook event {} from {} in {}ms", 
                event.getEventId(), webhook.getSystemName(), processingTime);
            
            return WebhookProcessingResult.builder()
                .success(true)
                .message("Event processed successfully")
                .eventId(event.getEventId())
                .processingTimeMs(processingTime)
                .build();
            
        } catch (Exception e) {
            log.error("Error processing webhook event: {}", e.getMessage(), e);
            return WebhookProcessingResult.builder()
                .success(false)
                .message("Processing error: " + e.getMessage())
                .build();
        }
    }
    
    /**
     * Get webhook by ID
     */
    public WebhookRegistration getWebhook(String webhookId) {
        return webhooks.get(webhookId);
    }
    
    /**
     * Get all webhooks for a system
     */
    public List<WebhookRegistration> getWebhooksForSystem(String systemName) {
        return webhooks.values().stream()
            .filter(w -> w.getSystemName().equalsIgnoreCase(systemName))
            .toList();
    }
    
    /**
     * Get all active webhooks
     */
    public List<WebhookRegistration> getAllActiveWebhooks() {
        return webhooks.values().stream()
            .filter(WebhookRegistration::isActive)
            .toList();
    }
    
    /**
     * Get event history for a webhook
     */
    public List<WebhookEvent> getEventHistory(String webhookId, int limit) {
        List<WebhookEvent> events = eventHistory.getOrDefault(webhookId, new ArrayList<>());
        return events.stream()
            .sorted(Comparator.comparing(WebhookEvent::getReceivedAt).reversed())
            .limit(limit)
            .toList();
    }
    
    /**
     * Activate/deactivate webhook
     */
    public boolean setWebhookActive(String webhookId, boolean active) {
        WebhookRegistration webhook = webhooks.get(webhookId);
        if (webhook != null) {
            webhook.setActive(active);
            log.info("Webhook {} set to {}", webhookId, active ? "active" : "inactive");
            return true;
        }
        return false;
    }
    
    /**
     * Validate webhook signature
     */
    private boolean validateSignature(Map<String, Object> payload, String secret) {
        // Implement HMAC signature validation
        // This is a placeholder - implement actual validation based on external system requirements
        return true;
    }
    
    /**
     * Process webhook event based on type
     */
    private void processEvent(WebhookEvent event, WebhookRegistration webhook) {
        switch (webhook.getEventType()) {
            case APPOINTMENT_CREATED:
            case APPOINTMENT_UPDATED:
            case APPOINTMENT_CANCELLED:
                processAppointmentEvent(event);
                break;
            case PATIENT_CREATED:
            case PATIENT_UPDATED:
                processPatientEvent(event);
                break;
            case LAB_RESULT_AVAILABLE:
                processLabResultEvent(event);
                break;
            case PRESCRIPTION_CREATED:
                processPrescriptionEvent(event);
                break;
            case CUSTOM:
                processCustomEvent(event, webhook);
                break;
            default:
                log.debug("Unhandled event type: {}", webhook.getEventType());
        }
    }
    
    private void processAppointmentEvent(WebhookEvent event) {
        log.info("Processing appointment event: {}", event.getEventType());
        // TODO: Update appointment in database
        // TODO: Notify patient via notification service
        // TODO: Update calendar
    }
    
    private void processPatientEvent(WebhookEvent event) {
        log.info("Processing patient event: {}", event.getEventType());
        // TODO: Update patient record in database
        // TODO: Trigger data sync if needed
    }
    
    private void processLabResultEvent(WebhookEvent event) {
        log.info("Processing lab result event");
        // TODO: Store lab result
        // TODO: Notify patient and doctor
        // TODO: Update health records
    }
    
    private void processPrescriptionEvent(WebhookEvent event) {
        log.info("Processing prescription event");
        // TODO: Store prescription
        // TODO: Notify patient
        // TODO: Integrate with pharmacy systems
    }
    
    private void processCustomEvent(WebhookEvent event, WebhookRegistration webhook) {
        log.info("Processing custom event from {}", webhook.getSystemName());
        // TODO: Custom event processing based on system requirements
    }
    
    /**
     * Webhook Registration
     */
    @Data
    public static class WebhookRegistration {
        private String webhookId;
        private String systemName;
        private EventType eventType;
        private String callbackUrl; // Our endpoint URL to give to external system
        private String secret; // For signature validation
        private Map<String, String> headers; // Custom headers for validation
        private boolean active;
        private LocalDateTime createdAt;
        private LocalDateTime lastTriggeredAt;
        private long totalEvents;
    }
    
    /**
     * Webhook Event
     */
    @Data
    @lombok.Builder
    public static class WebhookEvent {
        private String eventId;
        private String webhookId;
        private String systemName;
        private EventType eventType;
        private Map<String, Object> payload;
        private LocalDateTime receivedAt;
        private boolean processed;
        private LocalDateTime processedAt;
        private String errorMessage;
    }
    
    /**
     * Webhook Processing Result
     */
    @Data
    @lombok.Builder
    public static class WebhookProcessingResult {
        private boolean success;
        private String message;
        private String eventId;
        private Long processingTimeMs;
    }
    
    /**
     * Event Types
     */
    public enum EventType {
        APPOINTMENT_CREATED,
        APPOINTMENT_UPDATED,
        APPOINTMENT_CANCELLED,
        PATIENT_CREATED,
        PATIENT_UPDATED,
        PATIENT_DELETED,
        LAB_RESULT_AVAILABLE,
        PRESCRIPTION_CREATED,
        PRESCRIPTION_UPDATED,
        BILLING_UPDATED,
        INSURANCE_VERIFIED,
        DOCUMENT_UPLOADED,
        CUSTOM
    }
}
