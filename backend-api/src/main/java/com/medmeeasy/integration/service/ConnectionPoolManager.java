package com.medmeeasy.integration.service;

import com.medmeeasy.integration.core.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.*;

/**
 * Connection Pool Manager
 * 
 * Manages connection pools for external healthcare systems to ensure:
 * - High performance and low latency
 * - Connection reuse and resource optimization
 * - Automatic connection health monitoring
 * - Graceful degradation on failures
 */
@Slf4j
@Service
public class ConnectionPoolManager {
    
    private final Map<String, ConnectionPool> pools = new ConcurrentHashMap<>();
    private final ScheduledExecutorService healthCheckExecutor = Executors.newScheduledThreadPool(2);
    
    /**
     * Get or create connection pool for a system
     */
    public ConnectionPool getPool(String systemName, IntegrationConfig config) {
        return pools.computeIfAbsent(systemName, key -> {
            ConnectionPool pool = new ConnectionPool(systemName, config);
            startHealthCheck(pool);
            log.info("Created connection pool for system: {} with max size: {}", 
                systemName, pool.getMaxSize());
            return pool;
        });
    }
    
    /**
     * Remove pool for a system
     */
    public void removePool(String systemName) {
        ConnectionPool pool = pools.remove(systemName);
        if (pool != null) {
            pool.shutdown();
            log.info("Removed connection pool for system: {}", systemName);
        }
    }
    
    /**
     * Get pool statistics
     */
    public Map<String, PoolStatistics> getPoolStatistics() {
        Map<String, PoolStatistics> stats = new HashMap<>();
        pools.forEach((name, pool) -> stats.put(name, pool.getStatistics()));
        return stats;
    }
    
    /**
     * Start health check for pool
     */
    private void startHealthCheck(ConnectionPool pool) {
        healthCheckExecutor.scheduleAtFixedRate(() -> {
            try {
                pool.performHealthCheck();
            } catch (Exception e) {
                log.error("Error during health check for {}: {}", pool.getSystemName(), e.getMessage());
            }
        }, 30, 60, TimeUnit.SECONDS);
    }
    
    /**
     * Shutdown all pools
     */
    public void shutdown() {
        log.info("Shutting down connection pool manager");
        healthCheckExecutor.shutdown();
        pools.values().forEach(ConnectionPool::shutdown);
        pools.clear();
    }
    
    /**
     * Connection Pool class
     */
    public static class ConnectionPool {
        private final String systemName;
        private final IntegrationConfig config;
        private final Queue<PooledConnection> availableConnections = new ConcurrentLinkedQueue<>();
        private final Set<PooledConnection> activeConnections = ConcurrentHashMap.newKeySet();
        private final int maxSize;
        private final int minSize;
        private volatile boolean healthy = true;
        private long totalRequests = 0;
        private long failedRequests = 0;
        private long totalResponseTime = 0;
        
        public ConnectionPool(String systemName, IntegrationConfig config) {
            this.systemName = systemName;
            this.config = config;
            this.maxSize = config.getProperties() != null 
                ? Integer.parseInt(config.getProperties().getOrDefault("poolMaxSize", "10"))
                : 10;
            this.minSize = config.getProperties() != null
                ? Integer.parseInt(config.getProperties().getOrDefault("poolMinSize", "2"))
                : 2;
            
            // Pre-create minimum connections
            for (int i = 0; i < minSize; i++) {
                availableConnections.offer(new PooledConnection(systemName));
            }
        }
        
        public PooledConnection acquire() throws InterruptedException {
            PooledConnection connection = availableConnections.poll();
            
            if (connection == null && (activeConnections.size() < maxSize)) {
                connection = new PooledConnection(systemName);
            }
            
            if (connection == null) {
                // Wait for available connection using busy-wait with timeout
                long startTime = System.currentTimeMillis();
                while (connection == null && (System.currentTimeMillis() - startTime) < 5000) {
                    Thread.sleep(100);
                    connection = availableConnections.poll();
                }
            }
            
            if (connection != null) {
                activeConnections.add(connection);
                connection.setLastUsed(System.currentTimeMillis());
                totalRequests++;
            }
            
            return connection;
        }
        
        public void release(PooledConnection connection) {
            if (connection != null) {
                activeConnections.remove(connection);
                connection.setLastUsed(System.currentTimeMillis());
                availableConnections.offer(connection);
            }
        }
        
        public void recordFailure() {
            failedRequests++;
        }
        
        public void recordResponseTime(long timeMs) {
            totalResponseTime += timeMs;
        }
        
        public void performHealthCheck() {
            // Remove stale connections
            long now = System.currentTimeMillis();
            availableConnections.removeIf(conn -> 
                (now - conn.getLastUsed()) > 300000 // 5 minutes
            );
            
            // Check pool health
            double failureRate = totalRequests > 0 
                ? (double) failedRequests / totalRequests 
                : 0;
            healthy = failureRate < 0.5; // Less than 50% failure rate
            
            log.debug("Health check for {}: {} available, {} active, healthy: {}", 
                systemName, availableConnections.size(), activeConnections.size(), healthy);
        }
        
        public PoolStatistics getStatistics() {
            return PoolStatistics.builder()
                .systemName(systemName)
                .totalConnections(availableConnections.size() + activeConnections.size())
                .availableConnections(availableConnections.size())
                .activeConnections(activeConnections.size())
                .totalRequests(totalRequests)
                .failedRequests(failedRequests)
                .averageResponseTime(totalRequests > 0 ? totalResponseTime / totalRequests : 0)
                .healthy(healthy)
                .build();
        }
        
        public void shutdown() {
            availableConnections.clear();
            activeConnections.clear();
        }
        
        public String getSystemName() {
            return systemName;
        }
        
        public int getMaxSize() {
            return maxSize;
        }
        
        public boolean isHealthy() {
            return healthy;
        }
    }
    
    /**
     * Pooled Connection
     */
    public static class PooledConnection {
        private final String systemName;
        private final String connectionId;
        private long lastUsed;
        private long createdAt;
        
        public PooledConnection(String systemName) {
            this.systemName = systemName;
            this.connectionId = UUID.randomUUID().toString();
            this.createdAt = System.currentTimeMillis();
            this.lastUsed = System.currentTimeMillis();
        }
        
        public String getConnectionId() {
            return connectionId;
        }
        
        public long getLastUsed() {
            return lastUsed;
        }
        
        public void setLastUsed(long lastUsed) {
            this.lastUsed = lastUsed;
        }
    }
    
    /**
     * Pool Statistics
     */
    @lombok.Data
    @lombok.Builder
    public static class PoolStatistics {
        private String systemName;
        private int totalConnections;
        private int availableConnections;
        private int activeConnections;
        private long totalRequests;
        private long failedRequests;
        private long averageResponseTime;
        private boolean healthy;
    }
}
