package com.medmeeasy.diagnostic.billing.service;

import com.medmeeasy.diagnostic.billing.dto.CreateInvoiceRequest;
import com.medmeeasy.diagnostic.billing.dto.InvoiceResponse;

import java.util.List;
import java.util.UUID;

public interface BillingInvoiceService {

    InvoiceResponse createInvoice(CreateInvoiceRequest request, UUID facilityId);

    List<InvoiceResponse> getAllInvoices(UUID facilityId);

    InvoiceResponse getInvoice(UUID invoiceId, UUID facilityId);

    void deleteInvoice(UUID invoiceId, UUID facilityId);

    byte[] generateInvoicePdf(UUID invoiceId, UUID facilityId);
    // byte[] generateInvoiceExcel(UUID invoiceId, UUID facilityId);
}
