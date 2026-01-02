package com.medmeeasy.clinic.dashboard.repository;

import com.medmeeasy.clinic.billing.entity.ClinicBilling;
import com.medmeeasy.clinic.pharmacy.entity.PharmacyMedicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface DashboardRepository extends JpaRepository<ClinicBilling, Integer> {

    // 🔹 Total billing revenue
    @Query("""
        SELECT COALESCE(SUM(b.totalAmount), 0)
        FROM ClinicBilling b
    """)
    Double totalRevenue();

    // 🔹 Total lab tests (DiagnosticReportRequest table)
    @Query("""
        SELECT COUNT(r)
        FROM DiagnosticReportRequest r
    """)
    Long totalLabTests();

   // 🔹 LOW STOCK COUNT (NUMBER)
    @Query("""
        SELECT COUNT(m)
        FROM PharmacyMedicine m
        WHERE m.stock <= m.minStock
    """)
    Long lowStockMedicinesCount();
}
