package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.PaymentTransaction;
import com.medmeeasy.patientportal.model.enums.PaymentMethod;
import com.medmeeasy.patientportal.model.enums.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * PaymentTransaction Repository - Data Access Layer for PaymentTransaction entity
 */
@Repository
public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, UUID> {

    // Find by billing record
    List<PaymentTransaction> findByBillingRecord_BillingIdOrderByTransactionDateDesc(UUID billingId);

    // Find by patient
    List<PaymentTransaction> findByPatient_PatientIdOrderByTransactionDateDesc(UUID patientId);

    // Find by transaction reference
    Optional<PaymentTransaction> findByTransactionReference(String transactionReference);

    // Find by gateway transaction ID
    Optional<PaymentTransaction> findByGatewayTransactionId(String gatewayTransactionId);

    // Find by gateway order ID
    Optional<PaymentTransaction> findByGatewayOrderId(String gatewayOrderId);

    // Find successful transactions
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.success = true " +
           "AND pt.status = 'COMPLETED' " +
           "ORDER BY pt.transactionDate DESC")
    List<PaymentTransaction> findSuccessfulTransactions();

    // Find failed transactions
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.success = false " +
           "OR pt.status = 'FAILED' " +
           "ORDER BY pt.transactionDate DESC")
    List<PaymentTransaction> findFailedTransactions();

    // Find pending transactions
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.status IN ('PENDING', 'PROCESSING') " +
           "ORDER BY pt.transactionDate DESC")
    List<PaymentTransaction> findPendingTransactions();

    // Find transactions by payment method
    List<PaymentTransaction> findByPaymentMethodAndSuccessTrueOrderByTransactionDateDesc(PaymentMethod paymentMethod);

    // Find transactions by date range
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.patient.patientId = :patientId " +
           "AND pt.transactionDate BETWEEN :startDate AND :endDate " +
           "ORDER BY pt.transactionDate DESC")
    List<PaymentTransaction> findByPatientAndDateRange(@Param("patientId") UUID patientId,
                                                       @Param("startDate") LocalDateTime startDate,
                                                       @Param("endDate") LocalDateTime endDate);

    // Calculate total payments for patient
    @Query("SELECT SUM(pt.amount) FROM PaymentTransaction pt " +
           "WHERE pt.patient.patientId = :patientId " +
           "AND pt.success = true " +
           "AND pt.status = 'COMPLETED'")
    BigDecimal calculateTotalPaymentsByPatient(@Param("patientId") UUID patientId);

    // Find refunded transactions
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.isRefunded = true " +
           "ORDER BY pt.refundDate DESC")
    List<PaymentTransaction> findRefundedTransactions();

    // Find transactions requiring settlement
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.success = true " +
           "AND pt.status = 'COMPLETED' " +
           "AND pt.settlementDate IS NULL " +
           "ORDER BY pt.transactionDate ASC")
    List<PaymentTransaction> findTransactionsAwaitingSettlement();

    // Get payment statistics by method
    @Query("SELECT pt.paymentMethod, COUNT(pt), SUM(pt.amount) FROM PaymentTransaction pt " +
           "WHERE pt.success = true " +
           "AND pt.status = 'COMPLETED' " +
           "AND pt.transactionDate BETWEEN :startDate AND :endDate " +
           "GROUP BY pt.paymentMethod")
    List<Object[]> getPaymentStatisticsByMethod(@Param("startDate") LocalDateTime startDate,
                                               @Param("endDate") LocalDateTime endDate);

    // Find transactions by gateway
    List<PaymentTransaction> findByPaymentGatewayAndSuccessTrueOrderByTransactionDateDesc(String gateway);

    // Count successful transactions
    long countBySuccessTrueAndStatusEquals(PaymentStatus status);

    // Find recent transactions for patient
    @Query("SELECT pt FROM PaymentTransaction pt WHERE pt.patient.patientId = :patientId " +
           "ORDER BY pt.transactionDate DESC")
    List<PaymentTransaction> findRecentTransactionsByPatient(@Param("patientId") UUID patientId,
                                                             org.springframework.data.domain.Pageable pageable);

    // Search transactions
    @Query("SELECT pt FROM PaymentTransaction pt WHERE " +
           "(:patientId IS NULL OR pt.patient.patientId = :patientId) " +
           "AND (:paymentMethod IS NULL OR pt.paymentMethod = :paymentMethod) " +
           "AND (:paymentStatus IS NULL OR pt.status = :paymentStatus) " +
           "AND (:startDate IS NULL OR pt.transactionDate >= :startDate) " +
           "AND (:endDate IS NULL OR pt.transactionDate <= :endDate) " +
           "ORDER BY pt.transactionDate DESC")
    List<PaymentTransaction> searchTransactions(@Param("patientId") UUID patientId,
                                               @Param("paymentMethod") PaymentMethod paymentMethod,
                                               @Param("paymentStatus") PaymentStatus paymentStatus,
                                               @Param("startDate") LocalDateTime startDate,
                                               @Param("endDate") LocalDateTime endDate);
}
