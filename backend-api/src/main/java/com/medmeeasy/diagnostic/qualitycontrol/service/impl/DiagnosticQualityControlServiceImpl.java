package com.medmeeasy.diagnostic.qualitycontrol.service.impl;

import com.medmeeasy.diagnostic.qualitycontrol.dto.CreateQualityControlRequest;
import com.medmeeasy.diagnostic.qualitycontrol.dto.QualityControlResponse;
import com.medmeeasy.diagnostic.qualitycontrol.entity.DiagnosticQualityControl;
import com.medmeeasy.diagnostic.qualitycontrol.repository.DiagnosticQualityControlRepository;
import com.medmeeasy.diagnostic.qualitycontrol.service.DiagnosticQualityControlService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticQualityControlServiceImpl
        implements DiagnosticQualityControlService {

    private final DiagnosticQualityControlRepository repository;

    @Override
    public QualityControlResponse create(CreateQualityControlRequest req) {

        DiagnosticQualityControl qc = DiagnosticQualityControl.builder()
                .qcType(req.getQcType())
                .parameterName(req.getParameterName())
                .equipmentName(req.getEquipmentName())
                .expectedRange(req.getExpectedRange())
                .observedValue(req.getObservedValue())
                .qcStatus(req.getQcStatus() != null ? req.getQcStatus() : "PENDING")
                .checkedBy(req.getCheckedBy())
                .checkedDate(req.getCheckedDate())
                .remarks(req.getRemarks())
                .build();

        return toResponse(repository.save(qc));
    }

    @Override
    public List<QualityControlResponse> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public void delete(UUID qcId) {
        if (!repository.existsById(qcId)) {
            throw new RuntimeException("Quality Control record not found");
        }
        repository.deleteById(qcId);
    }

    @Override
    public QualityControlResponse updateStatus(UUID qcId, String qcStatus) {

        DiagnosticQualityControl qc = repository.findById(qcId)
                .orElseThrow(() ->
                        new RuntimeException("Quality Control record not found"));

        qc.setQcStatus(qcStatus);
        return toResponse(repository.save(qc));
    }

    // 🔁 ENTITY → DTO
    private QualityControlResponse toResponse(DiagnosticQualityControl qc) {
        return QualityControlResponse.builder()
                .qcId(qc.getQcId())
                .qcType(qc.getQcType())
                .parameterName(qc.getParameterName())
                .equipmentName(qc.getEquipmentName())
                .expectedRange(qc.getExpectedRange())
                .observedValue(qc.getObservedValue())
                .qcStatus(qc.getQcStatus())
                .checkedBy(qc.getCheckedBy())
                .checkedDate(qc.getCheckedDate())
                .remarks(qc.getRemarks())
                .build();
    }
}
