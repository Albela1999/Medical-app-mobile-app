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
@RequestMapping("/api/diagnostic/patients")
@RequiredArgsConstructor
public class DiagnosticPatientController {

    private final DiagnosticPatientService service;

    @GetMapping
    public List<PatientResponse> getAll() {
        return service.getAll();
    }

    @PostMapping
    public PatientResponse create(@RequestBody CreatePatientRequest req) {
        return service.create(req);
    }

    @PutMapping("/{id}")
    public PatientResponse update(
            @PathVariable UUID id,
            @RequestBody UpdatePatientRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        service.delete(id);
    }
}
