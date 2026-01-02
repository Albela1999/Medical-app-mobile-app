package com.medmeeasy.diagnostic.sample.service;

import com.medmeeasy.diagnostic.sample.dto.SampleCreateRequest;
import com.medmeeasy.diagnostic.sample.dto.SampleResponse;
import com.medmeeasy.diagnostic.sample.dto.SampleUpdateRequest;

import java.util.List;
import java.util.UUID;

public interface SampleService {

    SampleResponse registerSample(SampleCreateRequest request);

    List<SampleResponse> getAllSamples();

    SampleResponse getSample(UUID id);          // ✅ UUID

    SampleResponse updateSample(
            UUID id,                            // ✅ UUID
            SampleUpdateRequest request
    );

    void deleteSample(UUID id);                 // ✅ UUID
}
