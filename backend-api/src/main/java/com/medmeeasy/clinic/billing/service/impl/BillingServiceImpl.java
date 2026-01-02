package com.medmeeasy.clinic.billing.service.impl;

import com.medmeeasy.clinic.billing.dto.BillingRequest;
import com.medmeeasy.clinic.billing.dto.BillingResponse;
import com.medmeeasy.clinic.billing.entity.ClinicBilling;
import com.medmeeasy.clinic.billing.repository.ClinicBillingRepository;
import com.medmeeasy.clinic.billing.service.BillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.UUID;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BillingServiceImpl implements BillingService {

    private final ClinicBillingRepository billingRepository;

    @Override
    public BillingResponse createInvoice(BillingRequest req) {

        ClinicBilling b = new ClinicBilling();

        // auto-generate invoice #
        b.setInvoiceNumber(generateInvoiceNumber());

        // FIXED: use UUID
        b.setPatientUuid(UUID.fromString(req.getPatientUuid()));
        b.setPatientName(req.getPatientName());
        b.setService(req.getService());

        b.setTotalAmount(req.getTotalAmount());
        b.setAmountPaid(req.getAmountPaid());
        b.setPaymentStatus(req.getPaymentStatus());

        // date fix
        if (req.getDueDate() != null) {
            b.setDueDate(LocalDate.parse(req.getDueDate()));
        }

        b.setInvoiceDate(LocalDate.now());

        ClinicBilling saved = billingRepository.save(b);
        return map(saved);
    }

    @Override
    public List<BillingResponse> getAllInvoices() {
        return billingRepository.findAll()
                .stream()
                .map(this::map)
                .collect(Collectors.toList());
    }

    @Override
    public BillingResponse getInvoiceById(Integer id) {
        return billingRepository.findById(id)
                .map(this::map)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
    }

    @Override
    public BillingResponse updatePaymentStatus(Integer id, String status) {
        ClinicBilling b = billingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
        b.setPaymentStatus(status);
        return map(billingRepository.save(b));
    }

    @Override
    public void deleteInvoice(Integer id) {
        billingRepository.deleteById(id);
    }

    private BillingResponse map(ClinicBilling b) {
        BillingResponse res = new BillingResponse();

        res.setInvoiceId(b.getInvoiceId());
        res.setInvoiceNumber(b.getInvoiceNumber());

        // FIXED: UUID → String
        res.setPatientUuid(b.getPatientUuid().toString());
        res.setPatientName(b.getPatientName());
        res.setService(b.getService());

        res.setTotalAmount(b.getTotalAmount());
        res.setAmountPaid(b.getAmountPaid());
        res.setPaymentStatus(b.getPaymentStatus());

        res.setInvoiceDate(b.getInvoiceDate().toString());
        res.setDueDate(b.getDueDate() != null ? b.getDueDate().toString() : null);

        res.setCreatedAt(b.getCreatedAt().toString());

        return res;
    }

    private String generateInvoiceNumber() {
        long count = billingRepository.count() + 1;
        return "INV-" + String.format("%05d", count);
    }
}
