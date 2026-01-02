package com.medmeeasy.diagnostic.billing.service.impl;

import com.medmeeasy.diagnostic.billing.dto.CreateInvoiceRequest;
import com.medmeeasy.diagnostic.billing.dto.InvoiceResponse;
import com.medmeeasy.diagnostic.billing.entity.Invoice;
import com.medmeeasy.diagnostic.billing.repository.InvoiceRepository;
import com.medmeeasy.diagnostic.billing.service.BillingInvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BillingInvoiceServiceImpl implements BillingInvoiceService {

    private final InvoiceRepository invoiceRepository;

    @Override
    public InvoiceResponse createInvoice(CreateInvoiceRequest request) {

        Invoice invoice = Invoice.builder()
                .invoiceNumber(request.getInvoiceNumber())
                .patientId(request.getPatientId())
                .patientName(request.getPatientName())
                .facilityId(request.getFacilityId())
                .facilityName(request.getFacilityName())
                .totalAmount(request.getTotalAmount())
                .amountPaid(request.getAmountPaid())
                .paymentStatus(request.getPaymentStatus())
                .paymentMode(request.getPaymentMode())
                .build();

        Invoice saved = invoiceRepository.save(invoice);
        return toResponse(saved);
    }

    @Override
    public List<InvoiceResponse> getAllInvoices() {
        return invoiceRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public InvoiceResponse getInvoice(UUID invoiceId) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
        return toResponse(invoice);
    }

    @Override
    public void deleteInvoice(UUID invoiceId) {
        invoiceRepository.deleteById(invoiceId);
    }

    @Override
    public byte[] generateInvoicePdf(UUID invoiceId) {
        return new byte[0]; // stub
    }

    private InvoiceResponse toResponse(Invoice invoice) {
        return InvoiceResponse.builder()
                .invoiceId(invoice.getInvoiceId())
                .invoiceNumber(invoice.getInvoiceNumber())
                .patientId(invoice.getPatientId())
                .patientName(invoice.getPatientName())
                .facilityId(invoice.getFacilityId())
                .facilityName(invoice.getFacilityName())
                .totalAmount(invoice.getTotalAmount())
                .amountPaid(invoice.getAmountPaid())
                .paymentStatus(invoice.getPaymentStatus())
                .paymentMode(invoice.getPaymentMode())
                .invoiceDate(invoice.getInvoiceDate())
                .createdAt(invoice.getCreatedAt())
                .build();
    }
}
