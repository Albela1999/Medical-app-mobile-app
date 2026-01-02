package com.medmeeasy.clinic.teleconsultation.dto;

import lombok.Data;

@Data
public class TeleconsultationDTO {
    private Long sessionId;
    private Integer patientId;
    private Integer doctorId;
    private String sessionType;
    private String status;
    private Double sessionFee;
    private String sessionStartTime;
    private String sessionEndTime;
    private String viewLink;
}
