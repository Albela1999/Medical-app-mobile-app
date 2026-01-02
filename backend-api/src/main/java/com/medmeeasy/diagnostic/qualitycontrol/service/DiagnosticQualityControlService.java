package com.medmeeasy.diagnostic.qualitycontrol.service;

import com.medmeeasy.diagnostic.qualitycontrol.dto.CreateQualityControlRequest;
import com.medmeeasy.diagnostic.qualitycontrol.dto.QualityControlResponse;

import java.util.List;
import java.util.UUID;

public interface DiagnosticQualityControlService {

    QualityControlResponse create(CreateQualityControlRequest request);

    List<QualityControlResponse> getAll();

    void delete(UUID qcId);

    QualityControlResponse updateStatus(UUID qcId, String qcStatus);
}
