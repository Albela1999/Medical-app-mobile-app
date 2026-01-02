package com.medmeeasy.clinic.emr.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class EmrResponse {
    private UUID id;
    private String patientName;
    private String doctorName;
    private LocalDate visitDate;
    private String chiefComplaint;
    private String diagnosis;
    private String treatment;
    private String followUp;

    // vitals
    private Integer pulse;
    private Integer bpSystolic;
    private Integer bpDiastolic;
    private Double temperature;
    private Integer oxygenSaturation;

    private LocalDateTime treatedAt;
    private LocalDateTime updatedAt;
}
