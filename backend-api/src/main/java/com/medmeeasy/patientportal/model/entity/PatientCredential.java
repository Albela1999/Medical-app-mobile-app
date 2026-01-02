package com.medmeeasy.patientportal.model.entity;

import com.medmeeasy.patientportal.model.enums.UserRole;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * PatientCredential Entity - Maps to security.patient_credentials table
 * Handles authentication and authorization
 */
@Entity
@Table(name = "patient_credentials", schema = "security")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PatientCredential {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "credential_id", updatable = false, nullable = false)
    private UUID credentialId;

    // Patient Reference (One-to-One)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false, unique = true)
    private Patient patient;

    // Credentials
    @Column(name = "username", nullable = false, unique = true, length = 100)
    private String username;

    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    @Column(name = "password_salt", length = 100)
    private String passwordSalt;

    // Role
    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false, length = 50)
    @Builder.Default
    private UserRole role = UserRole.PATIENT;

    // Account Status
    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "is_locked", nullable = false)
    @Builder.Default
    private Boolean isLocked = false;

    @Column(name = "is_email_verified", nullable = false)
    @Builder.Default
    private Boolean isEmailVerified = false;

    @Column(name = "is_phone_verified", nullable = false)
    @Builder.Default
    private Boolean isPhoneVerified = false;

    // Security Tracking
    @Column(name = "failed_login_attempts")
    @Builder.Default
    private Integer failedLoginAttempts = 0;

    @Column(name = "last_login_at")
    private LocalDateTime lastLoginAt;

    @Column(name = "last_login_ip", length = 50)
    private String lastLoginIp;

    @Column(name = "last_password_change_at")
    private LocalDateTime lastPasswordChangeAt;

    @Column(name = "account_locked_until")
    private LocalDateTime accountLockedUntil;

    // Verification Tokens
    @Column(name = "email_verification_token", length = 255)
    private String emailVerificationToken;

    @Column(name = "email_verification_token_expires_at")
    private LocalDateTime emailVerificationTokenExpiresAt;

    @Column(name = "phone_verification_token", length = 10)
    private String phoneVerificationToken;

    @Column(name = "phone_verification_token_expires_at")
    private LocalDateTime phoneVerificationTokenExpiresAt;

    @Column(name = "password_reset_token", length = 255)
    private String passwordResetToken;

    @Column(name = "password_reset_token_expires_at")
    private LocalDateTime passwordResetTokenExpiresAt;

    // Two-Factor Authentication
    @Column(name = "two_factor_enabled", nullable = false)
    @Builder.Default
    private Boolean twoFactorEnabled = false;

    @Column(name = "two_factor_secret", length = 100)
    private String twoFactorSecret;

    // Session Management
    @Column(name = "refresh_token", length = 500)
    private String refreshToken;

    @Column(name = "refresh_token_expires_at")
    private LocalDateTime refreshTokenExpiresAt;

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Version
    @Column(name = "version", nullable = false)
    @Builder.Default
    private Integer version = 1;

    // Business Methods
    public boolean isAccountLocked() {
        if (!isLocked) {
            return false;
        }
        if (accountLockedUntil != null && accountLockedUntil.isBefore(LocalDateTime.now())) {
            return false; // Lock has expired
        }
        return true;
    }

    public boolean isEmailVerificationTokenValid() {
        return emailVerificationToken != null &&
               emailVerificationTokenExpiresAt != null &&
               emailVerificationTokenExpiresAt.isAfter(LocalDateTime.now());
    }

    public boolean isPhoneVerificationTokenValid() {
        return phoneVerificationToken != null &&
               phoneVerificationTokenExpiresAt != null &&
               phoneVerificationTokenExpiresAt.isAfter(LocalDateTime.now());
    }

    public boolean isPasswordResetTokenValid() {
        return passwordResetToken != null &&
               passwordResetTokenExpiresAt != null &&
               passwordResetTokenExpiresAt.isAfter(LocalDateTime.now());
    }

    public boolean isRefreshTokenValid() {
        return refreshToken != null &&
               refreshTokenExpiresAt != null &&
               refreshTokenExpiresAt.isAfter(LocalDateTime.now());
    }

    public boolean canLogin() {
        return isActive && !isAccountLocked();
    }

    public void incrementFailedLoginAttempts() {
        this.failedLoginAttempts = (this.failedLoginAttempts == null ? 0 : this.failedLoginAttempts) + 1;
        
        // Lock account after 5 failed attempts
        if (this.failedLoginAttempts >= 5) {
            this.isLocked = true;
            this.accountLockedUntil = LocalDateTime.now().plusHours(1);
        }
    }

    public void resetFailedLoginAttempts() {
        this.failedLoginAttempts = 0;
        this.isLocked = false;
        this.accountLockedUntil = null;
    }

    public void recordSuccessfulLogin(String ipAddress) {
        this.lastLoginAt = LocalDateTime.now();
        this.lastLoginIp = ipAddress;
        resetFailedLoginAttempts();
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (role == null) {
            role = UserRole.PATIENT;
        }
        if (isActive == null) {
            isActive = true;
        }
        if (isLocked == null) {
            isLocked = false;
        }
        if (failedLoginAttempts == null) {
            failedLoginAttempts = 0;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
