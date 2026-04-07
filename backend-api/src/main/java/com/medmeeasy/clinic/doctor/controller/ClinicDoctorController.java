package com.medmeeasy.clinic.doctor.controller;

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
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ClinicDoctorController {

    private final ClinicDoctorService service;

    // ✅ GET ALL DOCTORS (MAIN API)
    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public List<ClinicDoctorResponse> all() {
        log.info("📥 Fetching all doctors");
        return service.listAll();
    }

    // ✅ OPTIONAL (for old frontend using /all)
    @GetMapping(value = "/all", produces = MediaType.APPLICATION_JSON_VALUE)
    public List<ClinicDoctorResponse> allLegacy() {
        log.info("📥 Fetching all doctors (legacy /all)");
        return service.listAll();
    }

    // ✅ GET BY ID
    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ClinicDoctorResponse get(@PathVariable UUID id) {
        log.info("📥 Fetch doctor {}", id);
        return service.get(id);
    }

    // ✅ CREATE
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ClinicDoctorResponse create(@RequestBody ClinicDoctorRequest req) {
        log.info("📌 CREATE Doctor → {}", req);
        return service.create(req);
    }

    // ✅ UPDATE
    @PutMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ClinicDoctorResponse update(@PathVariable UUID id,
                                       @RequestBody ClinicDoctorRequest req) {
        log.info("✏ UPDATE Doctor {} → {}", id, req);
        return service.update(id, req);
    }

    // ✅ DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        log.info("🗑 DELETE Doctor {}", id);
        service.delete(id);
    }
}