package com.medmeeasy.clinic.patient.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.Instant;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonProperty;

@Data
@Builder
public class ClinicPatientResponse {

    @JsonProperty("patient_uuid")
    private UUID patientUuid;

    @JsonProperty("patient_number")
    private String patientNumber;

    @JsonProperty("abha_id")
    private String abhaId;

    @JsonProperty("first_name")
    private String firstName;

    @JsonProperty("last_name")
    private String lastName;

    private Integer age;
    private String gender;

    @JsonProperty("blood_group")
    private String bloodGroup;

    @JsonProperty("insurance_status")
    private Boolean insuranceStatus;

    @JsonProperty("critical_case_status")
    private Boolean criticalCaseStatus;

    @JsonProperty("last_visit_date")
    private LocalDate lastVisitDate;

    @JsonProperty("contact_phone")
    private String contactPhone;

    @JsonProperty("medical_history")
    private String medicalHistory;

    private String allergies;

    @JsonProperty("created_at")
    private Instant createdAt;

    @JsonProperty("updated_at")
    private Instant updatedAt;
}
