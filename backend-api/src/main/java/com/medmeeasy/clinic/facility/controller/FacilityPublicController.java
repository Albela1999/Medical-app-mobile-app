package com.medmeeasy.clinic.facility.controller;

import com.medmeeasy.clinic.facility.entity.ClinicFacility;
import com.medmeeasy.clinic.facility.repository.ClinicFacilityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/facilities")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class FacilityPublicController {

    private final ClinicFacilityRepository repository;

    // 🔥 GET ALL APPROVED FACILITIES
    @GetMapping
    public List<ClinicFacility> getApprovedFacilities() {
        return repository.findByActiveTrue();
    }
}