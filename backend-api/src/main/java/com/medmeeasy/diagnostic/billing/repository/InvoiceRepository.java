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
    long countByPaymentStatus(String paymentStatus);

    // ===== REVENUE =====

    @Query("SELECT COALESCE(SUM(i.totalAmount), 0) FROM Invoice i")
    BigDecimal sumTotalRevenue();

    @Query("""
        SELECT COALESCE(SUM(i.totalAmount), 0)
        FROM Invoice i
        WHERE i.invoiceDate = CURRENT_DATE
    """)
    BigDecimal sumTodayRevenue();

    @Query("""
        SELECT COALESCE(SUM(i.totalAmount), 0)
        FROM Invoice i
        WHERE i.invoiceDate BETWEEN :start AND :end
    """)
    BigDecimal sumRevenueBetween(LocalDate start, LocalDate end);

    // ===== REPORT =====
    @Query("""
        SELECT i
        FROM Invoice i
        WHERE i.invoiceDate BETWEEN :from AND :to
          AND (:status IS NULL OR :status = '' OR i.paymentStatus = :status)
        ORDER BY i.invoiceDate DESC
    """)
    List<Invoice> fetchInvoiceReport(
            LocalDate from,
            LocalDate to,
            String status
    );
}
