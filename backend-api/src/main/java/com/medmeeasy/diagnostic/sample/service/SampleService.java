package com.medmeeasy.diagnostic.sample.service;

import com.medmeeasy.diagnostic.sample.dto.SampleCreateRequest;
import com.medmeeasy.diagnostic.sample.dto.SampleResponse;
import com.medmeeasy.diagnostic.sample.dto.SampleUpdateRequest;

import java.util.List;
import java.util.UUID;

public interface SampleService {

    SampleResponse registerSample(SampleCreateRequest request, UUID facilityId);

    List<SampleResponse> getAllSamples(UUID facilityId);

    SampleResponse getSample(UUID id, UUID facilityId);

    SampleResponse updateSample(
            UUID id,
            SampleUpdateRequest request,
            UUID facilityId
    );

    void deleteSample(UUID id, UUID facilityId);
}
