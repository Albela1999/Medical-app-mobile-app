package com.medmeeasy.diagnostic.reports.controller;

import com.medmeeasy.diagnostic.reports.dto.ReportCreateRequest;
import com.medmeeasy.diagnostic.reports.dto.ReportResponse;
import com.medmeeasy.diagnostic.reports.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
@RequestMapping("/diagnostic/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @PostMapping
    public ReportResponse createReport(
            @RequestBody ReportCreateRequest req,
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return reportService.createReport(req, facilityId);
    }

    @GetMapping
    public List<ReportResponse> getAllReports(
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return reportService.getAllReports(facilityId);
    }

    @GetMapping("/{id}")
    public ReportResponse getReport(
            @PathVariable String id,
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        return reportService.getReport(id, facilityId);
    }

    @GetMapping("/{id}/download")
    public org.springframework.http.ResponseEntity<org.springframework.core.io.Resource> downloadReport(
            @PathVariable String id,
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        byte[] data = reportService.downloadReport(id, facilityId);
        org.springframework.core.io.ByteArrayResource resource = new org.springframework.core.io.ByteArrayResource(data);

        return org.springframework.http.ResponseEntity.ok()
                .header(org.springframework.http.HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=report-" + id + ".pdf")
                .contentType(org.springframework.http.MediaType.APPLICATION_PDF)
                .contentLength(data.length)
                .body(resource);
    }

    @PostMapping("/{id}/send")
    public void sendReport(
            @PathVariable String id,
            @RequestParam(required = false) String email,
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        // If email is not provided, maybe use patient's email from some other service? 
        // For now, assume it's provided or throw error.
        if (email == null || email.isEmpty()) {
            throw new RuntimeException("Email is required");
        }
        reportService.sendReport(id, email, facilityId);
    }

    @DeleteMapping("/{id}")
    public void deleteReport(
            @PathVariable String id,
            @RequestHeader("X-Facility-Id") java.util.UUID facilityId
    ) {
        reportService.deleteReport(id, facilityId);
    }
}
