package com.medmeeasy.diagnostic.qualitycontrol.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "diagnostic_quality_control")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DiagnosticQualityControl {

    @Id
    @GeneratedValue
    @Column(name = "qc_id")
    private UUID qcId;

    @Column(name = "facility_id", nullable = false)
    private UUID facilityId;

    @Column(name = "qc_type", nullable = false)
    private String qcType;

    @Column(name = "parameter_name", nullable = false)
    private String parameterName;

    @Column(name = "equipment_name")
    private String equipmentName;

    private String expectedRange;
    private String observedValue;

    @Column(name = "qc_status", nullable = false)
    private String qcStatus;

    private String checkedBy;

    @Column(name = "checked_date", nullable = false)
    private LocalDate checkedDate;

    private String remarks;

    @PrePersist
    void onCreate() {
        if (checkedDate == null) {
            checkedDate = LocalDate.now();
        }
    }
}
