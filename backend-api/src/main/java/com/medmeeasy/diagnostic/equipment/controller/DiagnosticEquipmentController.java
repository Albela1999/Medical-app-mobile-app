package com.medmeeasy.diagnostic.equipment.controller;

import com.medmeeasy.diagnostic.equipment.dto.CreateEquipmentRequest;
import com.medmeeasy.diagnostic.equipment.dto.UpdateEquipmentStatusRequest;
import com.medmeeasy.diagnostic.equipment.entity.DiagnosticEquipment;
import com.medmeeasy.diagnostic.equipment.service.DiagnosticEquipmentService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/equipment")
@RequiredArgsConstructor
public class DiagnosticEquipmentController {

    private final DiagnosticEquipmentService service;

    // ➕ Add Equipment
    @PostMapping
    public DiagnosticEquipment create(
            @RequestBody CreateEquipmentRequest req,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.create(req, facilityId);
    }

    // 📋 Get All Equipment
    @GetMapping
    public List<DiagnosticEquipment> getAll(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getAll(facilityId);
    }

    // 🔄 Update Equipment Status (Action Button)
    @PutMapping("/{id}/status")
    public DiagnosticEquipment updateStatus(
            @PathVariable UUID id,
            @RequestBody UpdateEquipmentStatusRequest req,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.updateStatus(id, req, facilityId);
    }
}
