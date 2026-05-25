package com.medmeeasy.clinic.lab.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;
import java.util.UUID;

@Data
@Entity
@Table(name = "clinic_lab_tests")
public class LabTest {

    @Id
    @Column(name = "test_id")
    private String testId;

    // ✅ FIXED UUID TYPE
    @Column(
        name = "facility_id",
        nullable = false
    )
    private UUID facilityId;

    // ✅ PATIENT UUID
    @Column(
        name = "patient_uuid",
        nullable = false
    )
    private UUID patientUuid;

    // ✅ TEST TYPE
    @Column(
        name = "test_type_id",
        nullable = false
    )
    private Long testTypeId;

    // ✅ COST
    @Column(
        name = "charged_cost",
        nullable = false
    )
    private Double chargedCost;

    // ✅ STATUS
    @Column(
        name = "status",
        nullable = false
    )
    private String status;

    // ✅ REPORT URL
    @Column(name = "report_url")
    private String reportUrl;

    // ✅ CREATED DATE
    @Column(name = "created_at")
    private Instant createdAt =
            Instant.now();
}