package com.medmeeasy.diagnostic.reports.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.GenericGenerator;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "diagnostic_reports")
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "report_id")
    private UUID reportId;

    @Column(name = "report_code", nullable = false, unique = true)
    private String reportCode;

    @Column(name = "patient_name", nullable = false)
    private String patientName;

    @Column(name = "test_name", nullable = false)
    private String testName;

    @Column(name = "status", nullable = false)
    private String status;

    @Column(name = "generated_at")
    private LocalDateTime generatedAt;

    @Column(name = "verified_by")
    private String verifiedBy;

    @Column(name = "doctor_notes")
    private String doctorNotes;

    @Column(name = "file_path")
    private String filePath;
}
