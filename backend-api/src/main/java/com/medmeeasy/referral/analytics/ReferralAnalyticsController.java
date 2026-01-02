package com.medmeeasy.referral.analytics;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/referrals/analytics")
@RequiredArgsConstructor
@CrossOrigin
public class ReferralAnalyticsController {

    private final ReferralAnalyticsService service;

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        return service.getSummary();
    }
}
