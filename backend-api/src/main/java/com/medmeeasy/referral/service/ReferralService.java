package com.medmeeasy.referral.service;

import com.medmeeasy.referral.dto.CreateReferralRequest;
import com.medmeeasy.referral.entity.Referral;

import java.util.List;
import java.util.UUID;

public interface ReferralService {

    Referral create(CreateReferralRequest request);

    Referral getByCode(String referralCode);

    List<Referral> getSentReferrals(UUID referredById);

    List<Referral> getIncomingReferrals(UUID referredToId);

    Referral updateStatus(UUID referralId, String status);

    // 🔥 REQUIRED (controller + frontend uses this)
    List<Referral> getAll();
}
