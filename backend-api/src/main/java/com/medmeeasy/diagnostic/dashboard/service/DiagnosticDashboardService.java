package com.medmeeasy.diagnostic.dashboard.service;

import java.util.List;
import java.util.Map;

public interface DiagnosticDashboardService {

    Map<String, Object> getSummary();
    List<Map<String, Object>> getPendingTests();
    List<Map<String, Object>> getRecentReports();
    List<Map<String, Object>> getTopTests();
}
