package com.medmeeasy.patientportal.model.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.GenericGenerator;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.medmeeasy.patientportal.model.enums.BloodGroup;
import com.medmeeasy.patientportal.model.enums.Gender;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Patient Entity - Core patient information
 * 
 * Maps to: patient_portal.patients table
 * 
 * Features:
 * - UUID primary key
 * - Optimistic locking with @Version
 * - Audit fields (created/updated timestamps)
 * - ABDM integration (ABHA ID)
 * - Insurance information
 * - Emergency contacts
 * - Medical profile
 */
@Entity
@Table(name = "patients", schema = "patient_portal")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"credential"})
public class Patient {

    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    @Column(name = "patient_id", updatable = false, nullable = false)
    private UUID patientId;

    // Basic Information
    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "full_name", insertable = false, updatable = false)
    private String fullName; // Generated column

    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Column(name = "phone", nullable = false, length = 20)
    private String phone;

    @Column(name = "date_of_birth", nullable = false)
    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    @Column(name = "gender", nullable = false)
    private Gender gender;

    @Enumerated(EnumType.STRING)
    @Column(name = "blood_group")
    private BloodGroup bloodGroup;

    // Address Information
    @Column(name = "address_line1", nullable = false, columnDefinition = "TEXT")
    private String addressLine1;

    @Column(name = "address_line2", columnDefinition = "TEXT")
    private String addressLine2;

    @Column(name = "city", nullable = false, length = 100)
    private String city;

    @Column(name = "state", nullable = false, length = 100)
    private String state;

    @Column(name = "pincode", nullable = false, length = 10)
    private String pincode;

    @Column(name = "country", length = 100)
    private String country = "India";

    // Emergency Contact
    @Column(name = "emergency_contact_name")
    private String emergencyContactName;

    @Column(name = "emergency_contact_phone", length = 20)
    private String emergencyContactPhone;

    @Column(name = "emergency_contact_relation", length = 50)
    private String emergencyContactRelation;

    // ABDM Compliance
    @Column(name = "abha_id", unique = true, length = 50)
    private String abhaId;

    @Column(name = "abha_address")
    private String abhaAddress;

    @Column(name = "health_id_number", length = 50)
    private String healthIdNumber;

    @Column(name = "abha_number", unique = true, length = 19)
    private String abhaNumber; // 14-digit with hyphens: XX-XXXX-XXXX-XXXX

    @Column(name = "abha_verification_status", length = 20)
    private String abhaVerificationStatus = "PENDING"; // PENDING, VERIFIED, FAILED

    @Column(name = "abha_verified_at")
    private LocalDateTime abhaVerifiedAt;

    @Column(name = "abha_verification_method", length = 50)
    private String abhaVerificationMethod; // AADHAAR_OTP, MOBILE_OTP

    // FHIR Identifiers
    @Column(name = "fhir_patient_id", unique = true)
    private String fhirPatientId;

    @Column(name = "fhir_resource_version")
    private Integer fhirResourceVersion = 1;

    @Column(name = "fhir_last_updated")
    private LocalDateTime fhirLastUpdated;

    // Medical Profile
    @Column(name = "height_cm", precision = 5, scale = 2)
    private BigDecimal heightCm;

    @Column(name = "weight_kg", precision = 5, scale = 2)
    private BigDecimal weightKg;

    // Insurance Information (NHCX Compliance)
    @Column(name = "insurance_provider")
    private String insuranceProvider;

    @Column(name = "insurance_id", length = 100)
    private String insuranceId;

    @Column(name = "insurance_expiry_date")
    private LocalDate insuranceExpiryDate;

    @Column(name = "insurance_type", length = 50)
    private String insuranceType; // GOVERNMENT, PRIVATE, CORPORATE, NONE

    @Column(name = "policy_number", length = 100)
    private String policyNumber;

    @Column(name = "insurer_name")
    private String insurerName;

    @Column(name = "policy_start_date")
    private LocalDate policyStartDate;

    @Column(name = "policy_end_date")
    private LocalDate policyEndDate;

    @Column(name = "tpa_id", length = 100)
    private String tpaId; // Third-Party Administrator

    @Column(name = "nhcx_beneficiary_id")
    private String nhcxBeneficiaryId;

    // DPDP Act 2023/2025 Compliance
    @Column(name = "consent_for_data_processing")
    private Boolean consentForDataProcessing = false;

    @Column(name = "consent_timestamp")
    private LocalDateTime consentTimestamp;

    @Column(name = "purpose_of_data_collection", columnDefinition = "TEXT")
    private String purposeOfDataCollection = "Healthcare record management and appointment scheduling";

    @Column(name = "data_sharing_consent")
    private Boolean dataSharingConsent = false;

    @Column(name = "data_retention_acknowledged")
    private Boolean dataRetentionAcknowledged = false;

    @Column(name = "privacy_notice_version", length = 10)
    private String privacyNoticeVersion = "1.0";

    @Column(name = "consent_withdrawal_requested")
    private Boolean consentWithdrawalRequested = false;

    @Column(name = "consent_withdrawal_date")
    private LocalDateTime consentWithdrawalDate;

    // Additional DPDP Act 2023/2025 Fields
    @Column(name = "consent_abdm_linking")
    private Boolean consentAbdmLinking = false;

    @Column(name = "consent_terms_accepted")
    private Boolean consentTermsAccepted = false;

    @Column(name = "marketing_consent")
    private Boolean marketingConsent = false;

    @Column(name = "third_party_sharing_consent")
    private Boolean thirdPartySharingConsent = false;

    @Column(name = "right_to_be_forgotten_requested")
    private Boolean rightToBeForgottenRequested = false;

    @Column(name = "data_portability_requested")
    private Boolean dataPortabilityRequested = false;

    @Column(name = "gdpr_compliant")
    private Boolean gdprCompliant = true;

    @Column(name = "dpdp_compliant")
    private Boolean dpdpCompliant = true;

    @Column(name = "last_consent_update")
    private LocalDateTime lastConsentUpdate;

    // Additional Required Fields
    @Column(name = "occupation", length = 100)
    private String occupation;

    @Column(name = "income_group", length = 50)
    private String incomeGroup; // LOW, MIDDLE, HIGH

    @Column(name = "nominee_name")
    private String nomineeName;

    @Column(name = "nominee_relationship", length = 50)
    private String nomineeRelationship;

    @Column(name = "nominee_phone", length = 20)
    private String nomineePhone;

    @Column(name = "linked_facility_id")
    private UUID linkedFacilityId;

    // Language and Localization
    @Column(name = "communication_language", length = 50)
    private String communicationLanguage = "en";

    @Column(name = "requires_interpreter")
    private Boolean requiresInterpreter = false;

    // Account Status
    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "is_verified")
    private Boolean isVerified = false;

    @Column(name = "email_verified")
    private Boolean emailVerified = false;

    @Column(name = "phone_verified")
    private Boolean phoneVerified = false;

    // Profile Image
    @Column(name = "profile_image_url", columnDefinition = "TEXT")
    private String profileImageUrl;

    // Preferences
    @Column(name = "preferred_language", length = 50)
    private String preferredLanguage = "English";

    @Column(name = "notification_enabled")
    private Boolean notificationEnabled = true;

    // Optimistic Locking
    @Version
    @Column(name = "version", nullable = false)
    private Integer version = 1;

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @CreatedBy
    @Column(name = "created_by")
    private UUID createdBy;

    @LastModifiedBy
    @Column(name = "updated_by")
    private UUID updatedBy;

    // Relationships
    @OneToOne(mappedBy = "patient", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private PatientCredential credential;

    // Lifecycle Callbacks
    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (version == null) {
            version = 1;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Business Methods
    public Integer getAge() {
        if (dateOfBirth != null) {
            return LocalDate.now().getYear() - dateOfBirth.getYear();
        }
        return null;
    }

    public Boolean isBMIAvailable() {
        return heightCm != null && weightKg != null;
    }

    public BigDecimal calculateBMI() {
        if (isBMIAvailable()) {
            BigDecimal heightInMeters = heightCm.divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
            return weightKg.divide(heightInMeters.multiply(heightInMeters), 2, RoundingMode.HALF_UP);
        }
        return null;
    }
}
