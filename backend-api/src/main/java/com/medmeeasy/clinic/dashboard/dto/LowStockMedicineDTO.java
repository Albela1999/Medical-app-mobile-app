package com.medmeeasy.clinic.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LowStockMedicineDTO {
    private String medicineName;
    private Integer stock;
}
