package com.medmeeasy.clinic.lab.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class UpdateLabTestRequest {

    private String status;
    private BigDecimal chargedCost;
}
