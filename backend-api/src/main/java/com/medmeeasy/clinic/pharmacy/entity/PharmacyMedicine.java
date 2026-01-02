package com.medmeeasy.clinic.pharmacy.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "clinic_pharmacy")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PharmacyMedicine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String medicineName;
    private String manufacturer;
    private String strength;

    private Integer stock;
    private Integer minStock;
    private Double unitPrice;
    private LocalDate expiryDate;

    private String status;   // In Stock / Low Stock / Expired

    private LocalDate createdAt;

    private String clinicId;
}
