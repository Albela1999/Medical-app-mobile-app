package com.medmeeasy.diagnostic.reports.service.impl;

import com.medmeeasy.diagnostic.reports.dto.ReportCreateRequest;
import com.medmeeasy.diagnostic.reports.dto.ReportResponse;
import com.medmeeasy.diagnostic.reports.entity.Report;
import com.medmeeasy.diagnostic.reports.repository.ReportRepository;
import com.medmeeasy.diagnostic.reports.service.ReportService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.medmeeasy.patientportal.service.EmailService;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;

import java.io.ByteArrayOutputStream;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final ReportRepository repo;
    private final EmailService emailService;

    @Override
    public ReportResponse createReport(ReportCreateRequest req, UUID facilityId) {

        String generatedCode = "RPT-" + System.currentTimeMillis();

        Report report = Report.builder()
                .facilityId(facilityId)
                .reportCode(generatedCode)
                .patientName(req.getPatientName())
                .patientCode(req.getPatientCode())
                .testRequestId(req.getTestRequestId())
                .testName(req.getTestName())
                .doctorName(req.getDoctorName())
                .status("Processing")
                .generatedAt(LocalDateTime.now())
                .generatedBy(req.getGeneratedBy())
                .verifiedBy(req.getVerifiedBy())
                .doctorNotes(req.getDoctorNotes())
                .build();

        Report savedReport = repo.save(report);
        return toResponse(savedReport);
    }

    @Override
    public List<ReportResponse> getAllReports(UUID facilityId) {
        return repo.findByFacilityId(facilityId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public ReportResponse getReport(String id, UUID facilityId) {
        Report report = repo.findByReportIdAndFacilityId(UUID.fromString(id), facilityId)
                .orElseThrow(() -> new RuntimeException("Report not found or access denied"));
        return toResponse(report);
    }

    @Override
    public byte[] downloadReport(String id, UUID facilityId) {
        Report report = repo.findByReportIdAndFacilityId(UUID.fromString(id), facilityId)
                .orElseThrow(() -> new RuntimeException("Report not found or access denied"));

        if (report.getFilePath() != null) {
            try {
                return Files.readAllBytes(Paths.get(report.getFilePath()));
            } catch (Exception e) {
                // Fallback to generation if file not found
            }
        }

        // Generate simple PDF
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            PdfWriter writer = new PdfWriter(baos);
            PdfDocument pdf = new PdfDocument(writer);
            Document document = new Document(pdf);

            document.add(new Paragraph("DIAGNOSTIC REPORT").setBold().setFontSize(18));
            document.add(new Paragraph("Report Code: " + report.getReportCode()));
            document.add(new Paragraph("Patient Code: " + (report.getPatientCode() != null ? report.getPatientCode() : "N/A")));
            document.add(new Paragraph("Test ID: " + (report.getTestRequestId() != null ? report.getTestRequestId() : "N/A")));
            document.add(new Paragraph("Patient: " + report.getPatientName()));
            document.add(new Paragraph("Doctor Reference: " + (report.getDoctorName() != null ? report.getDoctorName() : "N/A")));
            document.add(new Paragraph("Test: " + report.getTestName()));
            document.add(new Paragraph("Status: " + report.getStatus()));
            document.add(new Paragraph("Generated At: " + report.getGeneratedAt()));
            document.add(new Paragraph("Verified By: " + report.getVerifiedBy()));
            document.add(new Paragraph("Notes: " + report.getDoctorNotes()));

            document.close();
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate report PDF", e);
        }
    }
  
    @Override
    public void sendReport(String id, String email, UUID facilityId) {
        Report report = repo.findByReportIdAndFacilityId(UUID.fromString(id), facilityId)
                .orElseThrow(() -> new RuntimeException("Report not found or access denied"));

        emailService.sendReportEmail(email, report.getPatientName(), report.getTestName(), report.getReportCode());
    }

    @Override
    public void deleteReport(String id, UUID facilityId) {
        Report report = repo.findByReportIdAndFacilityId(UUID.fromString(id), facilityId)
                .orElseThrow(() -> new RuntimeException("Report not found or access denied"));
        repo.delete(report);
    }

    private ReportResponse toResponse(Report r) {
        return ReportResponse.builder()
                .reportId(r.getReportId().toString())
                .reportCode(r.getReportCode())
                .patientName(r.getPatientName())
                .patientCode(r.getPatientCode())
                .testRequestId(r.getTestRequestId())
                .testName(r.getTestName())
                .doctorName(r.getDoctorName())
                .status(r.getStatus())
                .generatedAt(r.getGeneratedAt())
                .generatedBy(r.getGeneratedBy())
                .verifiedBy(r.getVerifiedBy())
                .doctorNotes(r.getDoctorNotes())
                .filePath(r.getFilePath())
                .build();
    }
}
