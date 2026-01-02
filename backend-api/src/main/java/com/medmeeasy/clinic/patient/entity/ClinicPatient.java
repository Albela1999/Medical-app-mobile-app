package com.medmeeasy.clinic.patient.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "clinic_patients")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClinicPatient {

    @Id
    @Column(name = "patient_uuid")
    private UUID patientUuid;

    @PrePersist
    public void prePersist() {
        if (this.patientUuid == null) this.patientUuid = UUID.randomUUID();
        if (this.createdAt == null) this.createdAt = Instant.now();
        this.updatedAt = this.createdAt;
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = Instant.now();
    }

    @Column(name = "patient_number", unique = true)
    private String patientNumber;

    @Column(name = "abha_id", unique = true)
    private String abhaId;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    @Column(name = "last_name", nullable = false)
    private String lastName;

    private Integer age;
    private String gender;
    private String bloodGroup;
    private Boolean insuranceStatus;
    private Boolean criticalCaseStatus;
    private LocalDate lastVisitDate;
    private String contactPhone;

    @Column(columnDefinition = "text")
    private String medicalHistory;

    @Column(columnDefinition = "text")
    private String allergies;

    private Instant createdAt;
    private Instant updatedAt;
}
