package com.medmeeasy.diagnostic.billing.repository;

import com.medmeeasy.diagnostic.billing.entity.InvoiceItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface InvoiceItemRepository extends JpaRepository<InvoiceItem, UUID> {

    // 🔍 Fetch items for invoice
    List<InvoiceItem> findByInvoiceId(UUID invoiceId);

    // 🗑 Delete items for invoice
    void deleteByInvoiceId(UUID invoiceId);
}
