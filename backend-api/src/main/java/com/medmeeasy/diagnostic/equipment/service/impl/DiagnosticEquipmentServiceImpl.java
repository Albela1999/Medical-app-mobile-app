package com.medmeeasy.diagnostic.equipment.service.impl;

import com.medmeeasy.diagnostic.equipment.dto.CreateEquipmentRequest;
import com.medmeeasy.diagnostic.equipment.dto.UpdateEquipmentStatusRequest;
import com.medmeeasy.diagnostic.equipment.entity.DiagnosticEquipment;
import com.medmeeasy.diagnostic.equipment.repository.DiagnosticEquipmentRepository;
import com.medmeeasy.diagnostic.equipment.service.DiagnosticEquipmentService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticEquipmentServiceImpl
        implements DiagnosticEquipmentService {

    private final DiagnosticEquipmentRepository repository;

    @Override
    public DiagnosticEquipment create(CreateEquipmentRequest req, UUID facilityId) {

        DiagnosticEquipment equipment = DiagnosticEquipment.builder()
                .equipmentCode(req.getEquipmentCode())
                .equipmentName(req.getEquipmentName())
                .facilityId(facilityId)
                .model(req.getModel())
                .lastCalibrationDate(req.getLastCalibrationDate())
                .nextServiceDate(req.getNextServiceDate())
                .remarks(req.getRemarks())
                .status("OPERATIONAL") // default
                .build();

        return repository.save(equipment);
    }

    @Override
    public List<DiagnosticEquipment> getAll(UUID facilityId) {
        return repository.findByFacilityId(facilityId);
    }

    @Override
    public DiagnosticEquipment updateStatus(
            UUID equipmentId,
            UpdateEquipmentStatusRequest req,
            UUID facilityId
    ) {
        DiagnosticEquipment equipment = repository.findByEquipmentIdAndFacilityId(equipmentId, facilityId)
                .orElseThrow(() ->
                        new RuntimeException("Equipment not found or access denied"));

        equipment.setStatus(req.getStatus());

        return repository.save(equipment);
    }
}
