package com.medmeeasy.clinic.patient.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class ClinicPatientRequest {

    @JsonProperty("patient_number")
    private String patientNumber;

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
    private String lastVisitDate;

    @JsonProperty("contact_phone")
    private String contactPhone;

    @JsonProperty("abha_id")
    private String abhaId;

    @JsonProperty("medical_history")
    private String medicalHistory;

    private String allergies;
}
