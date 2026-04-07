package com.medmeeasy.clinic.facility.controller;

import com.medmeeasy.clinic.facility.dto.ApproveRequest;
import com.medmeeasy.clinic.facility.dto.RejectRequestDto;
import com.medmeeasy.clinic.facility.dto.ApproveResponseDto;
import com.medmeeasy.clinic.facility.entity.ClinicFacility;
import com.medmeeasy.clinic.facility.service.FacilityApprovalService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/facility-approval")
@RequiredArgsConstructor
public class FacilityApprovalController {

    private final FacilityApprovalService approvalService;
    

    @GetMapping("/pending")
    public List<ClinicFacility> getPending() {
        return approvalService.getPendingFacilities();
    }

    @PostMapping("/{id}/approve")
    public ApproveResponseDto approve(
            @PathVariable Integer id,
            @RequestBody ApproveRequest req
    ) {
        return approvalService.approve(id, req);
    }

    @PostMapping("/{id}/reject")
    public ApproveResponseDto reject(
            @PathVariable Integer id,
            @RequestBody RejectRequestDto req
    ) {
        return approvalService.reject(id, req);
    }
}
