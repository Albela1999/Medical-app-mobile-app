package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.dto.ApiResponse;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.service.EmailVerificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/email-verification")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
@Tag(name = "Email Verification", description = "Email verification APIs")
public class EmailVerificationController {
    
    private final EmailVerificationService emailVerificationService;
    
    /**
     * Verify email using token
     */
    @GetMapping("/verify")
    @Operation(summary = "Verify email", description = "Verify user email using token from email link")
    public ResponseEntity<ApiResponse<Map<String, Object>>> verifyEmail(
            @Parameter(description = "Verification token") @RequestParam String token) {
        log.info("REST request to verify email with token");
        
        Patient patient = emailVerificationService.verifyEmail(token);
        
        Map<String, Object> response = new HashMap<>();
        response.put("patientId", patient.getPatientId());
        response.put("email", patient.getEmail());
        response.put("firstName", patient.getFirstName());
        response.put("lastName", patient.getLastName());
        response.put("emailVerified", patient.getEmailVerified());
        
        return ResponseEntity.ok(
            ApiResponse.success(
                "Email verified successfully. You can now log in.",
                response
            )
        );
    }
    
    /**
     * Resend verification email
     */
    @PostMapping("/resend")
    @Operation(summary = "Resend verification email", description = "Resend verification email to user")
    public ResponseEntity<ApiResponse<String>> resendVerificationEmail(
            @Parameter(description = "User email address") @RequestParam String email) {
        log.info("REST request to resend verification email to: {}", email);
        
        emailVerificationService.resendVerificationEmail(email);
        
        return ResponseEntity.ok(
            ApiResponse.success(
                "Verification email has been sent to " + email,
                "SUCCESS"
            )
        );
    }
}
