package com.medmeeasy.clinicmanagement.entity;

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
public class DiagnosticFacility {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    /** Facility UUID */
    @Column(name = "facility_id", nullable = false, unique = true)
    private UUID facilityId;

    // ───────────────────────────────────────────
    // BASIC INFO
    // ───────────────────────────────────────────

    @Column(name = "facility_name", nullable = false)
    private String facilityName;

    @Column(name = "facility_type", nullable = false)
    private String facilityType;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String phone;

    // ───────────────────────────────────────────
// REJECTION
// ───────────────────────────────────────────

@Column(name = "rejection_reason")
private String rejectionReason;


    // ───────────────────────────────────────────
    // ADDRESS
    // ───────────────────────────────────────────

    @Column(name = "address_line1", nullable = false)
    private String addressLine1;

    @Column(name = "address_line2")
    private String addressLine2;

    @Column(nullable = false)
    private String city;

    @Column(nullable = false)
    private String state;

    @Column(nullable = false)
    private String pincode;

    // ───────────────────────────────────────────
    // GEOLOCATION
    // ───────────────────────────────────────────

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;

    private String geocode;

    // ───────────────────────────────────────────
    // COMPLIANCE
    // ───────────────────────────────────────────

    @Column(name = "hfr_id")
    private String hfrId;

    @Column(name = "rohini_id")
    private String rohiniId;

    @Column(name = "nhcx_provider_code")
    private String nhcxProviderCode;

    // ───────────────────────────────────────────
    // ACCREDITATIONS
    // ───────────────────────────────────────────

    @Builder.Default
    @Column(name = "nabh_accredited")
    private Boolean nabhAccredited = false;

    @Column(name = "nabh_certificate_number")
    private String nabhCertificateNumber;

    @Builder.Default
    @Column(name = "nabl_accredited")
    private Boolean nablAccredited = false;

    @Column(name = "nabl_certificate_number")
    private String nablCertificateNumber;

    // ───────────────────────────────────────────
    // SERVICES & TIMINGS
    // ───────────────────────────────────────────

    private String services;

    @Column(name = "operating_hours_start")
    private String operatingHoursStart;

    @Column(name = "operating_hours_end")
    private String operatingHoursEnd;

    @Builder.Default
    @Column(name = "emergency_services")
    private Boolean emergencyServices = false;

    // ───────────────────────────────────────────
    // CONTACT PERSON
    // ───────────────────────────────────────────

    @Column(name = "contact_person_name", nullable = false)
    private String contactPersonName;

    @Column(name = "contact_person_designation")
    private String contactPersonDesignation;

    @Column(name = "contact_person_phone")
    private String contactPersonPhone;

    @Column(name = "contact_person_email")
    private String contactPersonEmail;

    // ───────────────────────────────────────────
    // SECURITY
    // ───────────────────────────────────────────

    @Column(nullable = false)
    private String password;

    // ───────────────────────────────────────────
    // STATUS
    // ───────────────────────────────────────────

    @Builder.Default
    @Column(name = "is_active")
    private Boolean isActive = false;

    @Builder.Default
    @Column(name = "is_verified")
    private Boolean isVerified = false;

    // ───────────────────────────────────────────
    // CONSENTS
    // ───────────────────────────────────────────

    @Builder.Default
    @Column(name = "consent_terms")
    private Boolean consentTerms = false;

    @Builder.Default
    @Column(name = "consent_data_sharing")
    private Boolean consentDataSharing = false;

    @Builder.Default
    @Column(name = "consent_hfr")
    private Boolean consentHfr = false;

    @Builder.Default
    @Column(name = "consent_nhcx")
    private Boolean consentNhcx = false;

    @Builder.Default
    @Column(name = "consent_data_retention")
    private Boolean consentDataRetention = false;

    // ───────────────────────────────────────────
    // AUDIT FIELDS
    // ───────────────────────────────────────────

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Column(name = "version", nullable = false)
    private Integer version;

    // ───────────────────────────────────────────
    // LIFECYCLE HOOKS
    // ───────────────────────────────────────────

    @PrePersist
    public void prePersist() {
        if (facilityId == null) {
            facilityId = UUID.randomUUID();
        }
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        version = 1;
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
        version = version + 1;
    }
}
