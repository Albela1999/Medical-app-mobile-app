package com.medmeeasy.clinic.doctor.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "clinic_doctor")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClinicDoctor {

    @Id
    @GeneratedValue
    @Column(name = "doctor_uuid")
    private UUID doctorUuid;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    private String department;
    private String title;
    private String specialty;
    private String qualification;

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(name = "consultation_fee")
    private Double consultationFee;

    @Column(name = "contact_number")
    private String contactNumber;

    private Double rating;

    private String email;

    @Column(columnDefinition = "text")
    private String experience;

    // 🔥 Weekly schedule (JSON)
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private Map<String, List<String>> weeklySchedule;

    // 🔥 SLOT COUNT (IMPORTANT FOR YOUR FEATURE)
    @Builder.Default
    @Column(name = "available_slots")
    private Integer availableSlots = 6;

    // 🔥 STATUS (optional but useful)
    @Builder.Default
    @Column(name = "is_active")
    private Boolean isActive = true;

    // 🔥 TIMESTAMPS
    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    // 🔥 AUTO UPDATE TIMESTAMP
    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}