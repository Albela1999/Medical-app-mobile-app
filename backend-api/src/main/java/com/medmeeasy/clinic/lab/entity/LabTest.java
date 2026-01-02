package com.medmeeasy.clinic.lab.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.Instant;
import java.util.UUID;   // <-- REQUIRED IMPORT

@Data
@Entity
@Table(name = "clinic_lab_tests")
public class LabTest {

    @Id
    @Column(name = "test_id")
    private String testId;

    @Column(name = "patient_uuid", nullable = false)
    private UUID patientUuid;        // <-- UUID field works now

    @Column(name = "test_type_id", nullable = false)
    private Long testTypeId;

    @Column(name = "charged_cost", nullable = false)
    private Double chargedCost;

    @Column(name = "status", nullable = false)
    private String status;

    @Column(name = "report_url")
    private String reportUrl;

    @Column(name = "created_at")
    private Instant createdAt = Instant.now();
}
