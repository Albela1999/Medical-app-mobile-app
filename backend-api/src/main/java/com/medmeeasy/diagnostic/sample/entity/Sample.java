package com.medmeeasy.diagnostic.sample.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.GenericGenerator;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "diagnostic_samples")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Sample {

    @Id
    @GeneratedValue(generator = "uuid2")
    @GenericGenerator(name = "uuid2", strategy = "org.hibernate.id.UUIDGenerator")
    @Column(columnDefinition = "UUID")
    private UUID sampleId;

    @Column(nullable = false)
    private String patientName;

    @Column(nullable = false)
    private String testName;

    @Column(nullable = false)
    private String sampleType;

    @Builder.Default
    @Column(nullable = false)
    private LocalDateTime collectionTime = LocalDateTime.now();

    @Builder.Default
    @Column(nullable = false)
    private String status = "PENDING";  // Or "COLLECTED" / "RECEIVED"
}
