package com.medmeeasy.diagnostic.patient.dto;

import lombok.Data;

@Data
public class CreatePatientRequest {
    private String patientCode;
    private String firstName;
    private String lastName;
    private String gender;
    private Integer age;
    private String phone;
}
