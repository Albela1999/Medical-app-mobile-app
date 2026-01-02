package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.dto.ApiResponse;
import com.medmeeasy.patientportal.model.entity.BillingRecord;
import com.medmeeasy.patientportal.model.enums.PaymentStatus;
import com.medmeeasy.patientportal.service.BillingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

/**
 * REST Controller for Billing management
 */
@RestController
@RequestMapping("/billing")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
@Tag(name = "Billing Management", description = "APIs for managing billing, invoices, and payments")
public class BillingController {

    private final BillingService billingService;

    /**
     * Create a new billing record
     */
    @PostMapping
    @Operation(summary = "Create billing record", description = "Generate a new billing record/invoice")
    public ResponseEntity<ApiResponse<BillingRecord>> createBillingRecord(
            @RequestBody BillingRecord billingRecord) {
        log.info("REST request to create billing record for patient: {}", billingRecord.getPatient().getPatientId());
        BillingRecord createdRecord = billingService.createBillingRecord(billingRecord);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Billing record created successfully", createdRecord));
    }

    /**
     * Get billing record by ID
     */
    @GetMapping("/{billingId}")
    @Operation(summary = "Get billing record by ID", description = "Retrieve billing record details by ID")
    public ResponseEntity<ApiResponse<BillingRecord>> getBillingRecordById(
            @Parameter(description = "Billing ID") @PathVariable UUID billingId) {
        log.info("REST request to get billing record by ID: {}", billingId);
        BillingRecord billingRecord = billingService.getBillingRecordById(billingId);
        return ResponseEntity.ok(ApiResponse.success(billingRecord));
    }

    /**
     * Get billing record by invoice number
     */
    @GetMapping("/invoice/{invoiceNumber}")
    @Operation(summary = "Get by invoice number", description = "Retrieve billing record by invoice number")
    public ResponseEntity<ApiResponse<BillingRecord>> getBillingRecordByInvoiceNumber(
            @Parameter(description = "Invoice number") @PathVariable String invoiceNumber) {
        log.info("REST request to get billing record by invoice number: {}", invoiceNumber);
        BillingRecord billingRecord = billingService.getBillingRecordByInvoiceNumber(invoiceNumber);
        return ResponseEntity.ok(ApiResponse.success(billingRecord));
    }

