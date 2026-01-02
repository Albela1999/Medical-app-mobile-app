package com.medmeeasy.diagnostic.reports.repository;

import com.medmeeasy.diagnostic.reports.entity.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ReportRepository extends JpaRepository<Report, UUID> {

    // ✅ Use ACTUAL entity field name (reportId)
    List<Report> findTop5ByOrderByReportIdDesc();

    // ✅ Status-based count (already fixed earlier)
    long countByStatus(String status);
}
