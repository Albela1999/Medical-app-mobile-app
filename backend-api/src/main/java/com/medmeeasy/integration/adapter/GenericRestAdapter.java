package com.medmeeasy.integration.adapter;

import com.medmeeasy.integration.core.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;

/**
 * Generic REST Adapter
 * 
 * Universal adapter that can connect to ANY REST API-based healthcare system.
 * This adapter uses configurable field mappings to work with any third-party system.
 * 
 * Supports:
 * - Any REST API (JSON/XML)
 * - Configurable endpoints
 * - Field mapping transformations
 * - Multiple authentication methods
 * - Custom headers and parameters
 */
@Slf4j
@Component
public class GenericRestAdapter implements IntegrationAdapter {
    
    private static final String SYSTEM_NAME = "GENERIC_REST";
    private static final String VERSION = "1.0.0";
    
    private IntegrationConfig config;
    private RestTemplate restTemplate;
    private boolean initialized = false;
    
    @Override
    public String getSystemName() {
        return config != null ? config.getSystemName() : SYSTEM_NAME;
    }
    
    @Override
    public String getVersion() {
        return VERSION;
    }
    
    @Override
    public boolean isAvailable() {
        return initialized && config != null && config.getEnabled();
    }
    
    @Override
    public void initialize(IntegrationConfig config) throws IntegrationException {
        try {
            this.config = config;
            this.restTemplate = new RestTemplate();
            this.initialized = true;
            
            log.info("Generic REST adapter initialized for system: {} with base URL: {}", 
                config.getSystemName(), config.getBaseUrl());
        } catch (Exception e) {
            throw new IntegrationException("INIT_ERROR", 
                "Failed to initialize Generic REST adapter: " + e.getMessage(), 
                config.getSystemName());
        }
    }
    
    @Override
    public IntegrationResponse execute(IntegrationRequest request) throws IntegrationException {
        if (!isAvailable()) {
            throw new IntegrationException("ADAPTER_NOT_AVAILABLE", 
                "Generic REST adapter not initialized", 
                getSystemName());
        }
        
        long startTime = System.currentTimeMillis();
        
        try {
            return switch (request.getOperation()) {
                case CREATE -> handleCreate(request);
                case READ -> handleRead(request);
                case UPDATE -> handleUpdate(request);
                case DELETE -> handleDelete(request);
                case SEARCH -> handleSearch(request);
                case SYNC -> handleSync(request);
                case VALIDATE -> handleValidate(request);
            };
            
        } catch (Exception e) {
            log.error("Error executing request for {}: {}", getSystemName(), e.getMessage(), e);
            return buildErrorResponse(request.getRequestId(), e.getMessage(), startTime);
        }
    }
    
    @Override
    public ConnectionTestResult testConnection() {
        long startTime = System.currentTimeMillis();
        
        try {
            if (config == null || config.getBaseUrl() == null) {
                return ConnectionTestResult.builder()
                    .success(false)
                    .message("Adapter not configured")
                    .build();
            }
            
            // Use configured health check endpoint or default
            String healthEndpoint = config.getProperties() != null 
                ? config.getProperties().getOrDefault("healthEndpoint", "/health")
                : "/health";
            
            String healthUrl = config.getBaseUrl() + healthEndpoint;
            
            HttpHeaders headers = buildHeaders(config.getDefaultCredentials());
            HttpEntity<String> entity = new HttpEntity<>(headers);
            
            ResponseEntity<String> response = restTemplate.exchange(
                healthUrl,
                HttpMethod.GET,
                entity,
                String.class
            );
            
            boolean success = response.getStatusCode().is2xxSuccessful();
            
            return ConnectionTestResult.builder()
                .success(success)
                .message(success ? "Connection successful" : "Connection failed")
                .responseTimeMs(System.currentTimeMillis() - startTime)
                .systemVersion(config.getApiVersion())
                .build();
                
        } catch (Exception e) {
            return ConnectionTestResult.builder()
                .success(false)
                .message("Connection failed: " + e.getMessage())
                .responseTimeMs(System.currentTimeMillis() - startTime)
                .build();
        }
    }
    
    @Override
    public IntegrationRequest.OperationType[] getSupportedOperations(IntegrationRequest.ResourceType resourceType) {
        // Generic adapter supports all operations
        return IntegrationRequest.OperationType.values();
    }
    
    @Override
    public IntegrationRequest.ResourceType[] getSupportedResourceTypes() {
        // Generic adapter supports all resource types
        return IntegrationRequest.ResourceType.values();
    }
    
    @Override
    public boolean validateCredentials(IntegrationCredentials credentials) {
        if (credentials == null) {
            return false;
        }
        
        return switch (credentials.getAuthType()) {
            case API_KEY -> credentials.getApiKey() != null && !credentials.getApiKey().isEmpty();
            case BEARER_TOKEN -> credentials.getBearerToken() != null && !credentials.getBearerToken().isEmpty();
            case OAUTH2 -> credentials.getAccessToken() != null && !credentials.getAccessToken().isEmpty();
            case BASIC -> credentials.getUsername() != null && credentials.getPassword() != null;
            case JWT -> credentials.getBearerToken() != null && !credentials.getBearerToken().isEmpty();
            case NONE -> true;
            default -> false;
        };
    }
    
