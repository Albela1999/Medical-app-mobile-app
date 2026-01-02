package com.medmeeasy.clinic.dashboard.controller;

import com.medmeeasy.clinic.dashboard.dto.ClinicDashboardResponse;
import com.medmeeasy.clinic.dashboard.service.ClinicDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clinic/dashboard")
@RequiredArgsConstructor
public class ClinicDashboardController {

    private final ClinicDashboardService service;

    @GetMapping
    public ClinicDashboardResponse getDashboard(
            @RequestParam(required = false) String clinicId
    ) {
        // fallback for dev/testing
        if (clinicId == null) {
            clinicId = "DEFAULT_CLINIC";
        }
        return service.getDashboard(clinicId);
    }
}

