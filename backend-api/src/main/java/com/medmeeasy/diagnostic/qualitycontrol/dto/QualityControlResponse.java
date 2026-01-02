package com.medmeeasy.diagnostic.qualitycontrol.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class QualityControlResponse {

    private UUID qcId;
    private String qcType;
    private String parameterName;
    private String equipmentName;
    private String expectedRange;
    private String observedValue;
    private String qcStatus;
    private String checkedBy;
    private LocalDate checkedDate;
    private String remarks;
}
