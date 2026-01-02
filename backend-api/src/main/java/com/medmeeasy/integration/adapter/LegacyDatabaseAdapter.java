package com.medmeeasy.integration.adapter;

import com.medmeeasy.integration.core.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.sql.*;
import java.time.LocalDateTime;
import java.util.*;

/**
 * Legacy Database Adapter
 * 
 * Universal adapter for legacy healthcare systems that use databases directly.
 * Supports connection to any JDBC-compatible database (Oracle, SQL Server, MySQL, PostgreSQL, etc.)
 * 
 * This adapter enables integration with:
 * - Legacy hospital management systems (HMS)
 * - Old clinic management software
 * - Custom in-house healthcare applications
 * - Any system with direct database access
 */
@Slf4j
@Component
public class LegacyDatabaseAdapter implements IntegrationAdapter {
    
    private static final String SYSTEM_NAME = "LEGACY_DATABASE";
    private static final String VERSION = "1.0.0";
    
    private IntegrationConfig config;
    private Connection connection;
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
        return initialized && config != null && config.getEnabled() && connection != null;
    }
    
    @Override
    public void initialize(IntegrationConfig config) throws IntegrationException {
        try {
            this.config = config;
            
            // Extract database connection details from config
            String jdbcUrl = config.getProperties().get("jdbcUrl");
            String username = config.getProperties().get("dbUsername");
            String password = config.getProperties().get("dbPassword");
            String driverClass = config.getProperties().getOrDefault("driverClass", "org.postgresql.Driver");
            
            // Load JDBC driver
            Class.forName(driverClass);
            
            // Establish connection
            this.connection = DriverManager.getConnection(jdbcUrl, username, password);
            this.initialized = true;
            
            log.info("Legacy Database adapter initialized for system: {} with JDBC URL: {}", 
                config.getSystemName(), jdbcUrl);
        } catch (Exception e) {
            throw new IntegrationException("INIT_ERROR", 
                "Failed to initialize Legacy Database adapter: " + e.getMessage(), 
                config.getSystemName());
        }
    }
    
    @Override
    public IntegrationResponse execute(IntegrationRequest request) throws IntegrationException {
        if (!isAvailable()) {
            throw new IntegrationException("ADAPTER_NOT_AVAILABLE", 
                "Legacy Database adapter not initialized", 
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
                default -> buildErrorResponse(request.getRequestId(), 
                    "Unsupported operation: " + request.getOperation(), startTime);
            };
            
        } catch (Exception e) {
            log.error("Error executing database request for {}: {}", getSystemName(), e.getMessage(), e);
            return buildErrorResponse(request.getRequestId(), e.getMessage(), startTime);
        }
    }
    
    @Override
    public ConnectionTestResult testConnection() {
        long startTime = System.currentTimeMillis();
        
        try {
            if (connection == null || connection.isClosed()) {
                return ConnectionTestResult.builder()
                    .success(false)
                    .message("Database connection not established")
                    .build();
            }
            
            // Test with simple query
            try (Statement stmt = connection.createStatement()) {
                ResultSet rs = stmt.executeQuery("SELECT 1");
                boolean success = rs.next();
                
                DatabaseMetaData metaData = connection.getMetaData();
                
                return ConnectionTestResult.builder()
                    .success(success)
                    .message(success ? "Connection successful" : "Connection test failed")
                    .responseTimeMs(System.currentTimeMillis() - startTime)
                    .systemVersion(metaData.getDatabaseProductName() + " " + metaData.getDatabaseProductVersion())
                    .build();
            }
                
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
        return new IntegrationRequest.OperationType[]{
            IntegrationRequest.OperationType.CREATE,
            IntegrationRequest.OperationType.READ,
            IntegrationRequest.OperationType.UPDATE,
            IntegrationRequest.OperationType.DELETE,
            IntegrationRequest.OperationType.SEARCH
        };
    }
    
    @Override
    public IntegrationRequest.ResourceType[] getSupportedResourceTypes() {
        return IntegrationRequest.ResourceType.values();
    }
    
    @Override
    public boolean validateCredentials(IntegrationCredentials credentials) {
        return connection != null;
    }
    
    @Override
    public void shutdown() {
        try {
            if (connection != null && !connection.isClosed()) {
                connection.close();
            }
        } catch (SQLException e) {
            log.error("Error closing database connection: {}", e.getMessage());
        }
        this.initialized = false;
        this.config = null;
        log.info("Legacy Database adapter shutdown");
    }
    
    // Private helper methods
    
    private IntegrationResponse handleCreate(IntegrationRequest request) throws SQLException {
        String tableName = getTableName(request.getResourceType());
        Map<String, Object> payload = request.getPayload();
        
        StringBuilder sql = new StringBuilder("INSERT INTO ").append(tableName).append(" (");
        StringBuilder values = new StringBuilder("VALUES (");
        
        List<Object> params = new ArrayList<>();
        for (String key : payload.keySet()) {
            sql.append(key).append(", ");
            values.append("?, ");
            params.add(payload.get(key));
        }
        
        sql.setLength(sql.length() - 2);
        values.setLength(values.length() - 2);
        sql.append(") ").append(values).append(")");
        
        try (PreparedStatement pstmt = connection.prepareStatement(sql.toString(), Statement.RETURN_GENERATED_KEYS)) {
            for (int i = 0; i < params.size(); i++) {
                pstmt.setObject(i + 1, params.get(i));
            }
            
            int affected = pstmt.executeUpdate();
            
            // Get generated ID
            String generatedId = null;
            try (ResultSet rs = pstmt.getGeneratedKeys()) {
                if (rs.next()) {
                    generatedId = rs.getString(1);
                }
            }
            
            return IntegrationResponse.builder()
                .requestId(request.getRequestId())
                .status(IntegrationResponse.ResponseStatus.SUCCESS)
                .statusCode(201)
                .message("Record created successfully")
                .resourceIds(generatedId != null ? Collections.singletonList(generatedId) : Collections.emptyList())
                .timestamp(LocalDateTime.now())
                .build();
        }
    }
    
    private IntegrationResponse handleRead(IntegrationRequest request) throws SQLException {
        String tableName = getTableName(request.getResourceType());
        String idColumn = getIdColumn(request.getResourceType());
        
        String sql = "SELECT * FROM " + tableName + " WHERE " + idColumn + " = ?";
        
        try (PreparedStatement pstmt = connection.prepareStatement(sql)) {
            pstmt.setString(1, request.getResourceId());
            
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    Map<String, Object> data = resultSetToMap(rs);
                    
                    return IntegrationResponse.builder()
                        .requestId(request.getRequestId())
                        .status(IntegrationResponse.ResponseStatus.SUCCESS)
                        .statusCode(200)
                        .message("Record retrieved successfully")
                        .data(data)
                        .timestamp(LocalDateTime.now())
                        .build();
                } else {
                    return IntegrationResponse.builder()
                        .requestId(request.getRequestId())
                        .status(IntegrationResponse.ResponseStatus.NOT_FOUND)
                        .statusCode(404)
                        .message("Record not found")
                        .timestamp(LocalDateTime.now())
                        .build();
                }
            }
        }
    }
    
    private IntegrationResponse handleUpdate(IntegrationRequest request) throws SQLException {
        String tableName = getTableName(request.getResourceType());
        String idColumn = getIdColumn(request.getResourceType());
        Map<String, Object> payload = request.getPayload();
        
        StringBuilder sql = new StringBuilder("UPDATE ").append(tableName).append(" SET ");
        List<Object> params = new ArrayList<>();
        
        for (Map.Entry<String, Object> entry : payload.entrySet()) {
            sql.append(entry.getKey()).append(" = ?, ");
            params.add(entry.getValue());
        }
        
        sql.setLength(sql.length() - 2);
        sql.append(" WHERE ").append(idColumn).append(" = ?");
        params.add(request.getResourceId());
        
        try (PreparedStatement pstmt = connection.prepareStatement(sql.toString())) {
            for (int i = 0; i < params.size(); i++) {
                pstmt.setObject(i + 1, params.get(i));
            }
            
            int affected = pstmt.executeUpdate();
            
            return IntegrationResponse.builder()
                .requestId(request.getRequestId())
                .status(affected > 0 ? IntegrationResponse.ResponseStatus.SUCCESS : IntegrationResponse.ResponseStatus.NOT_FOUND)
                .statusCode(affected > 0 ? 200 : 404)
                .message(affected > 0 ? "Record updated successfully" : "Record not found")
                .timestamp(LocalDateTime.now())
                .build();
        }
    }
    
    private IntegrationResponse handleDelete(IntegrationRequest request) throws SQLException {
        String tableName = getTableName(request.getResourceType());
        String idColumn = getIdColumn(request.getResourceType());
        
        String sql = "DELETE FROM " + tableName + " WHERE " + idColumn + " = ?";
        
        try (PreparedStatement pstmt = connection.prepareStatement(sql)) {
            pstmt.setString(1, request.getResourceId());
            
            int affected = pstmt.executeUpdate();
            
            return IntegrationResponse.builder()
                .requestId(request.getRequestId())
                .status(affected > 0 ? IntegrationResponse.ResponseStatus.SUCCESS : IntegrationResponse.ResponseStatus.NOT_FOUND)
                .statusCode(affected > 0 ? 200 : 404)
                .message(affected > 0 ? "Record deleted successfully" : "Record not found")
                .timestamp(LocalDateTime.now())
                .build();
        }
    }
    
    private IntegrationResponse handleSearch(IntegrationRequest request) throws SQLException {
        String tableName = getTableName(request.getResourceType());
        Map<String, String> parameters = request.getParameters();
        
        StringBuilder sql = new StringBuilder("SELECT * FROM ").append(tableName);
        List<Object> params = new ArrayList<>();
        
        if (parameters != null && !parameters.isEmpty()) {
            sql.append(" WHERE ");
            for (Map.Entry<String, String> entry : parameters.entrySet()) {
                sql.append(entry.getKey()).append(" = ? AND ");
                params.add(entry.getValue());
            }
            sql.setLength(sql.length() - 5); // Remove trailing " AND "
        }
        
        try (PreparedStatement pstmt = connection.prepareStatement(sql.toString())) {
            for (int i = 0; i < params.size(); i++) {
                pstmt.setObject(i + 1, params.get(i));
            }
            
            try (ResultSet rs = pstmt.executeQuery()) {
                List<Map<String, Object>> resources = new ArrayList<>();
                
                while (rs.next()) {
                    resources.add(resultSetToMap(rs));
                }
                
                return IntegrationResponse.builder()
                    .requestId(request.getRequestId())
                    .status(IntegrationResponse.ResponseStatus.SUCCESS)
                    .statusCode(200)
                    .message("Search completed successfully")
                    .resources(resources)
                    .totalCount(resources.size())
                    .timestamp(LocalDateTime.now())
                    .build();
            }
        }
    }
    
    private String getTableName(IntegrationRequest.ResourceType resourceType) {
        // Get table name from configuration or use default
        String key = "table." + resourceType.name().toLowerCase();
        
        if (config.getProperties() != null && config.getProperties().containsKey(key)) {
            return config.getProperties().get(key);
        }
        
        // Default table names
        return switch (resourceType) {
            case PATIENT -> "patients";
            case PRACTITIONER -> "doctors";
            case APPOINTMENT -> "appointments";
            case OBSERVATION -> "observations";
            case PRESCRIPTION -> "prescriptions";
            case LAB_RESULT -> "lab_results";
            default -> resourceType.name().toLowerCase() + "s";
        };
    }
    
    private String getIdColumn(IntegrationRequest.ResourceType resourceType) {
        String key = "idColumn." + resourceType.name().toLowerCase();
        
        if (config.getProperties() != null && config.getProperties().containsKey(key)) {
            return config.getProperties().get(key);
        }
        
        return "id"; // Default ID column name
    }
    
    private Map<String, Object> resultSetToMap(ResultSet rs) throws SQLException {
        Map<String, Object> map = new HashMap<>();
        ResultSetMetaData metaData = rs.getMetaData();
        int columnCount = metaData.getColumnCount();
        
        for (int i = 1; i <= columnCount; i++) {
            String columnName = metaData.getColumnName(i);
            Object value = rs.getObject(i);
            map.put(columnName, value);
        }
        
        return map;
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
                    .code("DATABASE_ERROR")
                    .message(errorMessage)
                    .severity("ERROR")
                    .build()
            ))
            .build();
    }
}
