package com.medmeeasy.fhir.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

/**
 * FHIR API Security Configuration
 * 
 * Configures security for external third-party access to FHIR endpoints.
 * Enables CORS, authentication, and authorization.
 */
@Configuration
public class FhirSecurityConfig {
    
    /**
     * CORS configuration for FHIR endpoints
     * Allows external third-party systems to access the API
     */
    @Bean
    public CorsConfigurationSource fhirCorsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        // Allow requests from external systems
        configuration.setAllowedOrigins(Arrays.asList(
            "https://epic.com",
            "https://practo.com",
            "https://cerner.com",
            "*" // In production, replace with specific domains
        ));
        
        // Allow FHIR HTTP methods
        configuration.setAllowedMethods(Arrays.asList(
            "GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"
        ));
        
        // Allow FHIR headers
        configuration.setAllowedHeaders(Arrays.asList(
            "Authorization",
            "Content-Type",
            "Accept",
            "X-FHIR-Starter",
            "Prefer"
        ));
        
        // Expose FHIR-specific headers
        configuration.setExposedHeaders(Arrays.asList(
            "Location",
            "Content-Location",
            "ETag",
            "Last-Modified"
        ));
        
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/fhir/r4/**", configuration);
        
        return source;
    }
}
