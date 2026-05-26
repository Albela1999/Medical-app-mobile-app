package com.medmeeasy.referral.service.impl;

import com.medmeeasy.diagnostic.testrequest.service.DiagnosticTestRequestService;
import com.medmeeasy.diagnostic.billing.repository.InvoiceRepository;
import com.medmeeasy.referral.dto.CreateReferralRequest;
import com.medmeeasy.referral.entity.Referral;
import com.medmeeasy.referral.repository.ReferralRepository;
import com.medmeeasy.referral.service.ReferralService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReferralServiceImpl implements ReferralService {

    private final ReferralRepository referralRepository;
    private final DiagnosticTestRequestService testRequestService;
    private final InvoiceRepository invoiceRepository;

    // =========================
    // CREATE REFERRAL
    // =========================
    @Override
    public Referral create(CreateReferralRequest req) {

        Referral referral = new Referral();

        referral.setReferralCode("REF-" + System.currentTimeMillis());

        referral.setReferredByType(req.getReferredByType());
        referral.setReferredById(req.getReferredById());
        referral.setReferredToType(req.getReferredToType());
        referral.setReferredToId(req.getReferredToId());

        referral.setPatientId(req.getPatientId());
        referral.setPatientName(req.getPatientName());
        referral.setPatientPhone(req.getPatientPhone());

        referral.setServiceType(req.getServiceType());
        referral.setServiceName(req.getServiceName());

        // 🔹 SAFE commission defaults
        referral.setCommissionType("NONE");
        referral.setCommissionValue(BigDecimal.ZERO);
        referral.setCommissionAmount(BigDecimal.ZERO);

        referral.setStatus("CREATED");

        Referral saved = referralRepository.save(referral);

        /*
         🔐 IMPORTANT:
         Only call auto-test creation IF method exists.
         If you haven't implemented createFromReferral yet,
         COMMENT THIS BLOCK for now.
        */
        /*
        if ("LAB_TEST".equalsIgnoreCase(req.getServiceType())) {
            testRequestService.createFromReferral(
                    saved.getReferralId(),
                    saved.getReferredById(),
                    saved.getReferredByType(),
                    saved.getPatientName(),
                    saved.getServiceName()
            );
        }
        */

        return saved;
    }

    // =========================
    // UPDATE STATUS + COMMISSION
    // =========================
    @Override
    public Referral updateStatus(UUID referralId, String status) {

        Referral referral = referralRepository.findById(referralId)
                .orElseThrow(() ->
                        new RuntimeException("Referral not found: " + referralId)
                );

        referral.setStatus(status);

        // 💰 Calculate commission only on COMPLETED
        if ("COMPLETED".equalsIgnoreCase(status)) {

            BigDecimal invoiceAmount = referral.getReferredToId() != null
                    ? invoiceRepository.sumTotalRevenue(referral.getReferredToId())
                    : BigDecimal.ZERO;

            BigDecimal commission = calculateCommission(
                    referral.getCommissionType(),
                    referral.getCommissionValue(),
                    invoiceAmount
            );

            referral.setCommissionAmount(commission);
        }

        return referralRepository.save(referral);
    }

    // =========================
    // COMMISSION CALCULATION
    // =========================
    private BigDecimal calculateCommission(
            String type,
            BigDecimal value,
            BigDecimal invoiceAmount
    ) {
        if (type == null || "NONE".equalsIgnoreCase(type)) {
            return BigDecimal.ZERO;
        }

        if ("FIXED".equalsIgnoreCase(type)) {
            return value != null ? value : BigDecimal.ZERO;
        }

        if ("PERCENTAGE".equalsIgnoreCase(type)) {
            if (value == null || invoiceAmount == null) {
                return BigDecimal.ZERO;
            }
            return invoiceAmount
                    .multiply(value)
                    .divide(BigDecimal.valueOf(100));
        }

        return BigDecimal.ZERO;
    }

    // =========================
    // READ METHODS
    // =========================
    @Override
    public Referral getByCode(String referralCode) {
        return referralRepository.findByReferralCode(referralCode)
                .orElseThrow(() ->
                        new RuntimeException("Referral not found with code: " + referralCode)
                );
    }

    @Override
    public List<Referral> getSentReferrals(UUID referredById) {
        return referralRepository.findByReferredById(referredById);
    }

    @Override
    public List<Referral> getIncomingReferrals(UUID referredToId) {
        return referralRepository.findByReferredToId(referredToId);
    }

    // 🔥 REQUIRED
    @Override
    public List<Referral> getAll() {
        return referralRepository.findAll();
    }
}
