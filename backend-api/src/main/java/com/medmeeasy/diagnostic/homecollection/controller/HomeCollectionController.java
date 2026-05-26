package com.medmeeasy.diagnostic.homecollection.controller;

import com.medmeeasy.diagnostic.homecollection.dto.CreateHomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.dto.HomeCollectionResponse;
import com.medmeeasy.diagnostic.homecollection.dto.UpdateHomeCollectionStatusRequest;
import com.medmeeasy.diagnostic.homecollection.service.HomeCollectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/home-collection")
@RequiredArgsConstructor
public class HomeCollectionController {

    private final HomeCollectionService service;

    @PostMapping
    public HomeCollectionResponse create(
            @RequestBody CreateHomeCollectionRequest req,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.create(req, facilityId);
    }

    @GetMapping
    public List<HomeCollectionResponse> getAll(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.getAll(facilityId);
    }

    @PutMapping("/{id}/status")
    public HomeCollectionResponse updateStatus(
            @PathVariable UUID id,
            @RequestBody UpdateHomeCollectionStatusRequest req,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return service.updateStatus(id, req, facilityId);
    }
}
