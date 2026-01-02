package com.medmeeasy.diagnostic.sample.service.impl;

import com.medmeeasy.diagnostic.sample.dto.SampleCreateRequest;
import com.medmeeasy.diagnostic.sample.dto.SampleResponse;
import com.medmeeasy.diagnostic.sample.dto.SampleUpdateRequest;
import com.medmeeasy.diagnostic.sample.entity.Sample;
import com.medmeeasy.diagnostic.sample.repository.SampleRepository;
import com.medmeeasy.diagnostic.sample.service.SampleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SampleServiceImpl implements SampleService {

    private final SampleRepository repository;

    // ✅ CREATE
    @Override
    public SampleResponse registerSample(SampleCreateRequest request) {
        Sample sample = Sample.builder()
                .patientName(request.getPatientName())
                .testName(request.getTestName())
                .sampleType(request.getSampleType())
                .status("COLLECTED")
                .build();

        Sample saved = repository.save(sample);
        return toResponse(saved);
    }

    // ✅ GET ALL
    @Override
    public List<SampleResponse> getAllSamples() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // ✅ GET BY ID
    @Override
    public SampleResponse getSample(UUID id) {
        Sample sample = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sample not found"));
        return toResponse(sample);
    }

    // ✅ UPDATE
    @Override
    public SampleResponse updateSample(UUID id, SampleUpdateRequest request) {
        Sample sample = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sample not found"));

        sample.setPatientName(request.getPatientName());
        sample.setTestName(request.getTestName());
        sample.setSampleType(request.getSampleType());

        if (request.getStatus() != null) {
            sample.setStatus(request.getStatus());
        }

        Sample updated = repository.save(sample);
        return toResponse(updated);
    }

    // ✅ DELETE
    @Override
    public void deleteSample(UUID id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Sample not found");
        }
        repository.deleteById(id);
    }

    // 🔁 ENTITY → DTO
    private SampleResponse toResponse(Sample s) {
        return SampleResponse.builder()
                .sampleId(s.getSampleId())   // ✅ UUID → UUID (CORRECT)
                .patientName(s.getPatientName())
                .testName(s.getTestName())
                .sampleType(s.getSampleType())
                .status(s.getStatus())
                .collectionTime(s.getCollectionTime())
                .build();
    }
}
