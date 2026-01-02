package com.medmeeasy.diagnostic.patient.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class UpdatePatientRequest {

    private String firstName;
    private String lastName;
    private String gender;
    private Integer age;
    private String phone;
    private Integer testsDone;
    private LocalDate lastVisitDate;
}
