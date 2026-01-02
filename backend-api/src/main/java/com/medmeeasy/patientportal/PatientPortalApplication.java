package com.medmeeasy.patientportal;

import org.springframework.boot.SpringApplication;
// REMOVED @SpringBootApplication completely because we moved main class to root

import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import io.swagger.v3.oas.annotations.servers.Server;

// THIS CLASS IS NOW DISABLED
// DO NOT USE THIS AS SPRING BOOT MAIN FILE
// MAIN CLASS IS NOW: com.medmeeasy.MedMeeEasyApplication

@EnableJpaRepositories(basePackages = {
    "com.medmeeasy.clinicmanagement.repository"
})
@EntityScan(basePackages = {
    "com.medmeeasy.clinicmanagement.entity"
})

@EnableJpaAuditing
@EnableAsync
@EnableScheduling
@EnableTransactionManagement
@OpenAPIDefinition(
    info = @Info(
        title = "MedMeeasy Patient Portal API",
        version = "1.0.0",
        description = "Comprehensive RESTful API for Patient Portal Management System",
        contact = @Contact(
            name = "MedMeeasy Support",
            email = "support@medmeeasy.com",
            url = "https://www.medmeeasy.com"
        ),
        license = @License(
            name = "Proprietary",
            url = "https://www.medmeeasy.com/license"
        )
    ),
    servers = {
        @Server(url = "http://localhost:8080/api", description = "Local Development Server"),
        @Server(url = "https://api.medmeeasy.com", description = "Production Server")
    }
)
public class PatientPortalApplication {

    public static void main(String[] args) {
        // This app should NOT start anymore
        System.out.println("⚠️ PatientPortalApplication is disabled. Use MedMeeEasyApplication instead.");
    }
}
