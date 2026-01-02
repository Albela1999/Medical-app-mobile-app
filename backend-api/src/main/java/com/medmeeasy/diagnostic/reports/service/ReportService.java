package com.medmeeasy.diagnostic.reports.service;

import com.medmeeasy.diagnostic.reports.dto.ReportCreateRequest;
import com.medmeeasy.diagnostic.reports.dto.ReportResponse;

import java.util.List;

public interface ReportService {
    ReportResponse createReport(ReportCreateRequest req);
    List<ReportResponse> getAllReports();
    ReportResponse getReport(String id);
}
