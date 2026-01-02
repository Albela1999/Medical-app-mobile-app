package com.medmeeasy.diagnostic.dashboard.repository;

import com.medmeeasy.diagnostic.testrequest.entity.DiagnosticReportRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface DiagnosticDashboardRepository
        extends JpaRepository<DiagnosticReportRequest, UUID> {

    // 🔹 Tests created today
    @Query("""
        SELECT COUNT(r)
        FROM DiagnosticReportRequest r
        WHERE r.createdAt >= :start
          AND r.createdAt < :end
    """)
    long countTodayTests(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );

    // 🔹 Pending reports
    @Query("""
        SELECT COUNT(r)
        FROM DiagnosticReportRequest r
        WHERE r.reportStatus = 'PENDING'
    """)
    long countPendingReports();

    // 🔹 Total lab tests
    @Query("""
        SELECT COUNT(r)
        FROM DiagnosticReportRequest r
    """)
    long countTotalTests();

    // 🔹 Pending test list (testName, count)
    @Query("""
        SELECT r.testName, COUNT(r)
        FROM DiagnosticReportRequest r
        WHERE r.reportStatus = 'PENDING'
        GROUP BY r.testName
    """)
    List<Object[]> pendingTests();

    // 🔹 Recent reports (TOP N via Pageable)
    @Query("""
        SELECT r.patientName, r.testName
        FROM DiagnosticReportRequest r
        ORDER BY r.createdAt DESC
    """)
    List<Object[]> recentReports(Pageable pageable);

    // 🔹 Most performed tests
    @Query("""
        SELECT r.testName, COUNT(r)
        FROM DiagnosticReportRequest r
        GROUP BY r.testName
        ORDER BY COUNT(r) DESC
    """)
    List<Object[]> topTests();
}
