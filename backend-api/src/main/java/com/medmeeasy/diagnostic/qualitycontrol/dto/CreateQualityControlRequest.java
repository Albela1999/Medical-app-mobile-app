package com.medmeeasy.diagnostic.qualitycontrol.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateQualityControlRequest {

    private String qcType;
    private String parameterName;
    private String equipmentName;

    private String expectedRange;
    private String observedValue;

    private String qcStatus;     // PASSED, FAILED, PENDING
    private String checkedBy;
    private LocalDate checkedDate;

    private String remarks;
}
