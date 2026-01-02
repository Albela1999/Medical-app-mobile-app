package com.medmeeasy.integration.service;

import com.medmeeasy.integration.core.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Integration Manager Service
 * 
 * Central service for managing all third-party integrations.
 * This provides plug-and-play functionality for any external system.
 */
@Slf4j
@Service
public class IntegrationManager {
    
    /**
     * Registry of all available adapters
     */
    private final Map<String, IntegrationAdapter> adapters = new ConcurrentHashMap<>();
    
    /**
     * Configuration store
     */
    private final Map<String, IntegrationConfig> configurations = new ConcurrentHashMap<>();
    
    /**
     * Register a new integration adapter
     * 
     * @param adapter Integration adapter
     */
    public void registerAdapter(IntegrationAdapter adapter) {
        String systemName = adapter.getSystemName().toUpperCase();
        adapters.put(systemName, adapter);
        log.info("Registered integration adapter: {} (version: {})", 
            systemName, adapter.getVersion());
    }
    
    /**
     * Unregister an integration adapter
     * 
     * @param systemName System name
     */
    public void unregisterAdapter(String systemName) {
        IntegrationAdapter adapter = adapters.remove(systemName.toUpperCase());
        if (adapter != null) {
            adapter.shutdown();
            log.info("Unregistered integration adapter: {}", systemName);
        }
    }
    
    /**
     * Configure an integration
     * 
     * @param config Integration configuration
     * @throws IntegrationException if configuration fails
     */
    public void configure(IntegrationConfig config) throws IntegrationException {
        String systemName = config.getSystemName().toUpperCase();
        IntegrationAdapter adapter = adapters.get(systemName);
        
        if (adapter == null) {
            throw new IntegrationException(
                "ADAPTER_NOT_FOUND",
                "No adapter registered for system: " + systemName
            );
        }
        
        adapter.initialize(config);
        configurations.put(systemName, config);
        log.info("Configured integration: {}", systemName);
    }
    
    /**
     * Execute an integration request
     * 
     * @param request Integration request
     * @return Integration response
     */
    public IntegrationResponse execute(IntegrationRequest request) {
        long startTime = System.currentTimeMillis();
        String targetSystem = request.getTargetSystem().toUpperCase();
        
        try {
            // Validate request
            validateRequest(request);
            
            // Get adapter
            IntegrationAdapter adapter = adapters.get(targetSystem);
            if (adapter == null) {
                return buildErrorResponse(
                    request.getRequestId(),
                    IntegrationResponse.ResponseStatus.FAILURE,
                    "No adapter available for system: " + targetSystem,
                    startTime
                );
            }
            
            // Check if adapter is available
            if (!adapter.isAvailable()) {
                return buildErrorResponse(
                    request.getRequestId(),
                    IntegrationResponse.ResponseStatus.FAILURE,
                    "Adapter not available for system: " + targetSystem,
                    startTime
                );
            }
            
            // Execute request
            log.info("Executing {} operation on {} for resource type: {}", 
                request.getOperation(), 
                targetSystem, 
                request.getResourceType());
            
            IntegrationResponse response = adapter.execute(request);
            response.setProcessingTimeMs(System.currentTimeMillis() - startTime);
            
            log.info("Integration request completed: {} - Status: {}, Time: {}ms", 
                request.getRequestId(), 
                response.getStatus(),
                response.getProcessingTimeMs());
            
            return response;
            
        } catch (IntegrationException e) {
            log.error("Integration error for system {}: {}", targetSystem, e.getMessage(), e);
            return buildErrorResponse(
                request.getRequestId(),
                IntegrationResponse.ResponseStatus.FAILURE,
                e.getMessage(),
                startTime
            );
        } catch (Exception e) {
            log.error("Unexpected error executing integration: {}", e.getMessage(), e);
            return buildErrorResponse(
                request.getRequestId(),
                IntegrationResponse.ResponseStatus.FAILURE,
                "Internal error: " + e.getMessage(),
                startTime
            );
        }
    }
    
