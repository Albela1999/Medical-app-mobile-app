package com.medmeeasy.diagnostic.billing.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class InvoiceItemRequest {
    private String serviceName;
    private String serviceType;
    private Integer quantity;
    private BigDecimal unitPrice;
}
