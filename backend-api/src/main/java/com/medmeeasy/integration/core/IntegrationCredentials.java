package com.medmeeasy.integration.core;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * Integration Credentials
 * 
 * Secure credentials for authenticating with third-party systems.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntegrationCredentials {
    
    /**
     * Authentication type
     */
    private AuthType authType;
    
    /**
     * API key (for API_KEY auth)
     */
    private String apiKey;
    
    /**
     * Bearer token (for BEARER_TOKEN auth)
     */
    private String bearerToken;
    
    /**
     * OAuth 2.0 access token
     */
    private String accessToken;
    
    /**
     * OAuth 2.0 refresh token
     */
    private String refreshToken;
    
    /**
     * Username (for BASIC auth)
     */
    private String username;
    
    /**
     * Password (for BASIC auth)
     */
    private String password;
    
    /**
     * Client ID (for OAuth)
     */
    private String clientId;
    
    /**
     * Client secret (for OAuth)
     */
    private String clientSecret;
    
    /**
     * Tenant ID (for multi-tenant systems)
     */
    private String tenantId;
    
    /**
     * Organization ID
     */
    private String organizationId;
    
    /**
     * Custom headers
     */
    private Map<String, String> customHeaders;
    
    /**
     * Token expiry timestamp (Unix epoch)
     */
    private Long tokenExpiresAt;
    
    public enum AuthType {
        API_KEY,
        BEARER_TOKEN,
        BASIC,
        OAUTH2,
        JWT,
        CUSTOM,
        NONE
    }
}
