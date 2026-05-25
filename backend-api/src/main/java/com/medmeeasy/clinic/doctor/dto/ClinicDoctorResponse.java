package com.medmeeasy.clinic.doctor.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Data
@Builder
public class ClinicDoctorResponse {

    @JsonProperty("doctor_uuid")
    private UUID doctorUuid;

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

    // ✅ AVAILABLE SLOTS
    @JsonProperty("available_slots")
    private Integer availableSlots;

    // ✅ FACILITY INFO
    @JsonProperty("facility_id")
    private String facilityId;

    @JsonProperty("facility_name")
    private String facilityName;

    private String city;

    private Double latitude;

    private Double longitude;

    // ✅ WEEKLY SCHEDULE
    @JsonProperty("weekly_schedule")
    private Map<String, List<String>>
            weeklySchedule;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}