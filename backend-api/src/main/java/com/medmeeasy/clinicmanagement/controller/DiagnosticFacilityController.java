package com.medmeeasy.clinicmanagement.controller;

import com.medmeeasy.clinicmanagement.dto.DiagnosticFacilityRegistrationRequest;
import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;
import com.medmeeasy.clinicmanagement.service.DiagnosticFacilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(
        value = "/api/v1/diagnostic",
        produces = MediaType.APPLICATION_JSON_VALUE
)
@RequiredArgsConstructor
@CrossOrigin("*")
public class DiagnosticFacilityController {

    private final DiagnosticFacilityService service;

    // ✅ REGISTER FACILITY
    @PostMapping(
            value = "/register",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<ApiResponse> register(
            @RequestBody DiagnosticFacilityRegistrationRequest request
    ) {
        UUID facilityId = service.register(request);

        return ResponseEntity.ok(
                new ApiResponse(
                        true,
                        "Facility registered successfully",
                        facilityId.toString()
                )
        );
    }

    // ✅ GET ALL PENDING FACILITIES (FOR APPROVAL SCREEN)
    @GetMapping("/pending")
    public ResponseEntity<List<DiagnosticFacility>> getPendingFacilities() {
        return ResponseEntity.ok(service.getPendingFacilities());
    }

    // ✅ GET SINGLE FACILITY (FOR VIEW MODAL)
    @GetMapping("/{id}")
    public ResponseEntity<DiagnosticFacility> getFacility(
            @PathVariable Integer id
    ) {
        return ResponseEntity.ok(service.getFacilityById(id));
    }

    // ✅ APPROVE FACILITY
    @PutMapping("/{id}/approve")
    public ResponseEntity<SimpleResponse> approveFacility(
            @PathVariable Integer id
    ) {
        service.approveFacility(id);
        return ResponseEntity.ok(
                new SimpleResponse(true, "Facility approved")
        );
    }

    // ✅ REJECT FACILITY
    @PutMapping("/{id}/reject")
    public ResponseEntity<SimpleResponse> rejectFacility(
            @PathVariable Integer id,
            @RequestParam String reason
    ) {
        service.rejectFacility(id, reason);
        return ResponseEntity.ok(
                new SimpleResponse(true, "Facility rejected")
        );
    }

    // 🔹 RESPONSE RECORDS
    public record ApiResponse(
            boolean success,
            String message,
            String facilityId
    ) {}

    public record SimpleResponse(
            boolean success,
            String message
    ) {}
}
