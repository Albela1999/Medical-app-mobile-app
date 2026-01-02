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
@RequestMapping("/api/diagnostic/quality-control")
@RequiredArgsConstructor
@CrossOrigin
public class DiagnosticQualityControlController {

    private final DiagnosticQualityControlService service;

    // ➕ Add QC
    @PostMapping
    public QualityControlResponse create(
            @RequestBody CreateQualityControlRequest request
    ) {
        return service.create(request);
    }

    // 📋 Get all QC
    @GetMapping
    public List<QualityControlResponse> getAll() {
        return service.getAll();
    }

    // ❌ Delete QC
    @DeleteMapping("/{qcId}")
    public void delete(@PathVariable UUID qcId) {
        service.delete(qcId);
    }

    // 🔄 Update status only
    @PatchMapping("/{qcId}/status")
    public QualityControlResponse updateStatus(
            @PathVariable UUID qcId,
            @RequestBody Map<String, String> body
    ) {
        return service.updateStatus(qcId, body.get("qcStatus"));
    }
}
