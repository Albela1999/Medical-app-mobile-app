package com.medmeeasy.diagnostic.testrequest.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "diagnostic_report_request")
@Getter
@Setter
public class DiagnosticReportRequest {

    @Id
    @GeneratedValue
    @Column(name = "report_id", nullable = false, updatable = false)
    private UUID reportId;

    @Column(name = "facility_id")
    private UUID facilityId;

    /**
     * Business ID
     * Must be set ONLY during creation
     * NEVER updated afterwards
     */
    @Column(name = "test_request_id", nullable = false, updatable = false)
    private String testRequestId;

    @Column(name = "patient_code")
    private String patientCode;

    @Column(name = "patient_name", nullable = false)
    private String patientName;

    @Column(name = "test_name", nullable = false)
    private String testName;

    @Column(name = "generated_by")
    private String generatedBy;

    @Column(name = "report_status", nullable = false)
    private String reportStatus = "GENERATED";

    @Column(name = "doctor_name")
    private String doctorName;

    @Column(name = "report_file_url")
    private String reportFileUrl;

    @Column(name = "remarks")
    private String remarks;

    // =========================
    // 🔗 REFERRAL LINKING (NEW)
    // =========================
    @Column(name = "referral_id")
    private UUID referralId;

    @Column(name = "referred_by_id")
    private UUID referredById;

    @Column(name = "referred_by_type")
    private String referredByType;

    // =========================
    // AUDIT
    // =========================
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
