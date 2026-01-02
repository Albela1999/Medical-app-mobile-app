package com.medmeeasy.integration.core;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Connection Test Result
 * 
 * Result of testing connection to external system.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConnectionTestResult {
    
    /**
     * Test success flag
     */
    private Boolean success;
    
    /**
     * Test message
     */
    private String message;
    
    /**
     * Response time in milliseconds
     */
    private Long responseTimeMs;
    
    /**
     * System version (if available)
     */
    private String systemVersion;
    
    /**
     * Additional details
     */
    private String details;
}
