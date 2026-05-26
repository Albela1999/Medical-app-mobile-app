package com.medmeeasy.diagnostic.qualitycontrol.service;

import com.medmeeasy.diagnostic.qualitycontrol.dto.CreateQualityControlRequest;
import com.medmeeasy.diagnostic.qualitycontrol.dto.QualityControlResponse;

import java.util.List;
import java.util.UUID;

public interface DiagnosticQualityControlService {

    QualityControlResponse create(CreateQualityControlRequest request, UUID facilityId);

    List<QualityControlResponse> getAll(UUID facilityId);

    void delete(UUID qcId, UUID facilityId);

    QualityControlResponse updateStatus(UUID qcId, String qcStatus, UUID facilityId);
}
