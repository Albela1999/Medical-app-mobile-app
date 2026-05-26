package com.medmeeasy.diagnostic.patient.controller;

import com.medmeeasy.diagnostic.patient.dto.CreatePatientRequest;
import com.medmeeasy.diagnostic.patient.dto.PatientResponse;
import com.medmeeasy.diagnostic.patient.dto.UpdatePatientRequest;
import com.medmeeasy.diagnostic.patient.service.DiagnosticPatientService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/patients")
@RequiredArgsConstructor
public class DiagnosticPatientController {

    private final DiagnosticPatientService service;

    @GetMapping
    public List<PatientResponse> getAll(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getAll(facilityId);
    }

    @PostMapping
    public PatientResponse create(
            @RequestBody CreatePatientRequest req,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.create(req, facilityId);
    }

    @PutMapping("/{id}")
    public PatientResponse update(
            @PathVariable UUID id,
            @RequestBody UpdatePatientRequest req,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.update(id, req, facilityId);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id, @RequestHeader("X-Facility-Id") UUID facilityId) {
        service.delete(id, facilityId);
    }
}