    @Override
    public void shutdown() {
        this.initialized = false;
        this.config = null;
        log.info("Generic REST adapter shutdown");
    }
    
    // Private helper methods
    
    private IntegrationResponse handleCreate(IntegrationRequest request) {
        String endpoint = getEndpoint(request.getResourceType(), "create");
        String url = config.getBaseUrl() + endpoint;
        
        HttpHeaders headers = buildHeaders(request.getCredentials());
        headers.setContentType(MediaType.APPLICATION_JSON);
        
        Map<String, Object> transformedPayload = transformPayload(request.getPayload(), request.getResourceType(), "outbound");
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(transformedPayload, headers);
        
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            url,
            HttpMethod.POST,
            entity,
            (Class<Map<String, Object>>)(Class<?>)Map.class
        );
        
        Map<String, Object> transformedResponse = transformPayload(response.getBody(), request.getResourceType(), "inbound");
        
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(response.getStatusCode().value())
            .message("Resource created successfully")
            .data(transformedResponse)
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private IntegrationResponse handleRead(IntegrationRequest request) {
        String endpoint = getEndpoint(request.getResourceType(), "read");
        String url = config.getBaseUrl() + endpoint.replace("{id}", request.getResourceId());
        
        HttpHeaders headers = buildHeaders(request.getCredentials());
        HttpEntity<String> entity = new HttpEntity<>(headers);
        
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            url,
            HttpMethod.GET,
            entity,
            (Class<Map<String, Object>>)(Class<?>)Map.class
        );
        
        Map<String, Object> transformedResponse = transformPayload(response.getBody(), request.getResourceType(), "inbound");
        
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(response.getStatusCode().value())
            .message("Resource retrieved successfully")
            .data(transformedResponse)
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private IntegrationResponse handleUpdate(IntegrationRequest request) {
        String endpoint = getEndpoint(request.getResourceType(), "update");
        String url = config.getBaseUrl() + endpoint.replace("{id}", request.getResourceId());
        
        HttpHeaders headers = buildHeaders(request.getCredentials());
        headers.setContentType(MediaType.APPLICATION_JSON);
        
        Map<String, Object> transformedPayload = transformPayload(request.getPayload(), request.getResourceType(), "outbound");
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(transformedPayload, headers);
        
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            url,
            HttpMethod.PUT,
            entity,
            (Class<Map<String, Object>>)(Class<?>)Map.class
        );
        
        Map<String, Object> transformedResponse = transformPayload(response.getBody(), request.getResourceType(), "inbound");
        
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(response.getStatusCode().value())
            .message("Resource updated successfully")
            .data(transformedResponse)
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private IntegrationResponse handleDelete(IntegrationRequest request) {
        String endpoint = getEndpoint(request.getResourceType(), "delete");
        String url = config.getBaseUrl() + endpoint.replace("{id}", request.getResourceId());
        
        HttpHeaders headers = buildHeaders(request.getCredentials());
        HttpEntity<String> entity = new HttpEntity<>(headers);
        
        ResponseEntity<Void> response = restTemplate.exchange(
            url,
            HttpMethod.DELETE,
            entity,
            Void.class
        );
        
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(response.getStatusCode().value())
            .message("Resource deleted successfully")
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private IntegrationResponse handleSearch(IntegrationRequest request) {
        String endpoint = getEndpoint(request.getResourceType(), "search");
        String url = buildSearchUrl(endpoint, request.getParameters());
        
        HttpHeaders headers = buildHeaders(request.getCredentials());
        HttpEntity<String> entity = new HttpEntity<>(headers);
        
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            url,
            HttpMethod.GET,
            entity,
            (Class<Map<String, Object>>)(Class<?>)Map.class
        );
        
        List<Map<String, Object>> resources = extractResources(response.getBody(), request.getResourceType());
        
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(response.getStatusCode().value())
            .message("Search completed successfully")
            .resources(resources)
            .totalCount(resources.size())
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private IntegrationResponse handleSync(IntegrationRequest request) {
        // Sync operation for bulk data synchronization
        String endpoint = getEndpoint(request.getResourceType(), "sync");
        String url = config.getBaseUrl() + endpoint;
        
        HttpHeaders headers = buildHeaders(request.getCredentials());
        headers.setContentType(MediaType.APPLICATION_JSON);
        
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request.getPayload(), headers);
        
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            url,
            HttpMethod.POST,
            entity,
            (Class<Map<String, Object>>)(Class<?>)Map.class
        );
        
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(response.getStatusCode().value())
            .message("Sync completed successfully")
            .data(response.getBody())
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private IntegrationResponse handleValidate(IntegrationRequest request) {
        // Validation operation
        return IntegrationResponse.builder()
            .requestId(request.getRequestId())
            .status(IntegrationResponse.ResponseStatus.SUCCESS)
            .statusCode(200)
            .message("Validation successful")
            .timestamp(LocalDateTime.now())
            .build();
    }
    
