package com.medmeeasy.referral.controller;

import com.medmeeasy.referral.dto.CreateReferralRequest;
import com.medmeeasy.referral.dto.UpdateReferralStatusRequest;
import com.medmeeasy.referral.entity.Referral;
import com.medmeeasy.referral.service.ReferralService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/referrals")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReferralController {

    private final ReferralService service;

    // =========================
    // CREATE REFERRAL
    // =========================
    @PostMapping
    public Referral create(@RequestBody CreateReferralRequest req) {
        return service.create(req);
    }

    // =========================
    // 🔥 GET ALL REFERRALS (MISSING EARLIER)
    // =========================
    @GetMapping
    public List<Referral> getAll() {
        return service.getAll();
    }

    // =========================
    // GET BY REFERRAL CODE
    // =========================
    @GetMapping("/code/{code}")
    public Referral getByCode(@PathVariable String code) {
        return service.getByCode(code);
    }

    // =========================
    // SENT REFERRALS (CLINIC)
    // =========================
    @GetMapping("/sent/{clinicId}")
    public List<Referral> sent(@PathVariable UUID clinicId) {
        return service.getSentReferrals(clinicId);
    }

    // =========================
    // INCOMING REFERRALS (DIAGNOSTIC)
    // =========================
    @GetMapping("/incoming/{diagnosticId}")
    public List<Referral> incoming(@PathVariable UUID diagnosticId) {
        return service.getIncomingReferrals(diagnosticId);
    }

    // =========================
    // UPDATE REFERRAL STATUS
    // =========================
    @PatchMapping("/{id}/status")
    public Referral updateStatus(
            @PathVariable UUID id,
            @RequestBody UpdateReferralStatusRequest req
    ) {
        return service.updateStatus(id, req.getStatus());
    }
}
