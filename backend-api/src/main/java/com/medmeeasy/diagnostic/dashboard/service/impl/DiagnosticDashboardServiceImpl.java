package com.medmeeasy.diagnostic.dashboard.service.impl;

import com.medmeeasy.diagnostic.billing.repository.InvoiceRepository;
import com.medmeeasy.diagnostic.dashboard.repository.DiagnosticDashboardRepository;
import com.medmeeasy.diagnostic.dashboard.service.DiagnosticDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticDashboardServiceImpl
        implements DiagnosticDashboardService {

    private final DiagnosticDashboardRepository repository;
    private final InvoiceRepository invoiceRepository; // ✅ correct repo

    @Override
    public Map<String, Object> getSummary(UUID facilityId) {
        Map<String, Object> map = new HashMap<>();

        // 🔹 Today time range (safe)
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);

        // 🔹 Test metrics
        map.put(
                "todayTests",
                repository.countTodayTests(facilityId, startOfDay, endOfDay)
        );
        map.put(
                "pendingReports",
                repository.countPendingReports(facilityId)
        );
        map.put(
                "totalTests",
                repository.countTotalTests(facilityId)
        );

        // 🔹 Revenue (BigDecimal → safe value)
        BigDecimal todayRevenue = invoiceRepository.sumTodayRevenue(facilityId);
        map.put(
                "revenue",
                todayRevenue != null ? todayRevenue : BigDecimal.ZERO
        );

        return map;
    }

    @Override
    public List<Map<String, Object>> getPendingTests(UUID facilityId) {
        return repository.pendingTests(facilityId)
                .stream()
                .map(row -> Map.of(
                        "testName", row[0],
                        "count", row[1]
                ))
                .toList();
    }

    @Override
    public List<Map<String, Object>> getRecentReports(UUID facilityId) {
        return repository
                .recentReports(facilityId, PageRequest.of(0, 5))
                .stream()
                .map(row -> Map.of(
                        "patientName", row[0],
                        "testName", row[1]
                ))
                .toList();
    }

    @Override
    public List<Map<String, Object>> getTopTests(UUID facilityId) {
        return repository.topTests(facilityId)
                .stream()
                .map(row -> Map.of(
                        "test", row[0],
                        "count", row[1]
                ))
                .toList();
    }
}
