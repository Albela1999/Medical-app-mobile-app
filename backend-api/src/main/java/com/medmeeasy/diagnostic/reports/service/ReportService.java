package com.medmeeasy.diagnostic.reports.service;

import com.medmeeasy.diagnostic.reports.dto.ReportCreateRequest;
import com.medmeeasy.diagnostic.reports.dto.ReportResponse;

import java.util.List;
import java.util.UUID;

public interface ReportService {
    ReportResponse createReport(ReportCreateRequest req, UUID facilityId);
    List<ReportResponse> getAllReports(UUID facilityId);
    ReportResponse getReport(String id, UUID facilityId);
    byte[] downloadReport(String id, UUID facilityId);
    void sendReport(String id, String email, UUID facilityId);

    void deleteReport(String id, UUID facilityId);
}
