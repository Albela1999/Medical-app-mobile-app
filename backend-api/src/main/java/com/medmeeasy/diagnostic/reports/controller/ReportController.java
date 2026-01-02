package com.medmeeasy.diagnostic.reports.controller;

import com.medmeeasy.diagnostic.reports.dto.ReportCreateRequest;
import com.medmeeasy.diagnostic.reports.dto.ReportResponse;
import com.medmeeasy.diagnostic.reports.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/diagnostic/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @PostMapping
    public ReportResponse createReport(@RequestBody ReportCreateRequest req) {
        return reportService.createReport(req);
    }

    @GetMapping
    public List<ReportResponse> getAllReports() {
        return reportService.getAllReports();
    }

    @GetMapping("/{id}")
    public ReportResponse getReport(@PathVariable String id) {
        return reportService.getReport(id);
    }
}
