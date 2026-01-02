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

@Service
@RequiredArgsConstructor
public class DiagnosticDashboardServiceImpl
        implements DiagnosticDashboardService {

    private final DiagnosticDashboardRepository repository;
    private final InvoiceRepository invoiceRepository; // ✅ correct repo

    @Override
    public Map<String, Object> getSummary() {
        Map<String, Object> map = new HashMap<>();

        // 🔹 Today time range (safe)
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);

        // 🔹 Test metrics
        map.put(
                "todayTests",
                repository.countTodayTests(startOfDay, endOfDay)
        );
        map.put(
                "pendingReports",
                repository.countPendingReports()
        );
        map.put(
                "totalTests",
                repository.countTotalTests()
        );

        // 🔹 Revenue (BigDecimal → safe value)
        BigDecimal todayRevenue = invoiceRepository.sumTodayRevenue();
        map.put(
                "revenue",
                todayRevenue != null ? todayRevenue : BigDecimal.ZERO
        );

        return map;
    }

    @Override
    public List<Map<String, Object>> getPendingTests() {
        return repository.pendingTests()
                .stream()
                .map(row -> Map.of(
                        "testName", row[0],
                        "count", row[1]
                ))
                .toList();
    }

    @Override
    public List<Map<String, Object>> getRecentReports() {
        return repository
                .recentReports(PageRequest.of(0, 5))
                .stream()
                .map(row -> Map.of(
                        "patientName", row[0],
                        "testName", row[1]
                ))
                .toList();
    }

    @Override
    public List<Map<String, Object>> getTopTests() {
        return repository.topTests()
                .stream()
                .map(row -> Map.of(
                        "test", row[0],
                        "count", row[1]
                ))
                .toList();
    }
}
