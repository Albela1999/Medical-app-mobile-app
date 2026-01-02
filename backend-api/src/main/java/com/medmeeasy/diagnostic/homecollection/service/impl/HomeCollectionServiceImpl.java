package com.medmeeasy.diagnostic.homecollection.service.impl;

import com.medmeeasy.diagnostic.homecollection.dto.CreateHomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.dto.UpdateHomeCollectionStatusRequest;
import com.medmeeasy.diagnostic.homecollection.entity.HomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.repository.HomeCollectionRepository;
import com.medmeeasy.diagnostic.homecollection.service.HomeCollectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class HomeCollectionServiceImpl implements HomeCollectionService {

    private final HomeCollectionRepository repository;

    @Override
    public HomeCollectionRequest create(CreateHomeCollectionRequest req) {

        HomeCollectionRequest entity = HomeCollectionRequest.builder()
                .patientName(req.getPatientName())
                .patientPhone(req.getPatientPhone())
                .patientAddress(req.getPatientAddress())
                .testNames(req.getTestNames())
                .preferredDate(req.getPreferredDate())
                .preferredTimeSlot(req.getPreferredTimeSlot())
                .paymentStatus("PENDING")
                .build();

        return repository.save(entity);
    }

    @Override
    public List<HomeCollectionRequest> getAll() {
        return repository.findAll();
    }

    @Override
    public HomeCollectionRequest updateStatus(
            UUID id,
            UpdateHomeCollectionStatusRequest req
    ) {
        HomeCollectionRequest entity =
                repository.findById(id).orElseThrow();

        entity.setCollectionStatus(req.getCollectionStatus());
        entity.setPhlebotomistName(req.getPhlebotomistName());
        entity.setPhlebotomistPhone(req.getPhlebotomistPhone());

        return repository.save(entity);
    }
}
