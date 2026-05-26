package com.medmeeasy.diagnostic.dashboard.controller;

import com.medmeeasy.diagnostic.dashboard.service.DiagnosticDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/diagnostic/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class DiagnosticDashboardController {

    private final DiagnosticDashboardService service;

    @GetMapping("/summary")
    public Map<String, Object> summary(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return service.getSummary(facilityId);
    }

    @GetMapping("/pending-tests")
    public List<Map<String, Object>> pendingTests(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return service.getPendingTests(facilityId);
    }

    @GetMapping("/recent-reports")
    public List<Map<String, Object>> recentReports(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return service.getRecentReports(facilityId);
    }

    @GetMapping("/top-tests")
    public List<Map<String, Object>> topTests(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return service.getTopTests(facilityId);
    }
}
