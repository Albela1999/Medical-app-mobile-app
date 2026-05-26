package com.medmeeasy.diagnostic.homecollection.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class CreateHomeCollectionRequest {
    private String patientName;
    private String patientCode;
    private String testRequestId;
    private String patientPhone;
    private String patientAddress;
    private String testNames;
    private LocalDate preferredDate;
    private String preferredTimeSlot;
    private String doctorName;
}
