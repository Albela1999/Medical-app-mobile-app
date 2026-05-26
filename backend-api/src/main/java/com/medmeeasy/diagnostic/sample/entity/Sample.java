package com.medmeeasy.diagnostic.sample.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "diagnostic_samples")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Sample {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "sample_id", updatable = false, nullable = false)
    private UUID sampleId;

    @Column(name = "facility_id")
    private UUID facilityId;

    @Column(name = "patient_name", nullable = false)
    private String patientName;

    @Column(name = "patient_code")
    private String patientCode;

    @Column(name = "test_request_id")
    private String testRequestId;

    @Column(name = "test_name", nullable = false)
    private String testName;

    @Column(name = "doctor_name")
    private String doctorName;

    @Column(nullable = false)
    private String sampleType;

    @Builder.Default
    @Column(name = "collection_time" ,nullable = false)
    private LocalDateTime collectionTime = LocalDateTime.now();

    @Builder.Default
    @Column(nullable = false)
    private String status = "PENDING";
}
