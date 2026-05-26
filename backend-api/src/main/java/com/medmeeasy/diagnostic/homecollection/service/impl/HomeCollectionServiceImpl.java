package com.medmeeasy.diagnostic.homecollection.service.impl;

import com.medmeeasy.diagnostic.homecollection.dto.CreateHomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.dto.HomeCollectionResponse;
import com.medmeeasy.diagnostic.homecollection.dto.UpdateHomeCollectionStatusRequest;
import com.medmeeasy.diagnostic.homecollection.entity.HomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.repository.HomeCollectionRepository;
import com.medmeeasy.diagnostic.homecollection.service.HomeCollectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HomeCollectionServiceImpl implements HomeCollectionService {

    private final HomeCollectionRepository repository;

    @Override
    public HomeCollectionResponse create(CreateHomeCollectionRequest req, UUID facilityId) {
        HomeCollectionRequest entity = HomeCollectionRequest.builder()
                .facilityId(facilityId)
                .patientName(req.getPatientName())
                .patientCode(req.getPatientCode())
                .testRequestId(req.getTestRequestId())
                .patientPhone(req.getPatientPhone())
                .patientAddress(req.getPatientAddress())
                .testNames(req.getTestNames())
                .preferredDate(req.getPreferredDate())
                .preferredTimeSlot(req.getPreferredTimeSlot())
                .doctorName(req.getDoctorName())
                .collectionStatus("REQUESTED")
                .createdAt(LocalDateTime.now())
                .build();

        return toResponse(repository.save(entity));
    }

    @Override
    public List<HomeCollectionResponse> getAll(UUID facilityId) {
        return repository.findByFacilityId(facilityId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public HomeCollectionResponse updateStatus(
            UUID id,
            UpdateHomeCollectionStatusRequest req,
            UUID facilityId
    ) {
        HomeCollectionRequest entity =
                repository.findByHomeCollectionIdAndFacilityId(id, facilityId)
                .orElseThrow(() -> new RuntimeException("Home collection request not found or access denied"));

        entity.setCollectionStatus(req.getCollectionStatus());
        entity.setPhlebotomistName(req.getPhlebotomistName());
        entity.setPhlebotomistPhone(req.getPhlebotomistPhone());

        return toResponse(repository.save(entity));
    }

    private HomeCollectionResponse toResponse(HomeCollectionRequest r) {
        return HomeCollectionResponse.builder()
                .collectionId(r.getHomeCollectionId())
                .patientName(r.getPatientName())
                .patientCode(r.getPatientCode())
                .testRequestId(r.getTestRequestId())
                .patientPhone(r.getPatientPhone())
                .patientAddress(r.getPatientAddress())
                .testNames(r.getTestNames())
                .preferredDate(r.getPreferredDate())
                .preferredTimeSlot(r.getPreferredTimeSlot())
                .doctorName(r.getDoctorName())
                .collectionStatus(r.getCollectionStatus())
                .phlebotomistName(r.getPhlebotomistName())
                .phlebotomistPhone(r.getPhlebotomistPhone())
                .createdAt(r.getCreatedAt())
                .build();
    }
}
