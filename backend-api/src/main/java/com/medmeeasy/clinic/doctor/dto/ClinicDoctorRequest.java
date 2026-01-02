// ClinicDoctorRequest.java
package com.medmeeasy.clinic.doctor.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.util.Map;
import java.util.List;

@Data
public class ClinicDoctorRequest {

    @JsonProperty("first_name")
    private String firstName;

    @JsonProperty("last_name")
    private String lastName;

    private String department;
    private String title;
    private String specialty;
    private String qualification;

    @JsonProperty("experience_years")
    private Integer experienceYears;

    @JsonProperty("consultation_fee")
    private Double consultationFee;

    @JsonProperty("contact_number")
    private String contactNumber;

    private String email;
    private Double rating;
    private String experience;

    @JsonProperty("weekly_schedule")
    private Map<String, List<String>> weeklySchedule;
}
