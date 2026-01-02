package com.medmeeasy.clinicmanagement.controller;

import com.medmeeasy.clinicmanagement.dto.DiagnosticFacilityRegistrationRequest;
import com.medmeeasy.clinicmanagement.service.DiagnosticFacilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/diagnostic")
@RequiredArgsConstructor
@CrossOrigin("*")
public class DiagnosticFacilityController {

    private final DiagnosticFacilityService service;

    @PostMapping("/register")
public ResponseEntity<?> register(@RequestBody DiagnosticFacilityRegistrationRequest request) {

    String facilityId = service.register(request); // returns UUID string

    return ResponseEntity.ok(
        new ApiResponse(
                true,
                "Facility registered successfully",
                facilityId
        )
    );
}


    record ApiResponse(boolean success, String message, String facilityId) {}
}
