package com.medmeeasy.diagnostic.billing.service;

import com.medmeeasy.diagnostic.billing.dto.CreateInvoiceRequest;
import com.medmeeasy.diagnostic.billing.dto.InvoiceResponse;

import java.util.List;
import java.util.UUID;

public interface BillingInvoiceService {

    InvoiceResponse createInvoice(CreateInvoiceRequest request);

    List<InvoiceResponse> getAllInvoices();

    InvoiceResponse getInvoice(UUID invoiceId);

    void deleteInvoice(UUID invoiceId);

    byte[] generateInvoicePdf(UUID invoiceId);
}
