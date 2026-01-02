package com.medmeeasy.diagnostic.testrequest.repository;

import com.medmeeasy.diagnostic.testrequest.entity.DiagnosticReportRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DiagnosticReportRequestRepository
        extends JpaRepository<DiagnosticReportRequest, UUID> {
}
