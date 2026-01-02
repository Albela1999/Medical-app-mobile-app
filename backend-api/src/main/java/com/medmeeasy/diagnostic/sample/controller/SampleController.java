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
@RequestMapping("/api/diagnostic/samples")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SampleController {

    private final SampleService sampleService;

    // ✅ CREATE
    @PostMapping
    public SampleResponse registerSample(
            @RequestBody SampleCreateRequest request
    ) {
        return sampleService.registerSample(request);
    }

    // ✅ GET ALL
    @GetMapping
    public List<SampleResponse> getAllSamples() {
        return sampleService.getAllSamples();
    }

    // ✅ GET BY ID
    @GetMapping("/{id}")
    public SampleResponse getSample(@PathVariable UUID id) {
        return sampleService.getSample(id);
    }

    // ✅ UPDATE
    @PutMapping("/{id}")
    public SampleResponse updateSample(
            @PathVariable UUID id,
            @RequestBody SampleUpdateRequest request
    ) {
        return sampleService.updateSample(id, request);
    }

    // ✅ DELETE
    @DeleteMapping("/{id}")
    public void deleteSample(@PathVariable UUID id) {
        sampleService.deleteSample(id);
    }
}
