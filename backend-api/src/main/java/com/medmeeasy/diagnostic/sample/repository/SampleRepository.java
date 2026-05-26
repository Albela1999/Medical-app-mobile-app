// package com.medmeeasy.diagnostic.sample.repository;

// import com.medmeeasy.diagnostic.sample.entity.Sample;
// import org.springframework.data.jpa.repository.JpaRepository;
// import java.util.UUID;

// public interface SampleRepository extends JpaRepository<Sample, UUID> {
// }


package com.medmeeasy.diagnostic.sample.repository;

import com.medmeeasy.diagnostic.sample.entity.Sample;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface SampleRepository extends JpaRepository<Sample, UUID> {
    List<Sample> findByFacilityId(UUID facilityId);

    java.util.Optional<Sample> findBySampleIdAndFacilityId(UUID sampleId, UUID facilityId);

    @Query("""
        SELECT s.testName, COUNT(s)
        FROM Sample s
        WHERE s.facilityId = :facilityId
        GROUP BY s.testName
        ORDER BY COUNT(s) DESC
    """)
    List<Object[]> findMostPerformedTests(UUID facilityId);
}
