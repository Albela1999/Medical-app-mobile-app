package com.medmeeasy.integration.config;

import com.medmeeasy.integration.adapter.*;
import com.medmeeasy.integration.service.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;

/**
 * Integration Module Configuration
 * 
 * Auto-configuration for all integration adapters.
 * Adapters are automatically registered with the IntegrationManager on startup.
 * Includes connection pooling, webhooks, and data sync for smooth external integration.
 */
@Slf4j
@Configuration
@RequiredArgsConstructor
public class IntegrationModuleConfig {
    
    private final IntegrationManager integrationManager;
    private ConnectionPoolManager connectionPoolManager;
    private DataSyncManager dataSyncManager;
    
    /**
     * Register Epic Adapter
     */
    @Bean
    @ConditionalOnProperty(prefix = "integration.epic", name = "enabled", havingValue = "true", matchIfMissing = false)
    public EpicAdapter epicAdapter() {
        log.info("Epic adapter bean created");
        return new EpicAdapter();
    }
    
    /**
     * Register Practo Adapter
     */
    @Bean
    @ConditionalOnProperty(prefix = "integration.practo", name = "enabled", havingValue = "true", matchIfMissing = false)
    public PractoAdapter practoAdapter() {
        log.info("Practo adapter bean created");
        return new PractoAdapter();
    }
    
    /**
     * Register Generic REST Adapter
     */
    @Bean
    public GenericRestAdapter genericRestAdapter() {
        log.info("Generic REST adapter bean created");
        return new GenericRestAdapter();
    }
    
    /**
     * Register Legacy Database Adapter
     */
    @Bean
    @ConditionalOnProperty(prefix = "integration.legacy-db", name = "enabled", havingValue = "true", matchIfMissing = false)
    public LegacyDatabaseAdapter legacyDatabaseAdapter() {
        log.info("Legacy Database adapter bean created");
        return new LegacyDatabaseAdapter();
    }
    
    /**
     * Connection Pool Manager bean
     */
    @Bean
    public ConnectionPoolManager connectionPoolManager() {
        log.info("Connection Pool Manager bean created");
        this.connectionPoolManager = new ConnectionPoolManager();
        return this.connectionPoolManager;
    }
    
    /**
     * Webhook Manager bean
     */
    @Bean
    public WebhookManager webhookManager() {
        log.info("Webhook Manager bean created");
        return new WebhookManager();
    }
    
    /**
     * Data Sync Manager bean
     */
    @Bean
    public DataSyncManager dataSyncManager() {
        log.info("Data Sync Manager bean created");
        this.dataSyncManager = new DataSyncManager();
        return this.dataSyncManager;
    }
    
    /**
     * Auto-register all available adapters on startup
     */
    @PostConstruct
    public void registerAdapters() {
        log.info("═════════════════════════════════════════════════════════════");
        log.info("  INTEGRATION MODULE INITIALIZATION");
        log.info("═════════════════════════════════════════════════════════════");
        
        try {
            // Register Epic if available
            try {
                EpicAdapter epic = epicAdapter();
                integrationManager.registerAdapter(epic);
                log.info("✓ Epic adapter registered");
            } catch (Exception e) {
                log.debug("Epic adapter not enabled");
            }
            
            // Register Practo if available
            try {
                PractoAdapter practo = practoAdapter();
                integrationManager.registerAdapter(practo);
                log.info("✓ Practo adapter registered");
            } catch (Exception e) {
                log.debug("Practo adapter not enabled");
            }
            
            // Always register Generic REST adapter
            GenericRestAdapter genericRest = genericRestAdapter();
            integrationManager.registerAdapter(genericRest);
            log.info("✓ Generic REST adapter registered");
            
            // Register Legacy Database if available
            try {
                LegacyDatabaseAdapter legacyDb = legacyDatabaseAdapter();
                integrationManager.registerAdapter(legacyDb);
                log.info("✓ Legacy Database adapter registered");
            } catch (Exception e) {
                log.debug("Legacy Database adapter not enabled");
            }
            
            log.info("═════════════════════════════════════════════════════════════");
            log.info("  Integration Module Ready - {} systems registered", 
                integrationManager.getRegisteredSystems().size());
            log.info("  Registered Systems: {}", 
                String.join(", ", integrationManager.getRegisteredSystems()));
            log.info("  Connection Pooling: ENABLED");
            log.info("  Webhook Support: ENABLED");
            log.info("  Data Sync: ENABLED");
            log.info("═════════════════════════════════════════════════════════════");
            
        } catch (Exception e) {
            log.error("Error during adapter registration: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Cleanup on shutdown
     */
    @PreDestroy
    public void cleanup() {
        log.info("Shutting down Integration Module");
        
        if (connectionPoolManager != null) {
            connectionPoolManager.shutdown();
        }
        
        if (dataSyncManager != null) {
            dataSyncManager.shutdown();
        }
        
        log.info("Integration Module shutdown complete");
    }
}
