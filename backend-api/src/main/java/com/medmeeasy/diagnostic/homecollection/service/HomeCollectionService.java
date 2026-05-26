package com.medmeeasy.diagnostic.homecollection.service;

import com.medmeeasy.diagnostic.homecollection.dto.CreateHomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.dto.HomeCollectionResponse;
import com.medmeeasy.diagnostic.homecollection.dto.UpdateHomeCollectionStatusRequest;

import java.util.List;
import java.util.UUID;

public interface HomeCollectionService {

    HomeCollectionResponse create(CreateHomeCollectionRequest req, UUID facilityId);

    List<HomeCollectionResponse> getAll(UUID facilityId);

    HomeCollectionResponse updateStatus(
            UUID id,
            UpdateHomeCollectionStatusRequest req,
            UUID facilityId
    );
}
