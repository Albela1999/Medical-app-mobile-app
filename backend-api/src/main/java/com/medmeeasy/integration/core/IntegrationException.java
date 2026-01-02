package com.medmeeasy.integration.core;

/**
 * Integration Exception
 * 
 * Custom exception for integration errors.
 */
public class IntegrationException extends Exception {
    
    private String errorCode;
    private String systemName;
    private Integer httpStatusCode;
    
    public IntegrationException(String message) {
        super(message);
    }
    
    public IntegrationException(String message, Throwable cause) {
        super(message, cause);
    }
    
    public IntegrationException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }
    
    public IntegrationException(String errorCode, String message, String systemName) {
        super(message);
        this.errorCode = errorCode;
        this.systemName = systemName;
    }
    
    public IntegrationException(String errorCode, String message, String systemName, Integer httpStatusCode) {
        super(message);
        this.errorCode = errorCode;
        this.systemName = systemName;
        this.httpStatusCode = httpStatusCode;
    }
    
    public String getErrorCode() {
        return errorCode;
    }
    
    public String getSystemName() {
        return systemName;
    }
    
    public Integer getHttpStatusCode() {
        return httpStatusCode;
    }
}
