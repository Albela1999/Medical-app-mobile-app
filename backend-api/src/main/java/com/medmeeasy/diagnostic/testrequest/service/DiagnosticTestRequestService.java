package com.medmeeasy.diagnostic.testrequest.service;

import com.medmeeasy.diagnostic.testrequest.dto.CreateTestRequestRequest;
import com.medmeeasy.diagnostic.testrequest.dto.UpdateTestRequestRequest;
import com.medmeeasy.diagnostic.testrequest.entity.DiagnosticReportRequest;

import java.util.List;
import java.util.UUID;

public interface DiagnosticTestRequestService {

    DiagnosticReportRequest create(CreateTestRequestRequest req);

    DiagnosticReportRequest update(UUID reportId, UpdateTestRequestRequest req);

    List<DiagnosticReportRequest> getAll();

    void delete(UUID reportId);

    // 🔗 NEW: Create test request from referral
    DiagnosticReportRequest createFromReferral(
            UUID referralId,
            UUID referredById,
            String referredByType,
            String patientName,
            String testName
    );
}
