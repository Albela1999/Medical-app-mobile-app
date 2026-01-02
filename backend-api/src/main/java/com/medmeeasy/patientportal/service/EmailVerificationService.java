package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.exception.BusinessException;
import com.medmeeasy.patientportal.exception.ResourceNotFoundException;
import com.medmeeasy.patientportal.model.entity.EmailVerificationToken;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.repository.EmailVerificationTokenRepository;
import com.medmeeasy.patientportal.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailVerificationService {
    
    private final EmailVerificationTokenRepository tokenRepository;
    private final PatientRepository patientRepository;
    private final EmailService emailService;
    
    private static final int TOKEN_EXPIRY_HOURS = 24;
    private static final int MAX_RESEND_PER_HOUR = 3;
    
    @Transactional
    public String createVerificationToken(Patient patient) {
        log.info("Creating verification token for patient: {}", patient.getEmail());
        
        // Generate unique token
        String token = UUID.randomUUID().toString();
        
        // Create token entity
        EmailVerificationToken verificationToken = EmailVerificationToken.builder()
                .token(token)
                .patient(patient)
                .expiresAt(LocalDateTime.now().plusHours(TOKEN_EXPIRY_HOURS))
                .isUsed(false)
                .build();
        
        tokenRepository.save(verificationToken);
        log.info("Verification token created successfully for patient: {}", patient.getEmail());
        
        return token;
    }
    
    @Transactional
    public void sendVerificationEmail(Patient patient) {
        log.info("Sending verification email to: {}", patient.getEmail());
        
        // Check rate limiting
        LocalDateTime oneHourAgo = LocalDateTime.now().minusHours(1);
        long recentTokenCount = tokenRepository.countRecentTokensByPatient(patient, oneHourAgo);
        
        if (recentTokenCount >= MAX_RESEND_PER_HOUR) {
            throw new BusinessException(
                "Too many verification emails sent. Please try again later.",
                "RATE_LIMIT_EXCEEDED"
            );
        }
        
        // Create new token
        String token = createVerificationToken(patient);
        
        // Send email asynchronously
        try {
            emailService.sendVerificationEmail(
                patient.getEmail(),
                patient.getFirstName(),
                token
            );
            log.info("Verification email sent successfully to: {}", patient.getEmail());
        } catch (Exception e) {
            log.error("Failed to send verification email to: {}", patient.getEmail(), e);
            throw new BusinessException("Failed to send verification email", "EMAIL_SEND_FAILED");
        }
    }
    
    @Transactional
    public Patient verifyEmail(String token) {
        log.info("Verifying email with token");
        
        // Find token
        EmailVerificationToken verificationToken = tokenRepository.findByToken(token)
                .orElseThrow(() -> new BusinessException(
                    "Invalid verification token",
                    "INVALID_TOKEN"
                ));
        
        // Check if already used
        if (verificationToken.getIsUsed()) {
            throw new BusinessException(
                "This verification link has already been used",
                "TOKEN_ALREADY_USED"
            );
        }
        
        // Check if expired
        if (verificationToken.isExpired()) {
            throw new BusinessException(
                "This verification link has expired. Please request a new one.",
                "TOKEN_EXPIRED"
            );
        }
        
        // Get patient
        Patient patient = verificationToken.getPatient();
        
        // Mark patient as verified
        patient.setEmailVerified(true);
        patient.setIsVerified(true);
        patientRepository.save(patient);
        
        // Mark token as used
        verificationToken.setIsUsed(true);
        verificationToken.setVerifiedAt(LocalDateTime.now());
        tokenRepository.save(verificationToken);
        
        log.info("Email verified successfully for patient: {}", patient.getEmail());
        
        return patient;
    }
    
    @Transactional
    public void resendVerificationEmail(String email) {
        log.info("Resending verification email to: {}", email);
        
        // Find patient by email
        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Patient",
                    "email",
                    email
                ));
        
        // Check if already verified
        if (Boolean.TRUE.equals(patient.getEmailVerified())) {
            throw new BusinessException(
                "Email is already verified",
                "EMAIL_ALREADY_VERIFIED"
            );
        }
        
        // Send new verification email
        sendVerificationEmail(patient);
    }
    
    @Transactional
    public void cleanupExpiredTokens() {
        log.info("Cleaning up expired verification tokens");
        tokenRepository.deleteExpiredTokens(LocalDateTime.now());
        log.info("Expired tokens cleaned up successfully");
    }
}
