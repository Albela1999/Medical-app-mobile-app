package com.medmeeasy.diagnostic.homecollection.repository;

import com.medmeeasy.diagnostic.homecollection.entity.HomeCollectionRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface HomeCollectionRepository
        extends JpaRepository<HomeCollectionRequest, UUID> {
}
