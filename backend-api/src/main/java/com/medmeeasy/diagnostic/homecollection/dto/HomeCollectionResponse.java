package com.medmeeasy.diagnostic.homecollection.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class HomeCollectionResponse {
    private UUID collectionId;
    private String patientName;
    private String patientCode;
    private String testRequestId;
    private String patientPhone;
    private String patientAddress;
    private String testNames;
    private LocalDate preferredDate;
    private String preferredTimeSlot;
    private String doctorName;
    private String collectionStatus;
    private String phlebotomistName;
    private String phlebotomistPhone;
    private LocalDateTime createdAt;
}
