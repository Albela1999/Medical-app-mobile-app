// package com.medmeeasy.patientportal.config;

// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;
// import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// import org.springframework.security.config.http.SessionCreationPolicy;
// import org.springframework.security.web.SecurityFilterChain;
// import org.springframework.web.cors.CorsConfigurationSource;

// /**
//  * Security Configuration
//  * 
//  * DEVELOPMENT MODE: Currently permits all requests for easier testing and integration
//  * PRODUCTION: Should implement JWT authentication and role-based authorization
//  */
// @Configuration
// @EnableWebSecurity
// public class SecurityConfig {

//     private final CorsConfigurationSource corsConfigurationSource;

//     public SecurityConfig(CorsConfigurationSource corsConfigurationSource) {
//         this.corsConfigurationSource = corsConfigurationSource;
//     }

//     @Bean
//     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//         http
//             // Enable CORS with custom configuration
//             .cors(cors -> cors.configurationSource(corsConfigurationSource))
            
//             // Disable CSRF for stateless REST API
//             .csrf(csrf -> csrf.disable())
            
//             // Set session management to stateless
//             .sessionManagement(session -> 
//                 session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
//             )
            
//             // Configure authorization
//             .authorizeHttpRequests(auth -> auth
//                 // Allow all requests (development mode)
//                 .anyRequest().permitAll()
                
//                 // /* PRODUCTION CONFIGURATION (uncomment when JWT is implemented):
                
//                 // Public endpoints - no authentication required
//                 .requestMatchers(
//                     "/api/auth/**",           // Authentication endpoints
//                     "/api/patients/register", // Patient registration
//                     "/api/doctors/search/**", // Public doctor search
//                     "/api/actuator/health",   // Health check
//                     "/api/swagger-ui/**",     // Swagger UI
//                     "/api/api-docs/**"        // API documentation
//                 ).permitAll()
                
//                 // Patient-only endpoints
//                 .requestMatchers("/api/patients/**").hasAnyRole("PATIENT", "ADMIN")
                
//                 // Doctor-only endpoints
//                 .requestMatchers("/api/doctors/**").hasAnyRole("DOCTOR", "ADMIN")
                
//                 // Appointment endpoints - patients and doctors
//                 .requestMatchers("/api/appointments/**").hasAnyRole("PATIENT", "DOCTOR", "ADMIN")
                
//                 // Billing endpoints - admin and authorized users
//                 .requestMatchers("/api/billing/**").hasAnyRole("ADMIN", "BILLING")
                
//                 // All other requests require authentication
//                 .anyRequest().authenticated()
//                 // */
//             );

//         return http.build();
//     }

//     /*
//      * TODO: Add these beans when implementing JWT authentication:
//      * 
//      * @Bean
//      * public PasswordEncoder passwordEncoder() {
//      *     return new BCryptPasswordEncoder();
//      * }
//      * 
//      * @Bean
//      * public AuthenticationManager authenticationManager(
//      *         AuthenticationConfiguration authConfig) throws Exception {
//      *     return authConfig.getAuthenticationManager();
//      * }
//      */
// }



//==========================

package com.medmeeasy.patientportal.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        System.out.println("🚀 Loaded SecurityConfig - NO LOGIN, NO SECURITY");

        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> {})
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll()
            );

        return http.build();
    }
}
