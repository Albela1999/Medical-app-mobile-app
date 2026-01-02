package com.medmeeasy.diagnostic.equipment.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class CreateEquipmentRequest {
    private String equipmentCode;
    private String equipmentName;
    private String model;
    private LocalDate lastCalibrationDate;
    private LocalDate nextServiceDate;
    private String remarks;
}
