package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.exception.BusinessException;
import com.medmeeasy.patientportal.exception.ResourceNotFoundException;
import com.medmeeasy.patientportal.model.entity.BillingRecord;
import com.medmeeasy.patientportal.model.enums.PaymentStatus;
import com.medmeeasy.patientportal.repository.BillingRecordRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Service class for managing Billing Records
 * Provides business logic for billing, invoicing, and payment tracking
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class BillingService {

    private final BillingRecordRepository billingRecordRepository;
    private static final BigDecimal LATE_FEE_PERCENTAGE = new BigDecimal("0.05"); // 5% late fee

    /**
     * Create a new billing record
     */
    public BillingRecord createBillingRecord(BillingRecord billingRecord) {
        log.info("Creating billing record for patient: {}", billingRecord.getPatient().getPatientId());
        
        // Generate invoice number if not provided
        if (billingRecord.getInvoiceNumber() == null || billingRecord.getInvoiceNumber().isEmpty()) {
            billingRecord.setInvoiceNumber(generateInvoiceNumber());
        }
        
        // Calculate total amount from subtotal, discount, and tax
        BigDecimal subtotal = billingRecord.getSubtotal();
        BigDecimal discount = billingRecord.getDiscountAmount() != null ? billingRecord.getDiscountAmount() : BigDecimal.ZERO;
        BigDecimal tax = billingRecord.getTaxAmount() != null ? billingRecord.getTaxAmount() : BigDecimal.ZERO;
        
        BigDecimal totalAmount = subtotal.subtract(discount).add(tax);
        
        billingRecord.setTotalAmount(totalAmount);
        billingRecord.setOutstandingAmount(totalAmount);
        billingRecord.setPaymentStatus(PaymentStatus.PENDING);
        
        // Set dates
        if (billingRecord.getInvoiceDate() == null) {
            billingRecord.setInvoiceDate(LocalDate.now());
        }
        
        // Set due date if not provided (default 30 days)
        if (billingRecord.getDueDate() == null) {
            billingRecord.setDueDate(LocalDate.now().plusDays(30));
        }
        
        BillingRecord savedRecord = billingRecordRepository.save(billingRecord);
        log.info("Successfully created billing record with ID: {}", savedRecord.getBillingId());
        
        return savedRecord;
    }

    /**
     * Get billing record by ID
     */
    @Transactional(readOnly = true)
    public BillingRecord getBillingRecordById(UUID billingId) {
        return billingRecordRepository.findById(billingId)
                .orElseThrow(() -> new ResourceNotFoundException("BillingRecord", "billingId", billingId));
    }

    /**
     * Get billing record by invoice number
     */
    @Transactional(readOnly = true)
    public BillingRecord getBillingRecordByInvoiceNumber(String invoiceNumber) {
        return billingRecordRepository.findByInvoiceNumber(invoiceNumber)
                .orElseThrow(() -> new ResourceNotFoundException("BillingRecord", "invoiceNumber", invoiceNumber));
    }

    /**
     * Get billing records for a patient
     */
    @Transactional(readOnly = true)
    public Page<BillingRecord> getPatientBillingRecords(UUID patientId, Pageable pageable) {
        return billingRecordRepository.findByPatientPatientId(patientId, pageable);
    }

    /**
     * Get billing records for an appointment
     */
    @Transactional(readOnly = true)
    public List<BillingRecord> getAppointmentBillingRecords(UUID appointmentId) {
        return billingRecordRepository.findByAppointmentAppointmentId(appointmentId);
    }

    /**
     * Get unpaid bills for a patient
     */
    @Transactional(readOnly = true)
    public List<BillingRecord> getUnpaidBills(UUID patientId) {
        return billingRecordRepository.findByPatientPatientIdAndPaymentStatusNot(patientId, PaymentStatus.COMPLETED);
    }

    /**
     * Get overdue bills
     */
    @Transactional(readOnly = true)
    public List<BillingRecord> getOverdueBills() {
        LocalDate today = LocalDate.now();
        return billingRecordRepository.findOverdueBills();
    }

    /**
     * Record payment for billing record
     */
    public BillingRecord recordPayment(UUID billingId, BigDecimal paymentAmount, String paymentMethod) {
        log.info("Recording payment of {} for billing ID: {}", paymentAmount, billingId);
        
        BillingRecord billingRecord = getBillingRecordById(billingId);
        
        if (billingRecord.getPaymentStatus() == PaymentStatus.COMPLETED) {
            throw new BusinessException("Bill is already paid", "ALREADY_PAID");
        }
        
        if (paymentAmount.compareTo(billingRecord.getOutstandingAmount()) > 0) {
            throw new BusinessException("Payment amount exceeds outstanding amount", "PAYMENT_EXCEEDS_OUTSTANDING");
        }
        
        // Update paid amount and outstanding amount
        BigDecimal newPaidAmount = billingRecord.getPaidAmount().add(paymentAmount);
        BigDecimal newOutstanding = billingRecord.getOutstandingAmount().subtract(paymentAmount);
        
        billingRecord.setPaidAmount(newPaidAmount);
        billingRecord.setOutstandingAmount(newOutstanding);
        
        // Update payment status
        if (newOutstanding.compareTo(BigDecimal.ZERO) == 0) {
            billingRecord.setPaymentStatus(PaymentStatus.COMPLETED);
        } else {
            billingRecord.setPaymentStatus(PaymentStatus.PROCESSING);
        }
        
        BillingRecord updatedRecord = billingRecordRepository.save(billingRecord);
        log.info("Successfully recorded payment for billing ID: {}", billingId);
        
        return updatedRecord;
    }

    /**
     * Apply late fee to overdue bills
     */
    public void applyLateFee(UUID billingId) {
        log.info("Applying late fee to billing ID: {}", billingId);
        
        BillingRecord billingRecord = getBillingRecordById(billingId);
        
        if (billingRecord.getPaymentStatus() == PaymentStatus.COMPLETED) {
            throw new BusinessException("Cannot apply late fee to paid bill", "ALREADY_PAID");
        }
        
        if (!billingRecord.getDueDate().isBefore(LocalDate.now())) {
            throw new BusinessException("Bill is not overdue", "NOT_OVERDUE");
        }
        
        if (billingRecord.getLateFee() != null && billingRecord.getLateFee().compareTo(BigDecimal.ZERO) > 0) {
            throw new BusinessException("Late fee already applied", "LATE_FEE_EXISTS");
        }
        
        // Calculate late fee (5% of outstanding amount)
        BigDecimal lateFee = billingRecord.getOutstandingAmount().multiply(LATE_FEE_PERCENTAGE);
        billingRecord.setLateFee(lateFee);
        billingRecord.setOutstandingAmount(billingRecord.getOutstandingAmount().add(lateFee));
        billingRecord.setTotalAmount(billingRecord.getTotalAmount().add(lateFee));
        
        billingRecordRepository.save(billingRecord);
        log.info("Successfully applied late fee of {} to billing ID: {}", lateFee, billingId);
    }

    /**
     * Process insurance claim
     */
    public BillingRecord processInsuranceClaim(UUID billingId, BigDecimal claimAmount, String claimStatus) {
        log.info("Processing insurance claim for billing ID: {}", billingId);
        
        BillingRecord billingRecord = getBillingRecordById(billingId);
        
        if (billingRecord.getInsuranceClaimNumber() == null) {
            throw new BusinessException("No insurance claim associated with this bill", "NO_CLAIM");
        }
        
        // Store claim info in notes or separate table
        billingRecord.setNotes("Insurance Claim: " + claimAmount + " - Status: " + claimStatus);
        
        // If claim is approved, reduce outstanding amount
        if ("APPROVED".equalsIgnoreCase(claimStatus)) {
            BigDecimal newPaidAmount = billingRecord.getPaidAmount().add(claimAmount);
            BigDecimal newOutstanding = billingRecord.getOutstandingAmount().subtract(claimAmount);
            
            billingRecord.setPaidAmount(newPaidAmount);
            billingRecord.setOutstandingAmount(newOutstanding.max(BigDecimal.ZERO));
            
            if (newOutstanding.compareTo(BigDecimal.ZERO) <= 0) {
                billingRecord.setPaymentStatus(PaymentStatus.COMPLETED);
            }
        }
        
        BillingRecord updatedRecord = billingRecordRepository.save(billingRecord);
        log.info("Successfully processed insurance claim for billing ID: {}", billingId);
        
        return updatedRecord;
    }

    /**
     * Get total outstanding amount for a patient
     */
    @Transactional(readOnly = true)
    public BigDecimal getTotalOutstanding(UUID patientId) {
        List<BillingRecord> records = billingRecordRepository.findByPatientPatientId(patientId, null).getContent();
        return records.stream()
                .map(BillingRecord::getOutstandingAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    /**
     * Get billing records by date range
     */
    @Transactional(readOnly = true)
    public List<BillingRecord> getBillingRecordsByDateRange(LocalDate startDate, LocalDate endDate) {
        return billingRecordRepository.findByInvoiceDateBetween(startDate, endDate);
    }

    /**
     * Get billing records by payment status
     */
    @Transactional(readOnly = true)
    public List<BillingRecord> getBillingRecordsByPaymentStatus(PaymentStatus status) {
        return billingRecordRepository.findByPaymentStatus(status);
    }

    /**
     * Generate unique invoice number
     */
    private String generateInvoiceNumber() {
        LocalDateTime now = LocalDateTime.now();
        String prefix = "INV";
        String datePart = "%04d%02d%02d".formatted(now.getYear(), now.getMonthValue(), now.getDayOfMonth());
        String randomPart = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        return prefix + "-" + datePart + "-" + randomPart;
    }

    /**
     * Cancel billing record
     */
    public void cancelBillingRecord(UUID billingId, String reason) {
        log.info("Cancelling billing record ID: {}", billingId);
        
        BillingRecord billingRecord = getBillingRecordById(billingId);
        
        if (billingRecord.getPaymentStatus() == PaymentStatus.COMPLETED || 
            billingRecord.getPaymentStatus() == PaymentStatus.PROCESSING) {
            throw new BusinessException("Cannot cancel paid or partially paid bills", "PAYMENT_RECEIVED");
        }
        
        billingRecord.setPaymentStatus(PaymentStatus.REFUNDED);
        billingRecord.setNotes(reason);
        
        billingRecordRepository.save(billingRecord);
        log.info("Successfully cancelled billing record ID: {}", billingId);
    }
}
