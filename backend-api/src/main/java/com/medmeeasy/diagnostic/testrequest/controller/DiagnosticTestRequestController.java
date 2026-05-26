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
@RequestMapping("/diagnostic/test-requests")
@RequiredArgsConstructor
public class DiagnosticTestRequestController {

    private final DiagnosticTestRequestService service;

    @GetMapping
    public List<DiagnosticReportRequest> getAll(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getAll(facilityId);
    }

    @PostMapping
    public DiagnosticReportRequest create(
            @RequestBody CreateTestRequestRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.create(request, facilityId);
    }

    @PutMapping("/{id}")
    public DiagnosticReportRequest update(
            @PathVariable UUID id,
            @RequestBody UpdateTestRequestRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.update(id, request, facilityId);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id, @RequestHeader("X-Facility-Id") UUID facilityId) {
        service.delete(id, facilityId);
    }
}
