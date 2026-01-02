package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.EmailVerificationToken;
import com.medmeeasy.patientportal.model.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface EmailVerificationTokenRepository extends JpaRepository<EmailVerificationToken, UUID> {
    
    Optional<EmailVerificationToken> findByToken(String token);
    
    Optional<EmailVerificationToken> findByPatientAndIsUsedFalse(Patient patient);
    
    List<EmailVerificationToken> findByPatient(Patient patient);
    
    @Query("SELECT t FROM EmailVerificationToken t WHERE t.expiresAt < :now")
    List<EmailVerificationToken> findExpiredTokens(LocalDateTime now);
    
    @Modifying
    @Query("DELETE FROM EmailVerificationToken t WHERE t.expiresAt < :now")
    void deleteExpiredTokens(LocalDateTime now);
    
    @Query("SELECT COUNT(t) FROM EmailVerificationToken t WHERE t.patient = :patient AND t.createdAt > :since")
    long countRecentTokensByPatient(Patient patient, LocalDateTime since);
}
