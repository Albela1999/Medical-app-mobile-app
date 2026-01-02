// package com.medmeeasy.diagnostic.billing.entity;

// import jakarta.persistence.*;
// import lombok.Data;

// import java.math.BigDecimal;
// import java.util.UUID;

// @Entity
// @Table(name = "invoice_items")
// @Data
// public class InvoiceItem {

//     @Id
//     @GeneratedValue(strategy = GenerationType.UUID)
//     @Column(name = "item_id", nullable = false)
//     private UUID itemId;

//     @Column(name = "invoice_id", nullable = false)
//     private UUID invoiceId;

//     @Column(name = "service_name", nullable = false, length = 150)
//     private String serviceName;

//     @Column(name = "service_type", length = 50)
//     private String serviceType;

//     @Column(name = "quantity")
//     private Integer quantity;

//     @Column(name = "unit_price", precision = 10, scale = 2)
//     private BigDecimal unitPrice;

//     @Column(name = "total_price", precision = 10, scale = 2)
//     private BigDecimal totalPrice;
// }

package com.medmeeasy.diagnostic.billing.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "invoice_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvoiceItem {

    @Id
    @GeneratedValue
    private UUID invoiceItemId;

    @Column(name = "invoice_id", nullable = false)
    private UUID invoiceId;

    @Column(name = "service_name")
    private String serviceName;

    @Column(name = "service_type")
    private String serviceType;

    @Column(name = "quantity")
    private Integer quantity;

    @Column(name = "unit_price")
    private BigDecimal unitPrice;

    @Column(name = "total_price")
    private BigDecimal totalPrice;
}
