package com.medmeeasy.diagnostic.qualitycontrol.controller;

import com.medmeeasy.diagnostic.qualitycontrol.dto.CreateQualityControlRequest;
import com.medmeeasy.diagnostic.qualitycontrol.dto.QualityControlResponse;
import com.medmeeasy.diagnostic.qualitycontrol.service.DiagnosticQualityControlService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/quality-control")
@RequiredArgsConstructor
@CrossOrigin
public class DiagnosticQualityControlController {

    private final DiagnosticQualityControlService service;

    // ➕ Add QC
    @PostMapping
    public QualityControlResponse create(
            @RequestBody CreateQualityControlRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.create(request, facilityId);
    }

    // 📋 Get all QC
    @GetMapping
    public List<QualityControlResponse> getAll(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getAll(facilityId);
    }

    // ❌ Delete QC
    @DeleteMapping("/{qcId}")
    public void delete(
            @PathVariable UUID qcId,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        service.delete(qcId, facilityId);
    }

    // 🔄 Update status only
    @PatchMapping("/{qcId}/status")
    public QualityControlResponse updateStatus(
            @PathVariable UUID qcId,
            @RequestBody Map<String, String> body,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.updateStatus(qcId, body.get("qcStatus"), facilityId);
    }
}
