package com.medmeeasy.patientportal.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;

@Configuration
@EnableAsync
public class AsyncConfig {
    // Enables async processing for @Async annotated methods
    // Email sending will be done asynchronously to avoid blocking the main thread
}
