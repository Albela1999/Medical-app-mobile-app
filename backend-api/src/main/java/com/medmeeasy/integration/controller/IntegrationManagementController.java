package com.medmeeasy.integration.controller;

import com.medmeeasy.integration.service.ConnectionPoolManager;
import com.medmeeasy.integration.service.DataSyncManager;
import com.medmeeasy.integration.service.WebhookManager;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Integration Management Controller
 * 
 * Additional endpoints for managing integrations, webhooks, and data synchronization.
 * These ensure smooth operation with external healthcare systems.
 */
@Slf4j
@RestController
@RequestMapping("/api/integration/manage")
@RequiredArgsConstructor
@Tag(name = "Integration Management", description = "Manage integrations, webhooks, and sync")
public class IntegrationManagementController {
    
    private final ConnectionPoolManager connectionPoolManager;
    private final WebhookManager webhookManager;
    private final DataSyncManager dataSyncManager;
    
    // ==================== Connection Pool Management ====================
    
    /**
     * Get connection pool statistics
     * 
     * GET /api/integration/manage/pools/stats
     */
    @GetMapping("/pools/stats")
    @Operation(summary = "Get pool statistics", description = "Get connection pool statistics for all systems")
    public ResponseEntity<Map<String, ConnectionPoolManager.PoolStatistics>> getPoolStatistics() {
        return ResponseEntity.ok(connectionPoolManager.getPoolStatistics());
    }
    
    // ==================== Webhook Management ====================
    
