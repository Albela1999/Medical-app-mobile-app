package com.medmeeasy.diagnostic.billing.repository;

import com.medmeeasy.diagnostic.billing.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, UUID> {

    // ===== COUNTS =====
    long countByFacilityIdAndPaymentStatus(UUID facilityId, String paymentStatus);

    List<Invoice> findByFacilityId(UUID facilityId);

    java.util.Optional<Invoice> findByInvoiceIdAndFacilityId(UUID invoiceId, UUID facilityId);

    // ===== REVENUE =====

    @Query("SELECT COALESCE(SUM(i.totalAmount), 0) FROM Invoice i WHERE i.facilityId = :facilityId")
    BigDecimal sumTotalRevenue(UUID facilityId);

    @Query("""
        SELECT COALESCE(SUM(i.totalAmount), 0)
        FROM Invoice i
        WHERE i.facilityId = :facilityId AND i.invoiceDate = CURRENT_DATE
    """)
    BigDecimal sumTodayRevenue(UUID facilityId);

    @Query("""
        SELECT COALESCE(SUM(i.totalAmount), 0)
        FROM Invoice i
        WHERE i.facilityId = :facilityId AND i.invoiceDate BETWEEN :start AND :end
    """)
    BigDecimal sumRevenueBetween(UUID facilityId, LocalDate start, LocalDate end);

    // ===== REPORT =====
    @Query("""
        SELECT i
        FROM Invoice i
        WHERE i.facilityId = :facilityId
          AND i.invoiceDate BETWEEN :from AND :to
          AND (:status IS NULL OR :status = '' OR i.paymentStatus = :status)
        ORDER BY i.invoiceDate DESC
    """)
    List<Invoice> fetchInvoiceReport(
            UUID facilityId,
            LocalDate from,
            LocalDate to,
            String status
    );
}
