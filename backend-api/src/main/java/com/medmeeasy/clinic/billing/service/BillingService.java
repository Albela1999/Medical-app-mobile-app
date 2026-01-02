package com.medmeeasy.clinic.billing.service;

import com.medmeeasy.clinic.billing.dto.BillingRequest;
import com.medmeeasy.clinic.billing.dto.BillingResponse;

import java.util.List;

public interface BillingService {

    BillingResponse createInvoice(BillingRequest request);

    List<BillingResponse> getAllInvoices();

    BillingResponse getInvoiceById(Integer id);

    BillingResponse updatePaymentStatus(Integer id, String status);

    void deleteInvoice(Integer id);
}
