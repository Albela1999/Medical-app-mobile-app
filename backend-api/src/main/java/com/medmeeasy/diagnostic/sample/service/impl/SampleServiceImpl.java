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
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SampleServiceImpl implements SampleService {

    private final SampleRepository repository;

    @Override
    public SampleResponse registerSample(SampleCreateRequest req, UUID facilityId) {
        Sample entity = Sample.builder()
                .facilityId(facilityId)
                .patientName(req.getPatientName())
                .patientCode(req.getPatientCode())
                .testRequestId(req.getTestRequestId())
                .testName(req.getTestName())
                .sampleType(req.getSampleType())
                .doctorName(req.getDoctorName())
                .status("COLLECTED")
                .build();
        return toResponse(repository.save(entity));
    }

    @Override
    public List<SampleResponse> getAllSamples(UUID facilityId) {
        return repository.findByFacilityId(facilityId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public SampleResponse getSample(UUID id, UUID facilityId) {
        Sample sample = repository.findBySampleIdAndFacilityId(id, facilityId)
                .orElseThrow(() -> new RuntimeException("Sample not found or access denied"));
        return toResponse(sample);
    }

    @Override
    public SampleResponse updateSample(UUID id, SampleUpdateRequest req, UUID facilityId) {
        Sample entity = repository.findBySampleIdAndFacilityId(id, facilityId)
                .orElseThrow(() -> new RuntimeException("Sample not found or access denied"));

        if (req.getPatientName() != null) entity.setPatientName(req.getPatientName());
        if (req.getPatientCode() != null) entity.setPatientCode(req.getPatientCode());
        if (req.getTestRequestId() != null) entity.setTestRequestId(req.getTestRequestId());
        if (req.getTestName() != null) entity.setTestName(req.getTestName());
        if (req.getSampleType() != null) entity.setSampleType(req.getSampleType());
        if (req.getDoctorName() != null) entity.setDoctorName(req.getDoctorName());
        if (req.getStatus() != null) entity.setStatus(req.getStatus());

        return toResponse(repository.save(entity));
    }

    @Override
    public void deleteSample(UUID id, UUID facilityId) {
        Sample sample = repository.findBySampleIdAndFacilityId(id, facilityId)
                .orElseThrow(() -> new RuntimeException("Sample not found or access denied"));
        repository.delete(sample);
    }

    private SampleResponse toResponse(Sample s) {
        return SampleResponse.builder()
                .sampleId(s.getSampleId())
                .patientName(s.getPatientName())
                .patientCode(s.getPatientCode())
                .testRequestId(s.getTestRequestId())
                .testName(s.getTestName())
                .sampleType(s.getSampleType())
                .doctorName(s.getDoctorName())
                .status(s.getStatus())
                .collectionTime(s.getCollectionTime())
                .build();
    }
}
