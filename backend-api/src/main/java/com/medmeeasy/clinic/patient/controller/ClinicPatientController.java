package com.medmeeasy.clinic.patient.controller;

import com.medmeeasy.clinic.patient.dto.ClinicPatientRequest;
import com.medmeeasy.clinic.patient.dto.ClinicPatientResponse;
import com.medmeeasy.clinic.patient.service.ClinicPatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/clinic/patients")
@RequiredArgsConstructor
public class ClinicPatientController {

    private final ClinicPatientService service;

    @GetMapping("/all")
    public List<ClinicPatientResponse> all() {
        return service.getAllPatients();
    }

    @GetMapping("/{id}")
    public ClinicPatientResponse get(@PathVariable UUID id) {
        return service.getPatient(id);
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ClinicPatientResponse create(@RequestBody ClinicPatientRequest req) {
        return service.createPatient(req);
    }

    @PutMapping("/{id}")
    public ClinicPatientResponse update(@PathVariable UUID id, @RequestBody ClinicPatientRequest req) {
        return service.updatePatient(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        service.deletePatient(id);
    }
}
