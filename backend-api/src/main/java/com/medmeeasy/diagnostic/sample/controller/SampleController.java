package com.medmeeasy.diagnostic.sample.controller;

import com.medmeeasy.diagnostic.sample.dto.SampleCreateRequest;
import com.medmeeasy.diagnostic.sample.dto.SampleResponse;
import com.medmeeasy.diagnostic.sample.dto.SampleUpdateRequest;
import com.medmeeasy.diagnostic.sample.service.SampleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/samples")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SampleController {

    private final SampleService sampleService;

    // ✅ CREATE
    @PostMapping
    public SampleResponse registerSample(
            @RequestBody SampleCreateRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return sampleService.registerSample(request, facilityId);
    }

    // ✅ GET ALL
    @GetMapping
    public List<SampleResponse> getAllSamples(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return sampleService.getAllSamples(facilityId);
    }

    // ✅ GET BY ID
    @GetMapping("/{id}")
    public SampleResponse getSample(
            @PathVariable UUID id,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return sampleService.getSample(id, facilityId);
    }

    // ✅ UPDATE
    @PutMapping("/{id}")
    public SampleResponse updateSample(
            @PathVariable UUID id,
            @RequestBody SampleUpdateRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return sampleService.updateSample(id, request, facilityId);
    }

    // ✅ DELETE
    @DeleteMapping("/{id}")
    public void deleteSample(
            @PathVariable UUID id,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        sampleService.deleteSample(id, facilityId);
    }
}
