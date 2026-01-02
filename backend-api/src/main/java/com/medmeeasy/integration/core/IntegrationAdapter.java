package com.medmeeasy.integration.core;

/**
 * Integration Adapter Interface
 * 
 * All third-party integration adapters must implement this interface.
 * This enables plug-and-play functionality for any external system.
 */
public interface IntegrationAdapter {
    
    /**
     * Get the name of the integration system
     * 
     * @return System name (e.g., "EPIC", "PRACTO", "CLINICIA")
     */
    String getSystemName();
    
    /**
     * Get the version of the adapter
     * 
     * @return Version string
     */
    String getVersion();
    
    /**
     * Check if the adapter is available and configured
     * 
     * @return true if available, false otherwise
     */
    boolean isAvailable();
    
    /**
     * Initialize the adapter with configuration
     * 
     * @param config Configuration parameters
     * @throws IntegrationException if initialization fails
     */
    void initialize(IntegrationConfig config) throws IntegrationException;
    
    /**
     * Execute an integration request
     * 
     * @param request Integration request
     * @return Integration response
     * @throws IntegrationException if request fails
     */
    IntegrationResponse execute(IntegrationRequest request) throws IntegrationException;
    
    /**
     * Test the connection to the external system
     * 
     * @return Connection test result
     */
    ConnectionTestResult testConnection();
    
    /**
     * Get supported operations for a resource type
     * 
     * @param resourceType Resource type
     * @return Array of supported operations
     */
    IntegrationRequest.OperationType[] getSupportedOperations(IntegrationRequest.ResourceType resourceType);
    
    /**
     * Get supported resource types
     * 
     * @return Array of supported resource types
     */
    IntegrationRequest.ResourceType[] getSupportedResourceTypes();
    
    /**
     * Validate credentials
     * 
     * @param credentials Integration credentials
     * @return true if valid, false otherwise
     */
    boolean validateCredentials(IntegrationCredentials credentials);
    
    /**
     * Shutdown the adapter
     */
    void shutdown();
}