    /**
     * Register webhook
     * 
     * POST /api/integration/manage/webhooks
     */
    @PostMapping("/webhooks")
    @Operation(summary = "Register webhook", description = "Register a webhook for real-time event notifications")
    public ResponseEntity<Map<String, String>> registerWebhook(
            @RequestBody WebhookManager.WebhookRegistration registration) {
        try {
            String webhookId = webhookManager.registerWebhook(registration);
            
            return ResponseEntity.ok(Map.of(
                "webhookId", webhookId,
                "message", "Webhook registered successfully",
                "callbackUrl", "/api/integration/webhooks/" + webhookId
            ));
        } catch (Exception e) {
            log.error("Error registering webhook: {}", e.getMessage(), e);
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Get webhook
     * 
     * GET /api/integration/manage/webhooks/{webhookId}
     */
    @GetMapping("/webhooks/{webhookId}")
    @Operation(summary = "Get webhook", description = "Get webhook configuration by ID")
    public ResponseEntity<?> getWebhook(@PathVariable String webhookId) {
        WebhookManager.WebhookRegistration webhook = webhookManager.getWebhook(webhookId);
        if (webhook == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(webhook);
    }
    
    /**
     * List webhooks for system
     * 
     * GET /api/integration/manage/webhooks/system/{systemName}
     */
    @GetMapping("/webhooks/system/{systemName}")
    @Operation(summary = "List webhooks for system", description = "Get all webhooks for a specific system")
    public ResponseEntity<List<WebhookManager.WebhookRegistration>> getWebhooksForSystem(
            @PathVariable String systemName) {
        return ResponseEntity.ok(webhookManager.getWebhooksForSystem(systemName));
    }
    
    /**
     * Get all active webhooks
     * 
     * GET /api/integration/manage/webhooks
     */
    @GetMapping("/webhooks")
    @Operation(summary = "List all webhooks", description = "Get all active webhooks")
    public ResponseEntity<List<WebhookManager.WebhookRegistration>> getAllWebhooks() {
        return ResponseEntity.ok(webhookManager.getAllActiveWebhooks());
    }
    
    /**
     * Delete webhook
     * 
     * DELETE /api/integration/manage/webhooks/{webhookId}
     */
    @DeleteMapping("/webhooks/{webhookId}")
    @Operation(summary = "Delete webhook", description = "Unregister a webhook")
    public ResponseEntity<?> deleteWebhook(@PathVariable String webhookId) {
        boolean removed = webhookManager.unregisterWebhook(webhookId);
        if (removed) {
            return ResponseEntity.ok(Map.of("message", "Webhook deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
    
    /**
     * Activate/deactivate webhook
     * 
     * PUT /api/integration/manage/webhooks/{webhookId}/active
     */
    @PutMapping("/webhooks/{webhookId}/active")
    @Operation(summary = "Toggle webhook", description = "Activate or deactivate a webhook")
    public ResponseEntity<?> setWebhookActive(
            @PathVariable String webhookId,
            @RequestParam boolean active) {
        boolean updated = webhookManager.setWebhookActive(webhookId, active);
        if (updated) {
            return ResponseEntity.ok(Map.of(
                "message", "Webhook " + (active ? "activated" : "deactivated")
            ));
        }
        return ResponseEntity.notFound().build();
    }
    
    /**
     * Get webhook event history
     * 
     * GET /api/integration/manage/webhooks/{webhookId}/events
     */
    @GetMapping("/webhooks/{webhookId}/events")
    @Operation(summary = "Get webhook events", description = "Get event history for a webhook")
    public ResponseEntity<List<WebhookManager.WebhookEvent>> getWebhookEvents(
            @PathVariable String webhookId,
            @RequestParam(defaultValue = "50") int limit) {
        return ResponseEntity.ok(webhookManager.getEventHistory(webhookId, limit));
    }
    
    // ==================== Data Synchronization Management ====================
    
    /**
     * Configure sync
     * 
     * POST /api/integration/manage/sync
     */
    @PostMapping("/sync")
    @Operation(summary = "Configure sync", description = "Configure data synchronization for a system")
    public ResponseEntity<Map<String, String>> configureSync(
            @RequestBody DataSyncManager.SyncConfiguration config) {
        try {
            String syncId = dataSyncManager.configureSyn(config);
            
            return ResponseEntity.ok(Map.of(
                "syncId", syncId,
                "message", "Sync configured successfully"
            ));
        } catch (Exception e) {
            log.error("Error configuring sync: {}", e.getMessage(), e);
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Execute sync manually
     * 
     * POST /api/integration/manage/sync/{syncId}/execute
     */
    @PostMapping("/sync/{syncId}/execute")
    @Operation(summary = "Execute sync", description = "Manually trigger data synchronization")
    public ResponseEntity<DataSyncManager.SyncResult> executeSync(@PathVariable String syncId) {
        DataSyncManager.SyncResult result = dataSyncManager.executeSync(syncId);
        return ResponseEntity.ok(result);
    }
    
    /**
     * Get sync status
     * 
     * GET /api/integration/manage/sync/{syncId}/status
     */
    @GetMapping("/sync/{syncId}/status")
    @Operation(summary = "Get sync status", description = "Get current synchronization status")
    public ResponseEntity<?> getSyncStatus(@PathVariable String syncId) {
        DataSyncManager.SyncStatus status = dataSyncManager.getSyncStatus(syncId);
        if (status == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(status);
    }
    
    /**
     * List all sync configs
     * 
     * GET /api/integration/manage/sync
     */
    @GetMapping("/sync")
    @Operation(summary = "List sync configs", description = "Get all synchronization configurations")
    public ResponseEntity<List<DataSyncManager.SyncConfiguration>> getAllSyncConfigs() {
        return ResponseEntity.ok(dataSyncManager.getAllSyncConfigs());
    }
    
    /**
     * Enable/disable auto sync
     * 
     * PUT /api/integration/manage/sync/{syncId}/auto
     */
    @PutMapping("/sync/{syncId}/auto")
    @Operation(summary = "Toggle auto sync", description = "Enable or disable automatic synchronization")
    public ResponseEntity<?> setAutoSync(
            @PathVariable String syncId,
            @RequestParam boolean enabled) {
        boolean updated = dataSyncManager.setAutoSync(syncId, enabled);
        if (updated) {
            return ResponseEntity.ok(Map.of(
                "message", "Auto sync " + (enabled ? "enabled" : "disabled")
            ));
        }
        return ResponseEntity.notFound().build();
    }
    
    /**
     * Delete sync config
     * 
     * DELETE /api/integration/manage/sync/{syncId}
     */
    @DeleteMapping("/sync/{syncId}")
    @Operation(summary = "Delete sync config", description = "Remove synchronization configuration")
    public ResponseEntity<?> deleteSyncConfig(@PathVariable String syncId) {
        boolean removed = dataSyncManager.removeSyncConfig(syncId);
        if (removed) {
            return ResponseEntity.ok(Map.of("message", "Sync config deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
    
    // ==================== Health & Monitoring ====================
    
    /**
     * Get overall integration health
     * 
     * GET /api/integration/manage/health
     */
    @GetMapping("/health")
    @Operation(summary = "Integration health", description = "Get overall integration module health status")
    public ResponseEntity<Map<String, Object>> getIntegrationHealth() {
        Map<String, ConnectionPoolManager.PoolStatistics> poolStats = connectionPoolManager.getPoolStatistics();
        
        long totalConnections = poolStats.values().stream()
            .mapToLong(ConnectionPoolManager.PoolStatistics::getTotalConnections)
            .sum();
        
        long healthySystems = poolStats.values().stream()
            .filter(ConnectionPoolManager.PoolStatistics::isHealthy)
            .count();
        
        int activeWebhooks = webhookManager.getAllActiveWebhooks().size();
        int activeSyncs = (int) dataSyncManager.getAllSyncConfigs().stream()
            .filter(DataSyncManager.SyncConfiguration::isAutoSync)
            .count();
        
        return ResponseEntity.ok(Map.of(
            "status", "HEALTHY",
            "totalSystems", poolStats.size(),
            "healthySystems", healthySystems,
            "totalConnections", totalConnections,
            "activeWebhooks", activeWebhooks,
            "activeSyncs", activeSyncs,
            "timestamp", java.time.LocalDateTime.now()
        ));
    }
}
