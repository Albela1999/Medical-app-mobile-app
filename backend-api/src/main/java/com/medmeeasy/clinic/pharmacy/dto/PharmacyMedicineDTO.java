package com.medmeeasy.clinic.pharmacy.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class PharmacyMedicineDTO {
    private Long id;
    private String medicineName;
    private String manufacturer;
    private String strength;
    private Integer stock;
    private Integer minStock;
    private Double unitPrice;
    private LocalDate expiryDate;
    private String status;
}
