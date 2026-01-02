package com.medmeeasy.clinic.billing.controller;

import com.medmeeasy.clinic.billing.dto.BillingRequest;
import com.medmeeasy.clinic.billing.dto.BillingResponse;
import com.medmeeasy.clinic.billing.service.BillingService;
import com.medmeeasy.clinic.billing.util.InvoicePdfGenerator;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clinic/billing")   // IMPORTANT: Added /api prefix
public class ClinicBillingController {

    private final BillingService billingService;

    public ClinicBillingController(BillingService billingService) {
        this.billingService = billingService;
    }

    // -------------------- CREATE INVOICE --------------------
    @PostMapping("/create")
    public BillingResponse create(@RequestBody BillingRequest request) {
        return billingService.createInvoice(request);
    }

    // -------------------- GET ALL INVOICES --------------------
    @GetMapping("/all")
    public List<BillingResponse> getAll() {
        return billingService.getAllInvoices();
    }

    // -------------------- GET SINGLE INVOICE --------------------
    @GetMapping("/{id}")
    public BillingResponse getById(@PathVariable Integer id) {
        return billingService.getInvoiceById(id);
    }

    // -------------------- UPDATE PAYMENT STATUS --------------------
    @PutMapping("/{id}/status")
    public BillingResponse updateStatus(@PathVariable Integer id, @RequestParam String status) {
        return billingService.updatePaymentStatus(id, status);
    }

    // -------------------- DELETE INVOICE --------------------
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        billingService.deleteInvoice(id);
    }

    // -------------------- DOWNLOAD PDF INVOICE --------------------
    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadInvoice(@PathVariable Integer id) {

        InvoicePdfGenerator generator = new InvoicePdfGenerator();
        byte[] pdf = generator.generate(billingService.getInvoiceById(id));

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=invoice.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
