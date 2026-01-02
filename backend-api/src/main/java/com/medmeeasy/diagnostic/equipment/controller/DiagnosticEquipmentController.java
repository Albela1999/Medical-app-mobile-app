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
@RequestMapping("/api/diagnostic/equipment")
@RequiredArgsConstructor
public class DiagnosticEquipmentController {

    private final DiagnosticEquipmentService service;

    // ➕ Add Equipment
    @PostMapping
    public DiagnosticEquipment create(
            @RequestBody CreateEquipmentRequest req
    ) {
        return service.create(req);
    }

    // 📋 Get All Equipment
    @GetMapping
    public List<DiagnosticEquipment> getAll() {
        return service.getAll();
    }

    // 🔄 Update Equipment Status (Action Button)
    @PutMapping("/{id}/status")
    public DiagnosticEquipment updateStatus(
            @PathVariable UUID id,
            @RequestBody UpdateEquipmentStatusRequest req
    ) {
        return service.updateStatus(id, req);
    }
}
