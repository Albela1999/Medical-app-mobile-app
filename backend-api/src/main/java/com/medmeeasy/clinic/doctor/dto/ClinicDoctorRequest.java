package com.medmeeasy.clinic.doctor.dto;

import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
public class ClinicDoctorRequest {

    private String firstName;

    private String lastName;

    private String department;

    private String title;

    private String specialty;

    private String qualification;

    private Integer experienceYears;

    private Double consultationFee;

    private String contactNumber;

    private String email;

    private Double rating;

    private String experience;

    // ✅ FACILITY INFO
    private String facilityId;

    private String facilityName;

    private String city;

    private Double latitude;

    private Double longitude;

    // ✅ WEEKLY SCHEDULE
    private Map<String, List<String>>
            weeklySchedule;
}