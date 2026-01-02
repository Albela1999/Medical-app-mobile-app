package com.medmeeasy.patientportal.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Doctor Entity - Maps to healthcare_providers.doctors table
 */
@Entity
@Table(name = "doctors", schema = "healthcare_providers")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Doctor {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "doctor_id", updatable = false, nullable = false)
    private UUID doctorId;

    // Facility Reference (Optional - not all doctors are facility-based)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "facility_id", nullable = true)
    private Facility facility;

    // Personal Information
    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "specialization", nullable = false, length = 100)
    private String specialization;

    @Column(name = "qualification", length = 200)
    private String qualification;

    @Column(name = "experience_years")
    private Integer experienceYears;

    // License Information
    @Column(name = "license_number", unique = true, length = 100)
    private String licenseNumber;

    @Column(name = "license_valid_until")
    private LocalDateTime licenseValidUntil;

    // Contact Information
    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "email", length = 100)
    private String email;

    // Consultation Fees
    @Column(name = "consultation_fee", precision = 10, scale = 2)
    private BigDecimal consultationFee;

    @Column(name = "follow_up_fee", precision = 10, scale = 2)
    private BigDecimal followUpFee;

    @Column(name = "video_consultation_fee", precision = 10, scale = 2)
    private BigDecimal videoConsultationFee;

    // Ratings and Reviews
    @Column(name = "average_rating", precision = 3, scale = 2)
    @Builder.Default
    private BigDecimal averageRating = BigDecimal.ZERO;

    @Column(name = "total_reviews")
    @Builder.Default
    private Integer totalReviews = 0;

    @Column(name = "total_consultations")
    @Builder.Default
    private Integer totalConsultations = 0;

    // Availability
    @Column(name = "is_available", nullable = false)
    @Builder.Default
    private Boolean isAvailable = true;

    @Column(name = "accepts_online_booking", nullable = false)
    @Builder.Default
    private Boolean acceptsOnlineBooking = true;

    @Column(name = "average_wait_time_minutes")
    private Integer averageWaitTimeMinutes;

    // Profile
    @Column(name = "bio", columnDefinition = "TEXT")
    private String bio;

    @Column(name = "profile_image_url", length = 500)
    private String profileImageUrl;

    @Column(name = "languages_spoken", length = 200)
    private String languagesSpoken;

    // Status
    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "is_verified", nullable = false)
    @Builder.Default
    private Boolean isVerified = false;

    // ABDM Integration
    @Column(name = "hpr_id", unique = true, length = 100)
    private String hprId; // Health Professional Registry ID

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Version
    @Column(name = "version", nullable = false)
    @Builder.Default
    private Integer version = 1;

    // Business Methods
    public String getFullName() {
        return "Dr. " + firstName + " " + lastName;
    }

    public String getSpecializationWithExperience() {
        String spec = specialization;
        if (experienceYears != null && experienceYears > 0) {
            spec += " (" + experienceYears + " years experience)";
        }
        return spec;
    }

    public boolean isLicenseValid() {
        return licenseValidUntil != null && licenseValidUntil.isAfter(LocalDateTime.now());
    }

    public boolean isBookable() {
        return isActive && isVerified && acceptsOnlineBooking && isAvailable;
    }

    public boolean hasGoodRating() {
        return averageRating != null && averageRating.compareTo(new BigDecimal("4.0")) >= 0;
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (isActive == null) {
            isActive = true;
        }
        if (isVerified == null) {
            isVerified = false;
        }
        if (isAvailable == null) {
            isAvailable = true;
        }
        if (acceptsOnlineBooking == null) {
            acceptsOnlineBooking = true;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
