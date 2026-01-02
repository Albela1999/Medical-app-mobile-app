package com.medmeeasy.clinic.teleconsultation.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.ZonedDateTime;

@Entity
@Table(name = "clinic_teleconsultation_sessions")
@Getter @Setter
@AllArgsConstructor @NoArgsConstructor @Builder
public class TeleconsultationSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sessionId;

    // MATCH DB: patient_uuid UUID
    @Column(name = "patient_uuid", nullable = false)
    private java.util.UUID patientUuid;

    // MATCH DB: doctor_uuid UUID
    @Column(name = "doctor_uuid", nullable = false)
    private java.util.UUID doctorUuid;

    @Column(nullable = false)
    private String sessionType;   // Video / Audio

    @Column(nullable = false)
    private String status;        // Scheduled, Completed, Cancelled

    private Double sessionFee;

    @Column(name = "session_start_time", nullable = false)
    private ZonedDateTime sessionStartTime;

    @Column(name = "session_end_time")
    private ZonedDateTime sessionEndTime;

    private String viewLink;

    private String notes;

    @Column(name = "created_at")
    private ZonedDateTime createdAt = ZonedDateTime.now();

    @Column(name = "updated_at")
    private ZonedDateTime updatedAt = ZonedDateTime.now();
}
