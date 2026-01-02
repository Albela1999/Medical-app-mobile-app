package com.medmeeasy.integration.controller;

import com.medmeeasy.integration.core.*;
import com.medmeeasy.integration.service.IntegrationManager;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Integration REST Controller
 * 
 * Provides REST endpoints for third-party system integrations.
 * Supports plug-and-play integration with Epic, Practo, Clinicia, Dokmok, and others.
 */
@Slf4j
@RestController
@RequestMapping("/api/integration")
@RequiredArgsConstructor
@Tag(name = "Integration API", description = "Third-party system integration endpoints")
public class IntegrationController {
    
    private final IntegrationManager integrationManager;
    
    /**
     * Execute integration request
     * 
     * POST /api/integration/execute
     */
    @PostMapping("/execute")
    @Operation(summary = "Execute integration request", 
               description = "Execute a synchronous integration request to a third-party system")
    public ResponseEntity<IntegrationResponse> execute(@RequestBody IntegrationRequest request) {
        try {
            // Generate request ID if not provided
            if (request.getRequestId() == null || request.getRequestId().isEmpty()) {
                request.setRequestId(UUID.randomUUID().toString());
            }
            
            // Set timestamp
            if (request.getTimestamp() == null) {
                request.setTimestamp(LocalDateTime.now());
            }
            
            log.info("Received integration request: {} for system: {}", 
                request.getRequestId(), 
                request.getTargetSystem());
            
            IntegrationResponse response = integrationManager.execute(request);
            
            HttpStatus httpStatus = mapResponseStatus(response.getStatus());
            return ResponseEntity.status(httpStatus).body(response);
            
        } catch (Exception e) {
            log.error("Error executing integration request: {}", e.getMessage(), e);
            
            IntegrationResponse errorResponse = IntegrationResponse.builder()
                .requestId(request.getRequestId())
                .status(IntegrationResponse.ResponseStatus.FAILURE)
                .statusCode(500)
                .message("Internal server error: " + e.getMessage())
                .timestamp(LocalDateTime.now())
                .build();
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorResponse);
        }
    }
    
    /**
     * Execute async integration request
     * 
     * POST /api/integration/execute/async
     */
    @PostMapping("/execute/async")
    @Operation(summary = "Execute async integration request", 
               description = "Execute an asynchronous integration request with callback")
    public ResponseEntity<Map<String, String>> executeAsync(@RequestBody IntegrationRequest request) {
        try {
            // Generate request ID if not provided
            if (request.getRequestId() == null || request.getRequestId().isEmpty()) {
                request.setRequestId(UUID.randomUUID().toString());
            }
            
            String requestId = integrationManager.executeAsync(request);
            
            return ResponseEntity.accepted()
                .body(Map.of(
                    "requestId", requestId,
                    "status", "ACCEPTED",
                    "message", "Request accepted for async processing"
                ));
                
        } catch (Exception e) {
            log.error("Error submitting async request: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "status", "ERROR",
                    "message", e.getMessage()
                ));
        }
    }
    
    /**
     * Test connection to a system
     * 
     * GET /api/integration/test/{systemName}
     */
    @GetMapping("/test/{systemName}")
    @Operation(summary = "Test connection", 
               description = "Test connection to a third-party system")
    public ResponseEntity<ConnectionTestResult> testConnection(@PathVariable String systemName) {
        try {
            ConnectionTestResult result = integrationManager.testConnection(systemName);
            
            HttpStatus status = result.getSuccess() ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
            return ResponseEntity.status(status).body(result);
            
        } catch (Exception e) {
            log.error("Error testing connection: {}", e.getMessage(), e);
            
            ConnectionTestResult errorResult = ConnectionTestResult.builder()
                .success(false)
                .message("Connection test failed: " + e.getMessage())
                .build();
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorResult);
        }
    }
    
    /**
     * Get registered systems
     * 
     * GET /api/integration/systems
     */
    @GetMapping("/systems")
    @Operation(summary = "Get registered systems", 
               description = "Get list of all registered third-party systems")
    public ResponseEntity<List<String>> getRegisteredSystems() {
        List<String> systems = integrationManager.getRegisteredSystems();
        return ResponseEntity.ok(systems);
    }
    
    /**
     * Get adapter information
     * 
     * GET /api/integration/systems/{systemName}
     */
    @GetMapping("/systems/{systemName}")
    @Operation(summary = "Get adapter info", 
               description = "Get detailed information about a specific adapter")
    public ResponseEntity<?> getAdapterInfo(@PathVariable String systemName) {
        Map<String, Object> info = integrationManager.getAdapterInfo(systemName);
        
        if (info == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of(
                    "error", "System not found",
                    "message", "No adapter registered for: " + systemName
                ));
        }
        
        return ResponseEntity.ok(info);
    }
    
    /**
     * Configure integration
     * 
     * POST /api/integration/configure
     */
    @PostMapping("/configure")
    @Operation(summary = "Configure integration", 
               description = "Configure an integration with a third-party system")
    public ResponseEntity<?> configure(@RequestBody IntegrationConfig config) {
        try {
            integrationManager.configure(config);
            
            return ResponseEntity.ok(Map.of(
                "status", "SUCCESS",
                "message", "Integration configured: " + config.getSystemName()
            ));
            
        } catch (IntegrationException e) {
            log.error("Error configuring integration: {}", e.getMessage(), e);
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of(
                    "status", "ERROR",
                    "message", e.getMessage(),
                    "errorCode", e.getErrorCode() != null ? e.getErrorCode() : "CONFIGURATION_ERROR"
                ));
        }
    }
    
    /**
     * Map response status to HTTP status
     */
    private HttpStatus mapResponseStatus(IntegrationResponse.ResponseStatus status) {
        return switch (status) {
            case SUCCESS -> HttpStatus.OK;
            case PARTIAL_SUCCESS -> HttpStatus.MULTI_STATUS;
            case PENDING -> HttpStatus.ACCEPTED;
            case NOT_FOUND -> HttpStatus.NOT_FOUND;
            case VALIDATION_ERROR -> HttpStatus.BAD_REQUEST;
            case AUTHENTICATION_ERROR -> HttpStatus.UNAUTHORIZED;
            case AUTHORIZATION_ERROR -> HttpStatus.FORBIDDEN;
            case CONFLICT -> HttpStatus.CONFLICT;
            case RATE_LIMIT_EXCEEDED -> HttpStatus.TOO_MANY_REQUESTS;
            case TIMEOUT -> HttpStatus.GATEWAY_TIMEOUT;
            default -> HttpStatus.INTERNAL_SERVER_ERROR;
        };
    }
}
