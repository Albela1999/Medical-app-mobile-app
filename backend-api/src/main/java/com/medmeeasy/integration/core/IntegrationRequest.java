package com.medmeeasy.integration.core;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Universal Integration Request
 * 
 * Standard request format for all third-party integrations.
 * This allows the plug-and-play module to work with any external system.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntegrationRequest {
    
    /**
     * Unique request identifier
     */
    private String requestId;
    
    /**
     * Source system identifier (e.g., "MEDMEEASY", "EPIC", "PRACTO")
     */
    private String sourceSystem;
    
    /**
     * Target system identifier
     */
    private String targetSystem;
    
    /**
     * Operation type (CREATE, READ, UPDATE, DELETE, SEARCH)
     */
    private OperationType operation;
    
    /**
     * Resource type (PATIENT, APPOINTMENT, PRACTITIONER, OBSERVATION, etc.)
     */
    private ResourceType resourceType;
    
    /**
     * Resource identifier (for READ, UPDATE, DELETE operations)
     */
    private String resourceId;
    
    /**
     * Request payload (resource data in standard format)
     */
    private Map<String, Object> payload;
    
    /**
     * Search/filter parameters
     */
    private Map<String, String> parameters;
    
    /**
     * Authentication credentials
     */
    private IntegrationCredentials credentials;
    
    /**
     * Request timestamp
     */
    private LocalDateTime timestamp;
    
    /**
     * Additional metadata
     */
    private Map<String, String> metadata;
    
    /**
     * Idempotency key for duplicate prevention
     */
    private String idempotencyKey;
    
    /**
     * Callback URL for async operations
     */
    private String callbackUrl;
    
    public enum OperationType {
        CREATE,
        READ,
        UPDATE,
        DELETE,
        SEARCH,
        SYNC,
        VALIDATE
    }
    
    public enum ResourceType {
        PATIENT,
        PRACTITIONER,
        APPOINTMENT,
        OBSERVATION,
        PRESCRIPTION,
        LAB_RESULT,
        VITAL_SIGN,
        ALLERGY,
        CONDITION,
        MEDICATION,
        BILLING,
        INSURANCE,
        DOCUMENT,
        CUSTOM
    }
}
