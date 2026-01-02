package com.medmeeasy.patientportal.model.entity;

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
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * BillingRecord Entity - Maps to billing.billing_records table
 */
@Entity
@Table(name = "billing_records", schema = "billing")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BillingRecord {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "billing_id", updatable = false, nullable = false)
    private UUID billingId;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Appointment Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appointment_id")
    private Appointment appointment;

    // Invoice Information
    @Column(name = "invoice_number", unique = true, length = 50)
    private String invoiceNumber;

    @Column(name = "invoice_date", nullable = false)
    private LocalDate invoiceDate;

    @Column(name = "due_date")
    private LocalDate dueDate;

    // Amount Details
    @Column(name = "subtotal", precision = 10, scale = 2, nullable = false)
    private BigDecimal subtotal;

    @Column(name = "tax_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal taxAmount = BigDecimal.ZERO;

    @Column(name = "discount_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal discountAmount = BigDecimal.ZERO;

    @Column(name = "total_amount", precision = 10, scale = 2, nullable = false)
    private BigDecimal totalAmount;

    @Column(name = "paid_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal paidAmount = BigDecimal.ZERO;

    @Column(name = "outstanding_amount", precision = 10, scale = 2)
    private BigDecimal outstandingAmount;

    // Payment Status
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false, length = 50)
    @Builder.Default
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;

    // Service Details
    @Column(name = "service_type", length = 100)
    private String serviceType; // e.g., "Consultation", "Lab Test", "Procedure"

    @Column(name = "service_description", columnDefinition = "TEXT")
    private String serviceDescription;

    @Column(name = "service_provider", length = 200)
    private String serviceProvider; // Doctor/Facility name

    // Breakdown (JSON or separate table in production)
    @Column(name = "itemized_charges", columnDefinition = "TEXT")
    private String itemizedCharges; // JSON string of line items

    // Insurance Information
    @Column(name = "insurance_claim_number", length = 100)
    private String insuranceClaimNumber;

    @Column(name = "insurance_company", length = 200)
    private String insuranceCompany;

    @Column(name = "insurance_coverage_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal insuranceCoverageAmount = BigDecimal.ZERO;

    @Column(name = "insurance_claim_status", length = 50)
    private String insuranceClaimStatus;

    // Payment Timeline
    @Column(name = "first_payment_date")
    private LocalDateTime firstPaymentDate;

    @Column(name = "last_payment_date")
    private LocalDateTime lastPaymentDate;

    @Column(name = "fully_paid_date")
    private LocalDateTime fullyPaidDate;

    // Additional Information
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "payment_terms", columnDefinition = "TEXT")
    private String paymentTerms;

    // Late Payment
    @Column(name = "is_overdue", nullable = false)
    @Builder.Default
    private Boolean isOverdue = false;

    @Column(name = "late_fee", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal lateFee = BigDecimal.ZERO;

    // Status
    @Column(name = "is_cancelled", nullable = false)
    @Builder.Default
    private Boolean isCancelled = false;

    @Column(name = "cancelled_at")
    private LocalDateTime cancelledAt;

    @Column(name = "cancellation_reason", columnDefinition = "TEXT")
    private String cancellationReason;

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Column(name = "created_by")
    private UUID createdBy;

    @Version
    @Column(name = "version", nullable = false)
    @Builder.Default
    private Integer version = 1;

    // Business Methods
    public void calculateTotalAmount() {
        this.totalAmount = subtotal
            .add(taxAmount != null ? taxAmount : BigDecimal.ZERO)
            .subtract(discountAmount != null ? discountAmount : BigDecimal.ZERO)
            .add(lateFee != null ? lateFee : BigDecimal.ZERO);
    }

    public void calculateOutstandingAmount() {
        this.outstandingAmount = totalAmount
            .subtract(paidAmount != null ? paidAmount : BigDecimal.ZERO)
            .subtract(insuranceCoverageAmount != null ? insuranceCoverageAmount : BigDecimal.ZERO);
    }

    public boolean isFullyPaid() {
        return paymentStatus == PaymentStatus.COMPLETED && 
               outstandingAmount.compareTo(BigDecimal.ZERO) <= 0;
    }

    public boolean isPartiallyPaid() {
        return paidAmount != null && 
               paidAmount.compareTo(BigDecimal.ZERO) > 0 && 
               paidAmount.compareTo(totalAmount) < 0;
    }

    public boolean isPastDue() {
        return !isFullyPaid() && 
               dueDate != null && 
               dueDate.isBefore(LocalDate.now());
    }

    public void markAsPaid() {
        this.paymentStatus = PaymentStatus.COMPLETED;
        this.fullyPaidDate = LocalDateTime.now();
        this.outstandingAmount = BigDecimal.ZERO;
    }

    public void recordPayment(BigDecimal amount) {
        this.paidAmount = (paidAmount != null ? paidAmount : BigDecimal.ZERO).add(amount);
        if (firstPaymentDate == null) {
            firstPaymentDate = LocalDateTime.now();
        }
        lastPaymentDate = LocalDateTime.now();
        calculateOutstandingAmount();
        
        if (outstandingAmount.compareTo(BigDecimal.ZERO) <= 0) {
            markAsPaid();
        } else if (paidAmount.compareTo(BigDecimal.ZERO) > 0) {
            paymentStatus = PaymentStatus.PROCESSING;
        }
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (invoiceDate == null) {
            invoiceDate = LocalDate.now();
        }
        if (paymentStatus == null) {
            paymentStatus = PaymentStatus.PENDING;
        }
        calculateTotalAmount();
        calculateOutstandingAmount();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        calculateOutstandingAmount();
        
        // Check if overdue
        if (isPastDue()) {
            isOverdue = true;
        }
    }
}
