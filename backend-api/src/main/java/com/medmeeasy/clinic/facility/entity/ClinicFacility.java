package com.medmeeasy.clinic.facility.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "facilities")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClinicFacility {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "facility_name", nullable = false)
    private String facilityName;

    @Column(name = "facility_type", nullable = false)
    private String facilityType;

    @Column(name = "email", nullable = false)
    private String email;

    @Column(name = "phone", nullable = false)
    private String phone;

    @Column(name = "city")
    private String city;

    @Column(name = "state")
    private String state; // 🔥 ADD THIS IF NOT PRESENT

    @Column(name = "registration_number")
    private String registrationNumber;

    @Builder.Default
    @Column(name = "is_active", nullable = false)
    private Boolean active = false;

    @Builder.Default
    @Column(name = "is_verified", nullable = false)
    private Boolean verified = false;

    @Column(name = "facility_id", nullable = false)
    private UUID facilityUuid;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "rejection_reason")
    private String rejectionReason;

    // 🔥 ADD THESE FOR MAP
    @Column(name = "latitude")
    private Double latitude;

    @Column(name = "longitude")
    private Double longitude;
}