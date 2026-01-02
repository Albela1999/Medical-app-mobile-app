package com.medmeeasy.diagnostic.testrequest.controller;

import com.medmeeasy.diagnostic.testrequest.dto.CreateTestRequestRequest;
import com.medmeeasy.diagnostic.testrequest.dto.UpdateTestRequestRequest;
import com.medmeeasy.diagnostic.testrequest.entity.DiagnosticReportRequest;
import com.medmeeasy.diagnostic.testrequest.service.DiagnosticTestRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/diagnostic/test-requests")
@RequiredArgsConstructor
public class DiagnosticTestRequestController {

    private final DiagnosticTestRequestService service;

    @GetMapping
    public List<DiagnosticReportRequest> getAll() {
        return service.getAll();
    }

    @PostMapping
    public DiagnosticReportRequest create(
            @RequestBody CreateTestRequestRequest request
    ) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public DiagnosticReportRequest update(
            @PathVariable UUID id,
            @RequestBody UpdateTestRequestRequest request
    ) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        service.delete(id);
    }
}