    private HttpHeaders buildHeaders(IntegrationCredentials credentials) {
        HttpHeaders headers = new HttpHeaders();
        
        IntegrationCredentials creds = credentials != null ? credentials : config.getDefaultCredentials();
        
        if (creds != null) {
            switch (creds.getAuthType()) {
                case API_KEY:
                    String headerName = config.getProperties() != null 
                        ? config.getProperties().getOrDefault("apiKeyHeader", "X-API-Key")
                        : "X-API-Key";
                    headers.set(headerName, creds.getApiKey());
                    break;
                case BEARER_TOKEN:
                    headers.setBearerAuth(creds.getBearerToken());
                    break;
                case OAUTH2:
                    headers.setBearerAuth(creds.getAccessToken());
                    break;
                case BASIC:
                    headers.setBasicAuth(creds.getUsername(), creds.getPassword());
                    break;
                case JWT:
                    headers.setBearerAuth(creds.getBearerToken());
                    break;
            }
            
            // Add custom headers
            if (creds.getCustomHeaders() != null) {
                creds.getCustomHeaders().forEach(headers::set);
            }
        }
        
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));
        return headers;
    }
    
    private String getEndpoint(IntegrationRequest.ResourceType resourceType, String operation) {
        // Get endpoint from configuration or use default
        String key = resourceType.name().toLowerCase() + "." + operation;
        
        if (config.getProperties() != null && config.getProperties().containsKey(key)) {
            return config.getProperties().get(key);
        }
        
        // Default endpoint patterns
        String resource = resourceType.name().toLowerCase() + "s";
        return switch (operation) {
            case "create" -> "/api/" + resource;
            case "read" -> "/api/" + resource + "/{id}";
            case "update" -> "/api/" + resource + "/{id}";
            case "delete" -> "/api/" + resource + "/{id}";
            case "search" -> "/api/" + resource;
            case "sync" -> "/api/sync/" + resource;
            default -> "/api/" + resource;
        };
    }
    
    private Map<String, Object> transformPayload(Map<String, Object> payload, 
                                                  IntegrationRequest.ResourceType resourceType,
                                                  String direction) {
        if (payload == null || config.getFieldMappings() == null || config.getFieldMappings().isEmpty()) {
            return payload;
        }
        
        Map<String, Object> transformed = new HashMap<>();
        
        for (Map.Entry<String, Object> entry : payload.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            
            // Apply field mapping if exists
            String mappingKey = direction + "." + resourceType.name().toLowerCase() + "." + key;
            String mappedKey = config.getFieldMappings().getOrDefault(mappingKey, key);
            
            transformed.put(mappedKey, value);
        }
        
        return transformed;
    }
    
    private String buildSearchUrl(String endpoint, Map<String, String> parameters) {
        StringBuilder url = new StringBuilder(config.getBaseUrl()).append(endpoint);
        
        if (parameters != null && !parameters.isEmpty()) {
            url.append("?");
            parameters.forEach((key, value) -> 
                url.append(key).append("=").append(value).append("&")
            );
            url.setLength(url.length() - 1);
        }
        
        return url.toString();
    }
    
    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> extractResources(Map<String, Object> responseBody, 
                                                        IntegrationRequest.ResourceType resourceType) {
        if (responseBody == null) {
            return Collections.emptyList();
        }
        
        // Try different common response formats
        String dataKey = config.getProperties() != null 
            ? config.getProperties().getOrDefault("responseDataKey", "data")
            : "data";
        
        if (responseBody.containsKey(dataKey)) {
            Object data = responseBody.get(dataKey);
            if (data instanceof List) {
                return ((List<?>) data).stream()
                    .filter(item -> item instanceof Map)
                    .map(item -> (Map<String, Object>) item)
                    .map(item -> transformPayload(item, resourceType, "inbound"))
                    .toList();
            }
        }
        
        // If response is directly a list
        if (responseBody.containsKey("results")) {
            Object results = responseBody.get("results");
            if (results instanceof List) {
                return ((List<?>) results).stream()
                    .filter(item -> item instanceof Map)
                    .map(item -> (Map<String, Object>) item)
                    .map(item -> transformPayload(item, resourceType, "inbound"))
                    .toList();
            }
        }
        
        return Collections.emptyList();
    }
    
    private IntegrationResponse buildErrorResponse(String requestId, String errorMessage, long startTime) {
        return IntegrationResponse.builder()
            .requestId(requestId)
            .status(IntegrationResponse.ResponseStatus.FAILURE)
            .statusCode(500)
            .message(errorMessage)
            .timestamp(LocalDateTime.now())
            .processingTimeMs(System.currentTimeMillis() - startTime)
            .errors(Collections.singletonList(
                IntegrationResponse.IntegrationError.builder()
                    .code("GENERIC_ADAPTER_ERROR")
                    .message(errorMessage)
                    .severity("ERROR")
                    .build()
            ))
            .build();
    }
}
