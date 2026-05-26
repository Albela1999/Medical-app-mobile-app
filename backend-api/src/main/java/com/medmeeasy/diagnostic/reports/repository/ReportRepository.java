package com.medmeeasy.diagnostic.reports.repository;

import com.medmeeasy.diagnostic.reports.entity.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ReportRepository extends JpaRepository<Report, UUID> {
    List<Report> findByFacilityId(UUID facilityId);

    // ✅ Use ACTUAL entity field name (reportId)
    List<Report> findTop5ByFacilityIdOrderByReportIdDesc(UUID facilityId);

    // ✅ Status-based count (already fixed earlier)
    long countByFacilityIdAndStatus(UUID facilityId, String status);

    java.util.Optional<Report> findByReportIdAndFacilityId(UUID reportId, UUID facilityId);
}
