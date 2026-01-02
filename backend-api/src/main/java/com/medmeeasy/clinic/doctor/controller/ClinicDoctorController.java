package com.medmeeasy.clinic.doctor.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.medmeeasy.clinic.doctor.dto.ClinicDoctorRequest;
import com.medmeeasy.clinic.doctor.dto.ClinicDoctorResponse;
import com.medmeeasy.clinic.doctor.service.ClinicDoctorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@Slf4j
@RestController
@RequestMapping("/api/clinic/doctors")
@RequiredArgsConstructor
public class ClinicDoctorController {

    private final ClinicDoctorService service;
    private final ObjectMapper objectMapper;

    @GetMapping("/all")
    public List<ClinicDoctorResponse> all() {
        return service.listAll();
    }

    @GetMapping("/{id}")
    public ClinicDoctorResponse get(@PathVariable UUID id) {
        return service.get(id);
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ClinicDoctorResponse create(@RequestBody ClinicDoctorRequest req) {
        log.info("📌 CREATE Doctor Payload → {}", safeJson(req));
        return service.create(req);
    }

    @PutMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ClinicDoctorResponse update(@PathVariable UUID id,
                                       @RequestBody ClinicDoctorRequest req) {
        log.info("✏ UPDATE Doctor {} Payload → {}", id, safeJson(req));
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        log.info("🗑 DELETE Doctor {}", id);
        service.delete(id);
    }

    private String safeJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (Exception e) {
            return "<json-error>";
        }
    }
}
