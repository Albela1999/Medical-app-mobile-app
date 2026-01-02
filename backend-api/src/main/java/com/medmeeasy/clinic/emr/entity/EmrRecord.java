package com.medmeeasy.clinic.emr.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Entity
@Table(name = "emr_records", schema = "clinic_emr")
public class EmrRecord {

    @Id
    @GeneratedValue
    @Column(columnDefinition = "uuid")
    private UUID id;

    @Column(nullable = false)
    private String patientName;

    @Column(nullable = false)
    private String doctorName;

    @Column(nullable = false)
    private LocalDate visitDate;

    private String chiefComplaint;
    private String diagnosis;
    private String treatment;
    private String followUp;

    // Vitals
    private Integer pulse;                 // heart rate
    private Integer bpSystolic;
    private Integer bpDiastolic;
    private Double temperature;
    private Integer oxygenSaturation;

    // Auto timestamps
    private LocalDateTime treatedAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();

}
