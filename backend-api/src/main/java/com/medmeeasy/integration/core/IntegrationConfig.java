package com.medmeeasy.integration.core;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * Integration Configuration
 * 
 * Configuration parameters for third-party integrations.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntegrationConfig {
    
    /**
     * System identifier
     */
    private String systemId;
    
    /**
     * System name
     */
    private String systemName;
    
    /**
     * Base URL/endpoint
     */
    private String baseUrl;
    
    /**
     * API version
     */
    private String apiVersion;
    
    /**
     * Enabled/disabled flag
     */
    private Boolean enabled;
    
    /**
     * Connection timeout (milliseconds)
     */
    private Integer connectionTimeout;
    
    /**
     * Read timeout (milliseconds)
     */
    private Integer readTimeout;
    
    /**
     * Max retry attempts
     */
    private Integer maxRetries;
    
    /**
     * Retry delay (milliseconds)
     */
    private Integer retryDelay;
    
    /**
     * Rate limit (requests per minute)
     */
    private Integer rateLimit;
    
    /**
     * Enable SSL verification
     */
    private Boolean verifySsl;
    
    /**
     * Custom configuration properties
     */
    private Map<String, String> properties;
    
    /**
     * Mapping configuration for field transformations
     */
    private Map<String, String> fieldMappings;
    
    /**
     * Default credentials (can be overridden per request)
     */
    private IntegrationCredentials defaultCredentials;
}
