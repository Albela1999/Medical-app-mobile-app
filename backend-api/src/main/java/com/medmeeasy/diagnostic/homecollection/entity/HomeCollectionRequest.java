package com.medmeeasy.diagnostic.homecollection.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "diagnostic_home_collection_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HomeCollectionRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "home_collection_id", updatable = false, nullable = false)
    private UUID homeCollectionId;

    @Column(name = "facility_id", nullable = false)
    private UUID facilityId;

    // ---------------- Patient Info ----------------
    @Column(name = "patient_name", nullable = false)
    private String patientName;

    @Column(name = "patient_code")
    private String patientCode;

    @Column(name = "test_request_id")
    private String testRequestId;

    @Column(name = "patient_phone", nullable = false)
    private String patientPhone;

    @Column(name = "patient_address", columnDefinition = "TEXT", nullable = false)
    private String patientAddress;

    // ---------------- Test Info ----------------
    @Column(name = "test_names", columnDefinition = "TEXT", nullable = false)
    private String testNames;

    @Column(name = "doctor_name")
    private String doctorName;

    @Column(name = "preferred_date", nullable = false)
    private LocalDate preferredDate;

    @Column(name = "preferred_time_slot")
    private String preferredTimeSlot;

    // ---------------- Assignment ----------------
    @Column(name = "phlebotomist_name")
    private String phlebotomistName;

    @Column(name = "phlebotomist_phone")
    private String phlebotomistPhone;

    // ---------------- Status ----------------
    @Column(name = "collection_status", nullable = false)
    private String collectionStatus;

    @Column(name = "payment_status")
    private String paymentStatus;

    // ---------------- Audit ----------------
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // ---------------- Lifecycle Hooks ----------------
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();

        if (this.collectionStatus == null) {
            this.collectionStatus = "REQUESTED";
        }

        if (this.paymentStatus == null) {
            this.paymentStatus = "PENDING";
        }
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
