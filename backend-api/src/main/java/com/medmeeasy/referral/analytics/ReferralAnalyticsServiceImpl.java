package com.medmeeasy.referral.analytics;

import com.medmeeasy.referral.repository.ReferralRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReferralAnalyticsServiceImpl
        implements ReferralAnalyticsService {

    private final ReferralRepository repository;

    @Override
    public Map<String, Object> getSummary() {

        long total = repository.totalReferrals();
        long completed = repository.completedReferrals();

        double conversion =
                total == 0 ? 0 : (completed * 100.0) / total;

        BigDecimal commission = repository.totalCommission();

        Map<String, Object> map = new HashMap<>();
        map.put("totalReferrals", total);
        map.put("completedReferrals", completed);
        map.put("conversionRate", conversion);
        map.put("totalCommission", commission);

        return map;
    }
}
