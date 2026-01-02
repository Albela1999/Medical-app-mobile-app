package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.PatientCredential;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

/**
 * PatientCredential Repository - Authentication and Authorization
 */
@Repository
public interface PatientCredentialRepository extends JpaRepository<PatientCredential, UUID> {

    // Find by username
    Optional<PatientCredential> findByUsername(String username);

    // Find by patient ID
    Optional<PatientCredential> findByPatient_PatientId(UUID patientId);

    // Find by email verification token
    Optional<PatientCredential> findByEmailVerificationToken(String token);

    // Find by password reset token
    Optional<PatientCredential> findByPasswordResetToken(String token);

    // Find by refresh token
    Optional<PatientCredential> findByRefreshToken(String refreshToken);

    // Check if username exists
    boolean existsByUsername(String username);

    // Find active credentials
    @Query("SELECT pc FROM PatientCredential pc WHERE pc.isActive = true AND pc.isLocked = false")
    java.util.List<PatientCredential> findAllActiveCredentials();

    // Find locked accounts
    @Query("SELECT pc FROM PatientCredential pc WHERE pc.isLocked = true")
    java.util.List<PatientCredential> findAllLockedAccounts();

    // Update last login
    @Modifying
    @Query("UPDATE PatientCredential pc SET pc.lastLoginAt = :loginTime, pc.lastLoginIp = :ipAddress " +
           "WHERE pc.credentialId = :credentialId")
    void updateLastLogin(@Param("credentialId") UUID credentialId,
                        @Param("loginTime") LocalDateTime loginTime,
                        @Param("ipAddress") String ipAddress);

    // Reset failed login attempts
    @Modifying
    @Query("UPDATE PatientCredential pc SET pc.failedLoginAttempts = 0, pc.isLocked = false, " +
           "pc.accountLockedUntil = null WHERE pc.credentialId = :credentialId")
    void resetFailedLoginAttempts(@Param("credentialId") UUID credentialId);

    // Increment failed login attempts
    @Modifying
    @Query("UPDATE PatientCredential pc SET pc.failedLoginAttempts = pc.failedLoginAttempts + 1 " +
           "WHERE pc.credentialId = :credentialId")
    void incrementFailedLoginAttempts(@Param("credentialId") UUID credentialId);

    // Update refresh token
    @Modifying
    @Query("UPDATE PatientCredential pc SET pc.refreshToken = :token, " +
           "pc.refreshTokenExpiresAt = :expiresAt WHERE pc.credentialId = :credentialId")
    void updateRefreshToken(@Param("credentialId") UUID credentialId,
                           @Param("token") String token,
                           @Param("expiresAt") LocalDateTime expiresAt);

    // Clear refresh token
    @Modifying
    @Query("UPDATE PatientCredential pc SET pc.refreshToken = null, pc.refreshTokenExpiresAt = null " +
           "WHERE pc.credentialId = :credentialId")
    void clearRefreshToken(@Param("credentialId") UUID credentialId);

    // Find accounts pending email verification
    @Query("SELECT pc FROM PatientCredential pc WHERE pc.isEmailVerified = false AND pc.isActive = true")
    java.util.List<PatientCredential> findPendingEmailVerification();

    // Count active users
    long countByIsActiveTrueAndIsLockedFalse();
}
