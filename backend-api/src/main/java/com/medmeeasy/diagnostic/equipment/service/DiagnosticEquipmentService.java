package com.medmeeasy.diagnostic.equipment.service;

import com.medmeeasy.diagnostic.equipment.dto.CreateEquipmentRequest;
import com.medmeeasy.diagnostic.equipment.dto.UpdateEquipmentStatusRequest;
import com.medmeeasy.diagnostic.equipment.entity.DiagnosticEquipment;

import java.util.List;
import java.util.UUID;

public interface DiagnosticEquipmentService {

    DiagnosticEquipment create(CreateEquipmentRequest req);

    List<DiagnosticEquipment> getAll();

    DiagnosticEquipment updateStatus(UUID id, UpdateEquipmentStatusRequest req);
}
