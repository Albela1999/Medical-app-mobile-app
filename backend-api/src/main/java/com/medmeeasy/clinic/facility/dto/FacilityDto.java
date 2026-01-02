package com.medmeeasy.clinic.facility.dto;

import lombok.Data;
import java.util.UUID;
import java.time.LocalDateTime;

@Data
public class FacilityDto {
    private Integer id;
    private UUID facilityId;
    private String facilityName;
    private String facilityType;
    private String email;
    private String phone;
    private String city;
    private boolean isVerified;
    private boolean isActive;
    private String rejectionReason;
    private LocalDateTime createdAt;
}
