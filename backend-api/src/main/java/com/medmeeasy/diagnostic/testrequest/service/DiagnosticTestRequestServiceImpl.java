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
    public DiagnosticReportRequest create(CreateTestRequestRequest req, UUID facilityId) {

        DiagnosticReportRequest entity = new DiagnosticReportRequest();

        // 🔥 AUTO-GENERATED & IMMUTABLE
        entity.setTestRequestId(generateTestRequestId());
        entity.setFacilityId(facilityId);

        entity.setPatientName(req.getPatientName());
        entity.setPatientCode(req.getPatientCode()); // ✅ Linked Patient Code
        entity.setTestName(req.getTestName());
        entity.setGeneratedBy(req.getGeneratedBy());
        entity.setRemarks(req.getRemarks());
        entity.setDoctorName(req.getDoctorName());

        entity.setReportStatus("GENERATED");

        return repository.save(entity);
    }

    private String generateTestRequestId() {
        // Pattern: TR + last 6 digits of timestamp + random (0-99)
        long ts = System.currentTimeMillis() % 1000000L;
        int random = (int) (Math.random() * 90) + 10;
        return String.format("TR-%06d%d", ts, random);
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
            UpdateTestRequestRequest req,
            UUID facilityId
    ) {

        DiagnosticReportRequest entity = repository.findByReportIdAndFacilityId(reportId, facilityId)
                .orElseThrow(() ->
                        new RuntimeException("Test Request not found or access denied: " + reportId)
                );

        /*
         🔥 RULE:
         - NEVER update testRequestId
        */

        if (req.getPatientName() != null) {
            entity.setPatientName(req.getPatientName());
        }

        if (req.getPatientCode() != null) {
            entity.setPatientCode(req.getPatientCode());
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
    public List<DiagnosticReportRequest> getAll(UUID facilityId) {
        return repository.findByFacilityId(facilityId);
    }

    // =========================
    // DELETE
    // =========================
    @Override
    public void delete(UUID reportId, UUID facilityId) {
        DiagnosticReportRequest entity = repository.findByReportIdAndFacilityId(reportId, facilityId)
                .orElseThrow(() ->
                        new RuntimeException("Test Request not found or access denied: " + reportId)
                );
        repository.delete(entity);
    }
}
