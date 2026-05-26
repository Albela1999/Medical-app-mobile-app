package com.medmeeasy.diagnostic.homecollection.repository;

import com.medmeeasy.diagnostic.homecollection.entity.HomeCollectionRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface HomeCollectionRepository
        extends JpaRepository<HomeCollectionRequest, UUID> {
    List<HomeCollectionRequest> findByFacilityId(UUID facilityId);
    java.util.Optional<HomeCollectionRequest> findByHomeCollectionIdAndFacilityId(UUID id, UUID facilityId);
}
