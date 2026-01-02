package com.medmeeasy.integration.core;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Universal Integration Response
 * 
 * Standard response format for all third-party integrations.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntegrationResponse {
    
    /**
     * Request ID (matches the original request)
     */
    private String requestId;
    
    /**
     * Response status
     */
    private ResponseStatus status;
    
    /**
     * HTTP status code equivalent
     */
    private Integer statusCode;
    
    /**
     * Response message
     */
    private String message;
    
    /**
     * Response data (resource or list of resources)
     */
    private Map<String, Object> data;
    
    /**
     * List of resources (for search/list operations)
     */
    private List<Map<String, Object>> resources;
    
    /**
     * Total count (for paginated results)
     */
    private Integer totalCount;
    
    /**
     * Current page number
     */
    private Integer currentPage;
    
    /**
     * Total pages
     */
    private Integer totalPages;
    
    /**
     * Errors (if any)
     */
    private List<IntegrationError> errors;
    
    /**
     * Warnings (if any)
     */
    private List<String> warnings;
    
    /**
     * Response timestamp
     */
    private LocalDateTime timestamp;
    
    /**
     * Processing duration in milliseconds
     */
    private Long processingTimeMs;
    
    /**
     * Additional metadata
     */
    private Map<String, String> metadata;
    
    /**
     * Resource identifiers created/modified
     */
    private List<String> resourceIds;
    
    public enum ResponseStatus {
        SUCCESS,
        PARTIAL_SUCCESS,
        FAILURE,
        PENDING,
        TIMEOUT,
        VALIDATION_ERROR,
        AUTHENTICATION_ERROR,
        AUTHORIZATION_ERROR,
        NOT_FOUND,
        CONFLICT,
        RATE_LIMIT_EXCEEDED
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class IntegrationError {
        private String code;
        private String message;
        private String field;
        private String severity; // ERROR, WARNING, INFO
    }
}
