package com.medmeeasy.diagnostic.testrequest.service;

import com.medmeeasy.diagnostic.testrequest.dto.CreateTestRequestRequest;
import com.medmeeasy.diagnostic.testrequest.dto.UpdateTestRequestRequest;
import com.medmeeasy.diagnostic.testrequest.entity.DiagnosticReportRequest;
import com.medmeeasy.diagnostic.testrequest.repository.DiagnosticReportRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticTestRequestServiceImpl
        implements DiagnosticTestRequestService {

    private final DiagnosticReportRequestRepository repository;

    // =========================
    // CREATE TEST REQUEST (NORMAL)
    // =========================
    @Override
    public DiagnosticReportRequest create(CreateTestRequestRequest req) {

        DiagnosticReportRequest entity = new DiagnosticReportRequest();

        // 🔥 REQUIRED & IMMUTABLE
        entity.setTestRequestId(req.getTestRequestId());

        entity.setPatientName(req.getPatientName());
        entity.setTestName(req.getTestName());
        entity.setGeneratedBy(req.getGeneratedBy());
        entity.setRemarks(req.getRemarks());

        entity.setReportStatus("GENERATED");

        return repository.save(entity);
    }

    // =========================
    // 🔗 CREATE FROM REFERRAL (NEW)
    // =========================
    @Override
    public DiagnosticReportRequest createFromReferral(
            UUID referralId,
            UUID referredById,
            String referredByType,
            String patientName,
            String testName
    ) {

        DiagnosticReportRequest entity = new DiagnosticReportRequest();

        // 🔥 Generate business ID internally
        entity.setTestRequestId("TR-REF-" + System.currentTimeMillis());

        entity.setReferralId(referralId);
        entity.setReferredById(referredById);
        entity.setReferredByType(referredByType);

        entity.setPatientName(patientName);
        entity.setTestName(testName);

        entity.setReportStatus("PENDING");

        return repository.save(entity);
    }

    // =========================
    // UPDATE TEST REQUEST
    // =========================
    @Override
    public DiagnosticReportRequest update(
            UUID reportId,
            UpdateTestRequestRequest req
    ) {

        DiagnosticReportRequest entity = repository.findById(reportId)
                .orElseThrow(() ->
                        new RuntimeException("Test Request not found: " + reportId)
                );

        /*
         🔥 RULE:
         - NEVER update testRequestId
        */

        if (req.getPatientName() != null) {
            entity.setPatientName(req.getPatientName());
        }

        if (req.getTestName() != null) {
            entity.setTestName(req.getTestName());
        }

        if (req.getGeneratedBy() != null) {
            entity.setGeneratedBy(req.getGeneratedBy());
        }

        if (req.getRemarks() != null) {
            entity.setRemarks(req.getRemarks());
        }

        if (req.getReportStatus() != null) {
            entity.setReportStatus(req.getReportStatus());
        }

        return repository.save(entity);
    }

    // =========================
    // GET ALL
    // =========================
    @Override
    public List<DiagnosticReportRequest> getAll() {
        return repository.findAll();
    }

    // =========================
    // DELETE
    // =========================
    @Override
    public void delete(UUID reportId) {
        repository.deleteById(reportId);
    }
}
