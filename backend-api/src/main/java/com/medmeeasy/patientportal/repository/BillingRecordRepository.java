package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.BillingRecord;
import com.medmeeasy.patientportal.model.enums.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * BillingRecord Repository - Data Access Layer for BillingRecord entity
 */
@Repository
public interface BillingRecordRepository extends JpaRepository<BillingRecord, UUID> {

    // Find by patient
    List<BillingRecord> findByPatient_PatientIdOrderByInvoiceDateDesc(UUID patientId);

    // Find by appointment
    Optional<BillingRecord> findByAppointment_AppointmentId(UUID appointmentId);

    // Find by invoice number
    Optional<BillingRecord> findByInvoiceNumber(String invoiceNumber);

    // Find by payment status
    List<BillingRecord> findByPaymentStatusOrderByInvoiceDateDesc(PaymentStatus paymentStatus);

    // Find pending bills for patient
    @Query("SELECT b FROM BillingRecord b WHERE b.patient.patientId = :patientId " +
           "AND b.paymentStatus = 'PENDING' " +
           "AND b.isCancelled = false " +
           "ORDER BY b.dueDate ASC")
    List<BillingRecord> findPendingBillsByPatient(@Param("patientId") UUID patientId);

    // Find overdue bills
    @Query("SELECT b FROM BillingRecord b WHERE b.isOverdue = true " +
           "AND b.paymentStatus != 'COMPLETED' " +
           "AND b.isCancelled = false " +
           "ORDER BY b.dueDate ASC")
    List<BillingRecord> findOverdueBills();

    // Find overdue bills for patient
    @Query("SELECT b FROM BillingRecord b WHERE b.patient.patientId = :patientId " +
           "AND b.isOverdue = true " +
           "AND b.paymentStatus != 'COMPLETED' " +
           "AND b.isCancelled = false " +
           "ORDER BY b.dueDate ASC")
    List<BillingRecord> findOverdueBillsByPatient(@Param("patientId") UUID patientId);

    // Calculate total outstanding for patient
    @Query("SELECT SUM(b.outstandingAmount) FROM BillingRecord b " +
           "WHERE b.patient.patientId = :patientId " +
           "AND b.paymentStatus != 'COMPLETED' " +
           "AND b.isCancelled = false")
    BigDecimal calculateTotalOutstanding(@Param("patientId") UUID patientId);

    // Find bills by date range
    @Query("SELECT b FROM BillingRecord b WHERE b.patient.patientId = :patientId " +
           "AND b.invoiceDate BETWEEN :startDate AND :endDate " +
           "ORDER BY b.invoiceDate DESC")
    List<BillingRecord> findByPatientAndDateRange(@Param("patientId") UUID patientId,
                                                  @Param("startDate") LocalDate startDate,
                                                  @Param("endDate") LocalDate endDate);

    // Get billing statistics
    @Query("SELECT b.paymentStatus, COUNT(b), SUM(b.totalAmount) FROM BillingRecord b " +
           "WHERE b.patient.patientId = :patientId " +
           "AND b.isCancelled = false " +
           "GROUP BY b.paymentStatus")
    List<Object[]> getBillingStatisticsByPatient(@Param("patientId") UUID patientId);

    // Find bills with insurance claims
    @Query("SELECT b FROM BillingRecord b WHERE b.insuranceClaimNumber IS NOT NULL " +
           "AND b.patient.patientId = :patientId " +
           "ORDER BY b.invoiceDate DESC")
    List<BillingRecord> findBillsWithInsurance(@Param("patientId") UUID patientId);

    // Search billing records
    @Query("SELECT b FROM BillingRecord b WHERE " +
           "(:patientId IS NULL OR b.patient.patientId = :patientId) " +
           "AND (:paymentStatus IS NULL OR b.paymentStatus = :paymentStatus) " +
           "AND (:startDate IS NULL OR b.invoiceDate >= :startDate) " +
           "AND (:endDate IS NULL OR b.invoiceDate <= :endDate) " +
           "AND b.isCancelled = false " +
           "ORDER BY b.invoiceDate DESC")
    List<BillingRecord> searchBillingRecords(@Param("patientId") UUID patientId,
                                            @Param("paymentStatus") PaymentStatus paymentStatus,
                                            @Param("startDate") LocalDate startDate,
                                            @Param("endDate") LocalDate endDate);

    // Count pending bills
    long countByPaymentStatusAndIsCancelledFalse(PaymentStatus paymentStatus);

    // Find partially paid bills
    @Query("SELECT b FROM BillingRecord b WHERE b.paidAmount > 0 " +
           "AND b.paidAmount < b.totalAmount " +
           "AND b.paymentStatus != 'COMPLETED' " +
           "AND b.isCancelled = false")
    List<BillingRecord> findPartiallyPaidBills();
    
    // Additional methods for service layer
    org.springframework.data.domain.Page<BillingRecord> findByPatientPatientId(UUID patientId, org.springframework.data.domain.Pageable pageable);
    List<BillingRecord> findByAppointmentAppointmentId(UUID appointmentId);
    List<BillingRecord> findByPatientPatientIdAndPaymentStatusNot(UUID patientId, PaymentStatus status);
    List<BillingRecord> findByInvoiceDateBetween(LocalDate startDate, LocalDate endDate);
    List<BillingRecord> findByPaymentStatus(PaymentStatus status);
}
