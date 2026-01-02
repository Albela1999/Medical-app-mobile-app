package com.medmeeasy.diagnostic.homecollection.controller;

import com.medmeeasy.diagnostic.homecollection.dto.CreateHomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.dto.UpdateHomeCollectionStatusRequest;
import com.medmeeasy.diagnostic.homecollection.entity.HomeCollectionRequest;
import com.medmeeasy.diagnostic.homecollection.service.HomeCollectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/diagnostic/home-collection")
@RequiredArgsConstructor
public class HomeCollectionController {

    private final HomeCollectionService service;

    @PostMapping
    public HomeCollectionRequest create(
            @RequestBody CreateHomeCollectionRequest req
    ) {
        return service.create(req);
    }

    @GetMapping
    public List<HomeCollectionRequest> getAll() {
        return service.getAll();
    }

    @PutMapping("/{id}/status")
    public HomeCollectionRequest updateStatus(
            @PathVariable UUID id,
            @RequestBody UpdateHomeCollectionStatusRequest req
    ) {
        return service.updateStatus(id, req);
    }
}
