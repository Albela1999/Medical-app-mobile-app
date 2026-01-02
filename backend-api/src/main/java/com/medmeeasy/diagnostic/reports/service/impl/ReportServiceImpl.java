package com.medmeeasy.diagnostic.reports.service.impl;

import com.medmeeasy.diagnostic.reports.dto.ReportCreateRequest;
import com.medmeeasy.diagnostic.reports.dto.ReportResponse;
import com.medmeeasy.diagnostic.reports.entity.Report;
import com.medmeeasy.diagnostic.reports.repository.ReportRepository;
import com.medmeeasy.diagnostic.reports.service.ReportService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final ReportRepository repo;

 @Override
public ReportResponse createReport(ReportCreateRequest req) {

    String generatedCode = "RPT-" + System.currentTimeMillis();

    Report report = Report.builder()
            .reportCode(generatedCode)             // FIXED
            .patientName(req.getPatientName())
            .testName(req.getTestName())
            .status("Processing")
            .generatedAt(LocalDateTime.now())
            .verifiedBy(req.getVerifiedBy())
            .doctorNotes(req.getDoctorNotes())
            .build();

    return map(repo.save(report));
}



    @Override
    public List<ReportResponse> getAllReports() {
        return repo.findAll()
                .stream()
                .map(this::map)
                .toList();
    }

    @Override
    public ReportResponse getReport(String id) {
        Report report = repo.findById(UUID.fromString(id))
                .orElseThrow(() -> new RuntimeException("Report not found"));
        return map(report);
    }

    private ReportResponse map(Report r) {
        return ReportResponse.builder()
                .reportId(r.getReportId().toString())
                .reportCode(r.getReportCode())
                .patientName(r.getPatientName())
                .testName(r.getTestName())
                .status(r.getStatus())
                .generatedAt(r.getGeneratedAt())
                .verifiedBy(r.getVerifiedBy())
                .doctorNotes(r.getDoctorNotes())
                .filePath(r.getFilePath())
                .build();
    }
}
