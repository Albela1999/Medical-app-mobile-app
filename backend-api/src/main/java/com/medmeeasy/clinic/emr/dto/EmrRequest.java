package com.medmeeasy.clinic.emr.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class EmrRequest {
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
}
