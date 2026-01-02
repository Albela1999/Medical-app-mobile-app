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
    @Column(name = "doctor_uuid")
    private UUID doctorUuid;

    private String firstName;
    private String lastName;
    private String department;
    private String title;
    private String specialty;
    private String qualification;

    private Integer experienceYears;
    private Double consultationFee;
    private String contactNumber;
    private Double rating;
    private String email;

    @Column(columnDefinition = "text")
    private String experience;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private Map<String, List<String>> weeklySchedule;

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}
