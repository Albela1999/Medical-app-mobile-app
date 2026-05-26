package com.medmeeasy.patientportal.model.entity;

import com.medmeeasy.patientportal.model.enums.FacilityType;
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
import java.time.LocalTime;
import java.util.UUID;

/**
 * Facility Entity - Maps to healthcare_providers.facilities table
 */
@Entity
@Table(name = "facilities")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Facility {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "facility_id", updatable = false, nullable = false)
    private UUID facilityId;

    @Column(name = "facility_name", nullable = false, length = 200)
    private String facilityName;

    @Enumerated(EnumType.STRING)
    @Column(name = "facility_type", nullable = false, length = 50, columnDefinition = "facility_type_enum")
    private FacilityType facilityType;

    @Column(name = "registration_number", unique = true, length = 100)
    private String registrationNumber;

    // Address Information
    @Column(name = "address_line1", length = 200)
    private String addressLine1;

    @Column(name = "address_line2", length = 200)
    private String addressLine2;

    @Column(name = "city", length = 100)
    private String city;

    @Column(name = "state", length = 100)
    private String state;

    @Column(name = "pincode", length = 20)
    private String postalCode;  // Java field name is postalCode but DB column is pincode

    @Column(name = "country", length = 100)
    private String country;

    @Column(name = "landmark", length = 200)
    private String landmark;

    // Contact Information
    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "email", length = 100)
    private String email;

    @Column(name = "website", length = 200)
    private String website;

    // Authentication
    @Column(name = "password", length = 255)
    private String password;

    // Operating Hours
    @Column(name = "operating_hours_start")
    private LocalTime operatingHoursStart;

    @Column(name = "operating_hours_end")
    private LocalTime operatingHoursEnd;

    @Column(name = "emergency_services", nullable = false)
    @Builder.Default
    private Boolean emergencyServices = false;

    // Geolocation
    @Column(name = "latitude", precision = 10, scale = 8)
    private BigDecimal latitude;

    @Column(name = "longitude", precision = 11, scale = 8)
    private BigDecimal longitude;

    @Column(name = "geocode", length = 50)
    private String geocode;

    // Capacity and Statistics
    @Column(name = "total_beds")
    private Integer totalBeds;

    @Column(name = "available_beds")
    private Integer availableBeds;

    @Column(name = "total_icu_beds")
    private Integer totalIcuBeds;

    @Column(name = "available_icu_beds")
    private Integer availableIcuBeds;

    // Ratings and Reviews
    @Column(name = "average_rating", precision = 3, scale = 2)
    @Builder.Default
    private BigDecimal averageRating = BigDecimal.ZERO;

    @Column(name = "total_reviews")
    @Builder.Default
    private Integer totalReviews = 0;

    // Accreditation - Commented out as DB uses different columns (nabh_accredited, nabl_accredited, etc.)
    // @Column(name = "accreditation", length = 100)
    // private String accreditation;

    // @Column(name = "accreditation_valid_until")
    // private LocalDateTime accreditationValidUntil;

    // Status
    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "is_verified", nullable = false)
    @Builder.Default
    private Boolean isVerified = false;

    // ABDM Integration
    @Column(name = "hip_id", unique = true, length = 100)
    private String hipId; // Health Information Provider ID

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
    public boolean isOperatingNow() {
        if (operatingHoursStart == null || operatingHoursEnd == null) {
            return true; // 24/7 operation
        }
        LocalTime now = LocalTime.now();
        return !now.isBefore(operatingHoursStart) && !now.isAfter(operatingHoursEnd);
    }

    public double getBedOccupancyRate() {
        if (totalBeds == null || totalBeds == 0) {
            return 0.0;
        }
        int occupiedBeds = totalBeds - (availableBeds != null ? availableBeds : 0);
        return (occupiedBeds * 100.0) / totalBeds;
    }

    public boolean hasAvailableBeds() {
        return availableBeds != null && availableBeds > 0;
    }

    public boolean hasAvailableIcuBeds() {
        return availableIcuBeds != null && availableIcuBeds > 0;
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
        if (emergencyServices == null) {
            emergencyServices = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
