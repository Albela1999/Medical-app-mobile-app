package com.medmeeasy.diagnostic.homecollection.service;

import com.medmeeasy.diagnostic.homecollection.dto.CreateHomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.dto.UpdateHomeCollectionStatusRequest;
import com.medmeeasy.diagnostic.homecollection.entity.HomeCollectionRequest;

import java.util.List;
import java.util.UUID;

public interface HomeCollectionService {

    HomeCollectionRequest create(CreateHomeCollectionRequest req);

    List<HomeCollectionRequest> getAll();

    HomeCollectionRequest updateStatus(
            UUID id,
            UpdateHomeCollectionStatusRequest req
    );
}
