package com.medmeeasy.integration.controller;

import com.medmeeasy.integration.service.WebhookManager;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Webhook Receiver Controller
 * 
 * Receives webhook events from external healthcare systems.
 * This endpoint should be registered with external systems (Epic, Practo, etc.)
 * so they can send real-time updates to our patient app.
 * 
 * Example URLs to give to external systems:
 * - Epic: https://your-app.com/api/integration/webhooks/{webhookId}
 * - Practo: https://your-app.com/api/integration/webhooks/{webhookId}
 * - Any system: https://your-app.com/api/integration/webhooks/{webhookId}
 */
@Slf4j
@RestController
@RequestMapping("/api/integration/webhooks")
@RequiredArgsConstructor
@Tag(name = "Webhook Receiver", description = "Receive webhook events from external systems")
public class WebhookReceiverController {
    
    private final WebhookManager webhookManager;
    
    /**
     * Receive webhook event
     * 
     * POST /api/integration/webhooks/{webhookId}
     * 
     * This endpoint receives events from external healthcare systems.
     * Give this URL to external systems when registering webhooks.
     */
    @PostMapping("/{webhookId}")
    @Operation(
        summary = "Receive webhook event",
        description = "Endpoint for external systems to send webhook events. " +
                     "Register this URL with external healthcare systems."
    )
    public ResponseEntity<?> receiveWebhook(
            @PathVariable String webhookId,
            @RequestBody Map<String, Object> payload,
            @RequestHeader Map<String, String> headers) {
        
        log.info("Received webhook event for: {}", webhookId);
        log.debug("Payload: {}", payload);
        log.debug("Headers: {}", headers);
        
        try {
            WebhookManager.WebhookProcessingResult result = 
                webhookManager.processWebhookEvent(webhookId, payload);
            
            if (result.isSuccess()) {
                return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", result.getMessage(),
                    "eventId", result.getEventId(),
                    "processingTime", result.getProcessingTimeMs() + "ms"
                ));
            } else {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", result.getMessage()
                ));
            }
            
        } catch (Exception e) {
            log.error("Error processing webhook {}: {}", webhookId, e.getMessage(), e);
            return ResponseEntity.internalServerError().body(Map.of(
                "success", false,
                "message", "Internal server error: " + e.getMessage()
            ));
        }
    }
    
    /**
     * Receive webhook event (GET for verification)
     * 
     * GET /api/integration/webhooks/{webhookId}
     * 
     * Some systems (like Epic) send a GET request to verify the webhook endpoint.
     * This handles verification requests.
     */
    @GetMapping("/{webhookId}")
    @Operation(
        summary = "Verify webhook endpoint",
        description = "Verification endpoint for external systems. " +
                     "Some systems send GET requests to verify the webhook is active."
    )
    public ResponseEntity<?> verifyWebhook(
            @PathVariable String webhookId,
            @RequestParam(required = false) String challenge) {
        
        log.info("Webhook verification request for: {}", webhookId);
        
        WebhookManager.WebhookRegistration webhook = webhookManager.getWebhook(webhookId);
        
        if (webhook == null) {
            return ResponseEntity.notFound().build();
        }
        
        if (!webhook.isActive()) {
            return ResponseEntity.status(503).body(Map.of(
                "message", "Webhook inactive"
            ));
        }
        
        // Return challenge for verification (Epic, Facebook-style)
        if (challenge != null) {
            return ResponseEntity.ok(Map.of(
                "challenge", challenge
            ));
        }
        
        return ResponseEntity.ok(Map.of(
            "status", "active",
            "webhookId", webhookId,
            "systemName", webhook.getSystemName()
        ));
    }
    
    /**
     * Health check endpoint for webhooks
     * 
     * GET /api/integration/webhooks/health
     */
    @GetMapping("/health")
    @Operation(summary = "Webhook health check", description = "Check webhook receiver health")
    public ResponseEntity<?> health() {
        return ResponseEntity.ok(Map.of(
            "status", "HEALTHY",
            "service", "webhook-receiver",
            "timestamp", java.time.LocalDateTime.now()
        ));
    }
}