    /**
     * Get billing records for a patient
     */
    @GetMapping("/patient/{patientId}")
    @Operation(summary = "Get patient billing records", description = "Retrieve all billing records for a patient")
    public ResponseEntity<ApiResponse<Page<BillingRecord>>> getPatientBillingRecords(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId,
            @Parameter(description = "Page number") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "20") int size) {
        log.info("REST request to get billing records for patient: {}", patientId);
        Pageable pageable = PageRequest.of(page, size);
        Page<BillingRecord> billingRecords = billingService.getPatientBillingRecords(patientId, pageable);
        return ResponseEntity.ok(ApiResponse.success(billingRecords));
    }

    /**
     * Get billing records for an appointment
     */
    @GetMapping("/appointment/{appointmentId}")
    @Operation(summary = "Get appointment billing", description = "Retrieve billing records for an appointment")
    public ResponseEntity<ApiResponse<List<BillingRecord>>> getAppointmentBillingRecords(
            @Parameter(description = "Appointment ID") @PathVariable UUID appointmentId) {
        log.info("REST request to get billing records for appointment: {}", appointmentId);
        List<BillingRecord> billingRecords = billingService.getAppointmentBillingRecords(appointmentId);
        return ResponseEntity.ok(ApiResponse.success(billingRecords));
    }

    /**
     * Get unpaid bills for a patient
     */
    @GetMapping("/patient/{patientId}/unpaid")
    @Operation(summary = "Get unpaid bills", description = "Retrieve all unpaid bills for a patient")
    public ResponseEntity<ApiResponse<List<BillingRecord>>> getUnpaidBills(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to get unpaid bills for patient: {}", patientId);
        List<BillingRecord> unpaidBills = billingService.getUnpaidBills(patientId);
        return ResponseEntity.ok(ApiResponse.success(unpaidBills));
    }

    /**
     * Get overdue bills
     */
    @GetMapping("/overdue")
    @Operation(summary = "Get overdue bills", description = "Retrieve all overdue bills across all patients")
    public ResponseEntity<ApiResponse<List<BillingRecord>>> getOverdueBills() {
        log.info("REST request to get overdue bills");
        List<BillingRecord> overdueBills = billingService.getOverdueBills();
        return ResponseEntity.ok(ApiResponse.success(overdueBills));
    }

    /**
     * Record payment for billing record
     */
    @PutMapping("/{billingId}/payment")
    @Operation(summary = "Record payment", description = "Record a payment against a billing record")
    public ResponseEntity<ApiResponse<BillingRecord>> recordPayment(
            @Parameter(description = "Billing ID") @PathVariable UUID billingId,
            @Parameter(description = "Payment amount") @RequestParam BigDecimal paymentAmount,
            @Parameter(description = "Payment method") @RequestParam String paymentMethod) {
        log.info("REST request to record payment for billing: {}", billingId);
        BillingRecord updatedRecord = billingService.recordPayment(billingId, paymentAmount, paymentMethod);
        return ResponseEntity.ok(ApiResponse.success("Payment recorded successfully", updatedRecord));
    }

    /**
     * Apply late fee to overdue bill
     */
    @PutMapping("/{billingId}/late-fee")
    @Operation(summary = "Apply late fee", description = "Apply late fee to an overdue billing record")
    public ResponseEntity<ApiResponse<Void>> applyLateFee(
            @Parameter(description = "Billing ID") @PathVariable UUID billingId) {
        log.info("REST request to apply late fee for billing: {}", billingId);
        billingService.applyLateFee(billingId);
        return ResponseEntity.ok(ApiResponse.success("Late fee applied successfully", null));
    }

    /**
     * Process insurance claim
     */
    @PutMapping("/{billingId}/insurance-claim")
    @Operation(summary = "Process insurance claim", description = "Process insurance claim for a billing record")
    public ResponseEntity<ApiResponse<BillingRecord>> processInsuranceClaim(
            @Parameter(description = "Billing ID") @PathVariable UUID billingId,
            @Parameter(description = "Claim amount") @RequestParam BigDecimal claimAmount,
            @Parameter(description = "Claim status") @RequestParam String claimStatus) {
        log.info("REST request to process insurance claim for billing: {}", billingId);
        BillingRecord updatedRecord = billingService.processInsuranceClaim(billingId, claimAmount, claimStatus);
        return ResponseEntity.ok(ApiResponse.success("Insurance claim processed successfully", updatedRecord));
    }

    /**
     * Get total outstanding amount for a patient
     */
    @GetMapping("/patient/{patientId}/outstanding")
    @Operation(summary = "Get outstanding amount", description = "Get total outstanding amount for a patient")
    public ResponseEntity<ApiResponse<BigDecimal>> getTotalOutstanding(
            @Parameter(description = "Patient ID") @PathVariable UUID patientId) {
        log.info("REST request to get total outstanding for patient: {}", patientId);
        BigDecimal totalOutstanding = billingService.getTotalOutstanding(patientId);
        return ResponseEntity.ok(ApiResponse.success(totalOutstanding));
    }

    /**
     * Get billing records by date range
     */
    @GetMapping("/date-range")
    @Operation(summary = "Get billing by date range", description = "Retrieve billing records within a date range")
    public ResponseEntity<ApiResponse<List<BillingRecord>>> getBillingRecordsByDateRange(
            @Parameter(description = "Start date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @Parameter(description = "End date") @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        log.info("REST request to get billing records between {} and {}", startDate, endDate);
        List<BillingRecord> billingRecords = billingService.getBillingRecordsByDateRange(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.success(billingRecords));
    }

    /**
     * Get billing records by payment status
     */
    @GetMapping("/status/{status}")
    @Operation(summary = "Get billing by status", description = "Retrieve billing records with specific payment status")
    public ResponseEntity<ApiResponse<List<BillingRecord>>> getBillingRecordsByPaymentStatus(
            @Parameter(description = "Payment status") @PathVariable PaymentStatus status) {
        log.info("REST request to get billing records by payment status: {}", status);
        List<BillingRecord> billingRecords = billingService.getBillingRecordsByPaymentStatus(status);
        return ResponseEntity.ok(ApiResponse.success(billingRecords));
    }

    /**
     * Cancel billing record
     */
    @DeleteMapping("/{billingId}")
    @Operation(summary = "Cancel billing record", description = "Cancel an unpaid billing record")
    public ResponseEntity<ApiResponse<Void>> cancelBillingRecord(
            @Parameter(description = "Billing ID") @PathVariable UUID billingId,
            @Parameter(description = "Cancellation reason") @RequestParam String reason) {
        log.info("REST request to cancel billing record: {}", billingId);
        billingService.cancelBillingRecord(billingId, reason);
        return ResponseEntity.ok(ApiResponse.success("Billing record cancelled successfully", null));
    }
}
