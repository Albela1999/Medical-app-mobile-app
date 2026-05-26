package com.medmeeasy.diagnostic.billing.controller;

import com.medmeeasy.diagnostic.billing.dto.*;
import com.medmeeasy.diagnostic.billing.service.BillingInvoiceService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/diagnostic/billing/invoices")
@RequiredArgsConstructor
public class BillingInvoiceController {

    private final BillingInvoiceService billingInvoiceService;

    // ➕ Create invoice
    @PostMapping
    public InvoiceResponse createInvoice(
            @RequestBody CreateInvoiceRequest request,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return billingInvoiceService.createInvoice(request, facilityId);
    }

    // 📄 Get all invoices (no pagination – current UI compatible)
    @GetMapping
    public List<InvoiceResponse> getInvoices(
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return billingInvoiceService.getAllInvoices(facilityId);
    }

    // 📄 Get single invoice
    @GetMapping("/{invoiceId}")
    public InvoiceResponse getInvoice(
            @PathVariable UUID invoiceId,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        return billingInvoiceService.getInvoice(invoiceId, facilityId);
    }

    // 🗑 DELETE invoice
    @DeleteMapping("/{invoiceId}")
    public ResponseEntity<Void> deleteInvoice(
            @PathVariable UUID invoiceId,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        billingInvoiceService.deleteInvoice(invoiceId, facilityId);
        return ResponseEntity.noContent().build();
    }

    // ⬇ DOWNLOAD invoice PDF
    @GetMapping("/{invoiceId}/download")
    public ResponseEntity<byte[]> downloadInvoice(
            @PathVariable UUID invoiceId,
            @RequestHeader("X-Facility-Id") UUID facilityId
    ) {
        byte[] pdf = billingInvoiceService.generateInvoicePdf(invoiceId, facilityId);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=invoice-" + invoiceId + ".pdf"
                )
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    /*
     🔍 OPTIONAL (Future-ready)
     Pagination + search endpoint
     Uncomment when frontend is ready
    */

    /*
    @GetMapping("/paged")
    public Page<InvoiceResponse> getInvoicesPaged(
            @RequestParam(defaultValue = "") String search,
            Pageable pageable) {

        return billingInvoiceService.getInvoices(search, pageable);
    }
    */
}
