package com.medmeeasy.patientportal.model.entity;

import com.medmeeasy.patientportal.model.enums.PaymentMethod;
import com.medmeeasy.patientportal.model.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * PaymentTransaction Entity - Maps to billing.payment_transactions table
 */
@Entity
@Table(name = "payment_transactions", schema = "billing")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentTransaction {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "transaction_id", updatable = false, nullable = false)
    private UUID transactionId;

    // Billing Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "billing_id", nullable = false)
    private BillingRecord billingRecord;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Transaction Details
    @Column(name = "transaction_reference", unique = true, length = 100)
    private String transactionReference;

    @Column(name = "transaction_date", nullable = false)
    private LocalDateTime transactionDate;

    @Column(name = "amount", precision = 10, scale = 2, nullable = false)
    private BigDecimal amount;

    // Payment Method
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", nullable = false, length = 50)
    private PaymentMethod paymentMethod;

    // Payment Status
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    @Builder.Default
    private PaymentStatus status = PaymentStatus.PENDING;

    // Gateway Information
    @Column(name = "payment_gateway", length = 100)
    private String paymentGateway; // e.g., "Razorpay", "Paytm", "PhonePe"

    @Column(name = "gateway_transaction_id", length = 200)
    private String gatewayTransactionId;

    @Column(name = "gateway_order_id", length = 200)
    private String gatewayOrderId;

    @Column(name = "gateway_payment_id", length = 200)
    private String gatewayPaymentId;

    @Column(name = "gateway_signature", length = 500)
    private String gatewaySignature;

    // Card/UPI Details (masked)
    @Column(name = "card_last_four", length = 4)
    private String cardLastFour;

    @Column(name = "card_type", length = 50)
    private String cardType; // e.g., "Visa", "Mastercard"

    @Column(name = "upi_id", length = 100)
    private String upiId;

    @Column(name = "bank_name", length = 200)
    private String bankName;

    // Transaction Result
    @Column(name = "success", nullable = false)
    @Builder.Default
    private Boolean success = false;

    @Column(name = "failure_reason", columnDefinition = "TEXT")
    private String failureReason;

    @Column(name = "gateway_response", columnDefinition = "TEXT")
    private String gatewayResponse; // Full response from payment gateway

    // Processing Details
    @Column(name = "processed_at")
    private LocalDateTime processedAt;

    @Column(name = "settlement_date")
    private LocalDateTime settlementDate;

    @Column(name = "settlement_amount", precision = 10, scale = 2)
    private BigDecimal settlementAmount;

    // Fee Information
    @Column(name = "gateway_fee", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal gatewayFee = BigDecimal.ZERO;

    @Column(name = "tax_on_fee", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal taxOnFee = BigDecimal.ZERO;

    @Column(name = "net_amount", precision = 10, scale = 2)
    private BigDecimal netAmount;

    // Refund Information
    @Column(name = "is_refunded", nullable = false)
    @Builder.Default
    private Boolean isRefunded = false;

    @Column(name = "refund_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal refundAmount = BigDecimal.ZERO;

    @Column(name = "refund_date")
    private LocalDateTime refundDate;

    @Column(name = "refund_reference", length = 100)
    private String refundReference;

    @Column(name = "refund_reason", columnDefinition = "TEXT")
    private String refundReason;

    // Security
    @Column(name = "ip_address", length = 50)
    private String ipAddress;

    @Column(name = "user_agent", length = 500)
    private String userAgent;

    // Receipt Information
    @Column(name = "receipt_number", length = 100)
    private String receiptNumber;

    @Column(name = "receipt_url", length = 500)
    private String receiptUrl;

    // Additional Information
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "metadata", columnDefinition = "TEXT")
    private String metadata; // JSON for additional data

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Version
    @Column(name = "version", nullable = false)
    @Builder.Default
    private Integer version = 1;

    // Business Methods
    public boolean isSuccessful() {
        return success && status == PaymentStatus.COMPLETED;
    }

    public boolean isPending() {
        return status == PaymentStatus.PENDING || status == PaymentStatus.PROCESSING;
    }

    public boolean isFailed() {
        return status == PaymentStatus.FAILED;
    }

    public boolean canBeRefunded() {
        return isSuccessful() && !isRefunded && 
               refundAmount.compareTo(amount) < 0;
    }

    public void calculateNetAmount() {
        BigDecimal fees = (gatewayFee != null ? gatewayFee : BigDecimal.ZERO)
            .add(taxOnFee != null ? taxOnFee : BigDecimal.ZERO);
        this.netAmount = amount.subtract(fees);
    }

    public void markAsSuccessful() {
        this.success = true;
        this.status = PaymentStatus.COMPLETED;
        this.processedAt = LocalDateTime.now();
        calculateNetAmount();
    }

    public void markAsFailed(String reason) {
        this.success = false;
        this.status = PaymentStatus.FAILED;
        this.failureReason = reason;
        this.processedAt = LocalDateTime.now();
    }

    public void processRefund(BigDecimal refundAmt, String reason) {
        this.isRefunded = true;
        this.refundAmount = (this.refundAmount != null ? this.refundAmount : BigDecimal.ZERO)
            .add(refundAmt);
        this.refundDate = LocalDateTime.now();
        this.refundReason = reason;
        
        if (this.refundAmount.compareTo(amount) >= 0) {
            this.status = PaymentStatus.REFUNDED;
        } else {
            this.status = PaymentStatus.PARTIALLY_REFUNDED;
        }
    }

    public boolean isOnlinePayment() {
        return paymentMethod != null && paymentMethod.isOnline();
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (transactionDate == null) {
            transactionDate = LocalDateTime.now();
        }
        if (status == null) {
            status = PaymentStatus.PENDING;
        }
        if (success == null) {
            success = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
