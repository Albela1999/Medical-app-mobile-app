package com.medmeeasy.diagnostic.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MostPerformedTestRow {

    private String testName;
    private Long count;
}
