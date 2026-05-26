package com.medmeeasy.diagnostic.dashboard.service;

import java.util.List;
import java.util.Map;

import java.util.UUID;

public interface DiagnosticDashboardService {

    Map<String, Object> getSummary(UUID facilityId);
    List<Map<String, Object>> getPendingTests(UUID facilityId);
    List<Map<String, Object>> getRecentReports(UUID facilityId);
    List<Map<String, Object>> getTopTests(UUID facilityId);
}
