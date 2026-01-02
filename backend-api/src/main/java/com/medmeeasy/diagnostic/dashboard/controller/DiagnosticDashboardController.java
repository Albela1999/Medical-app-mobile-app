package com.medmeeasy.diagnostic.dashboard.controller;

import com.medmeeasy.diagnostic.dashboard.service.DiagnosticDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/diagnostic/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class DiagnosticDashboardController {

    private final DiagnosticDashboardService service;

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        return service.getSummary();
    }

    @GetMapping("/pending-tests")
    public List<Map<String, Object>> pendingTests() {
        return service.getPendingTests();
    }

    @GetMapping("/recent-reports")
    public List<Map<String, Object>> recentReports() {
        return service.getRecentReports();
    }

    @GetMapping("/top-tests")
    public List<Map<String, Object>> topTests() {
        return service.getTopTests();
    }
}