    /**
     * Execute integration request asynchronously
     * 
     * @param request Integration request
     * @return Request ID for tracking
     */
    public String executeAsync(IntegrationRequest request) {
        String requestId = request.getRequestId();
        
        // Execute in separate thread
        new Thread(() -> {
            IntegrationResponse response = execute(request);
            
            // If callback URL provided, send response
            if (request.getCallbackUrl() != null && !request.getCallbackUrl().isEmpty()) {
                sendCallback(request.getCallbackUrl(), response);
            }
        }).start();
        
        return requestId;
    }
    
    /**
     * Test connection to a system
     * 
     * @param systemName System name
     * @return Connection test result
     */
    public ConnectionTestResult testConnection(String systemName) {
        try {
            IntegrationAdapter adapter = adapters.get(systemName.toUpperCase());
            
            if (adapter == null) {
                return ConnectionTestResult.builder()
                    .success(false)
                    .message("No adapter found for system: " + systemName)
                    .build();
            }
            
            return adapter.testConnection();
            
        } catch (Exception e) {
            log.error("Error testing connection to {}: {}", systemName, e.getMessage());
            return ConnectionTestResult.builder()
                .success(false)
                .message("Connection test failed: " + e.getMessage())
                .build();
        }
    }
    
    /**
     * Get all registered systems
     * 
     * @return List of system names
     */
    public List<String> getRegisteredSystems() {
        return new ArrayList<>(adapters.keySet());
    }
    
    /**
     * Get adapter information
     * 
     * @param systemName System name
     * @return Adapter information
     */
    public Map<String, Object> getAdapterInfo(String systemName) {
        IntegrationAdapter adapter = adapters.get(systemName.toUpperCase());
        
        if (adapter == null) {
            return null;
        }
        
        Map<String, Object> info = new HashMap<>();
        info.put("systemName", adapter.getSystemName());
        info.put("version", adapter.getVersion());
        info.put("available", adapter.isAvailable());
        info.put("supportedResourceTypes", adapter.getSupportedResourceTypes());
        
        return info;
    }
    
    /**
     * Validate integration request
     */
    private void validateRequest(IntegrationRequest request) throws IntegrationException {
        if (request == null) {
            throw new IntegrationException("INVALID_REQUEST", "Request cannot be null");
        }
        
        if (request.getTargetSystem() == null || request.getTargetSystem().isEmpty()) {
            throw new IntegrationException("INVALID_REQUEST", "Target system is required");
        }
        
        if (request.getOperation() == null) {
            throw new IntegrationException("INVALID_REQUEST", "Operation type is required");
        }
        
        if (request.getResourceType() == null) {
            throw new IntegrationException("INVALID_REQUEST", "Resource type is required");
        }
    }
    
    /**
     * Build error response
     */
    private IntegrationResponse buildErrorResponse(
            String requestId, 
            IntegrationResponse.ResponseStatus status,
            String message,
            long startTime) {
        
        return IntegrationResponse.builder()
            .requestId(requestId)
            .status(status)
            .statusCode(500)
            .message(message)
            .timestamp(LocalDateTime.now())
            .processingTimeMs(System.currentTimeMillis() - startTime)
            .errors(Collections.singletonList(
                IntegrationResponse.IntegrationError.builder()
                    .code("INTEGRATION_ERROR")
                    .message(message)
                    .severity("ERROR")
                    .build()
            ))
            .build();
    }
    
    /**
     * Send callback for async operations
     */
    private void sendCallback(String callbackUrl, IntegrationResponse response) {
        try {
            // TODO: Implement HTTP POST to callback URL
            log.info("Sending callback to: {}", callbackUrl);
        } catch (Exception e) {
            log.error("Error sending callback: {}", e.getMessage());
        }
    }
    
    /**
     * Shutdown all adapters
     */
    public void shutdown() {
        log.info("Shutting down integration manager");
        adapters.values().forEach(IntegrationAdapter::shutdown);
        adapters.clear();
        configurations.clear();
    }
}
