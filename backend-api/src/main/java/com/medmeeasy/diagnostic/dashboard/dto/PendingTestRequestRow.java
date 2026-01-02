package com.medmeeasy.diagnostic.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PendingTestRequestRow {

    private String patientName;
    private String testName;
    private String referringDoctor;
    private String priority;
}
