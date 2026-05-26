package com.medmeeasy.diagnostic.qualitycontrol.repository;

import com.medmeeasy.diagnostic.qualitycontrol.entity.DiagnosticQualityControl;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DiagnosticQualityControlRepository
        extends JpaRepository<DiagnosticQualityControl, UUID> {
    List<DiagnosticQualityControl> findByFacilityId(UUID facilityId);
    java.util.Optional<DiagnosticQualityControl> findByQcIdAndFacilityId(UUID qcId, UUID facilityId);
}
