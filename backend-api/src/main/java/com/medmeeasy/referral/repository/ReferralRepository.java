package com.medmeeasy.referral.repository;

import com.medmeeasy.referral.entity.Referral;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ReferralRepository extends JpaRepository<Referral, UUID> {

    // =========================
    // BASIC FETCH
    // =========================

    Optional<Referral> findByReferralCode(String referralCode);

    List<Referral> findByReferredById(UUID referredById);

    List<Referral> findByReferredToId(UUID referredToId);

    // =========================
    // ANALYTICS QUERIES (FIX)
    // =========================

    @Query("SELECT COUNT(r) FROM Referral r")
    long totalReferrals();

    @Query("SELECT COUNT(r) FROM Referral r WHERE r.status = 'COMPLETED'")
    long completedReferrals();

    @Query("SELECT COALESCE(SUM(r.commissionAmount), 0) FROM Referral r")
    BigDecimal totalCommission();
}
