package com.medmeeasy.fhir.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * JPA Entity for Patient (FHIR Resource)
 * 
 * Maps to the database table storing patient information.
 * Compatible with FHIR R4 Patient resource structure.
 */
@Data
@Entity
@Table(name = "fhir_patients")
public class PatientEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String fhirId; // FHIR resource ID (e.g., PT-001)
    
    // Name fields
    @Column(nullable = false)
    private String familyName;
    
    @Column(nullable = false)
    private String givenName;
    
    private String middleName;
    
    private String prefix; // Dr., Mr., Mrs., etc.
    
    private String suffix; // Jr., Sr., III, etc.
    
    // Identifiers
    @Column(unique = true)
    private String medicalRecordNumber; // MRN
    
    private String nationalId; // SSN, Aadhaar, etc.
    
    private String passportNumber;
    
    // Demographics
    @Column(nullable = false)
    private LocalDate birthDate;
    
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Gender gender;
    
    // Contact Information
    private String phoneNumber;
    
    private String mobileNumber;
    
    private String email;
    
    // Address
    private String addressLine1;
    
    private String addressLine2;
    
    private String city;
    
    private String state;
    
    private String postalCode;
    
    private String country;
    
    // Status
    @Column(nullable = false)
    private Boolean active = true;
    
    private Boolean deceased = false;
    
    private LocalDateTime deceasedDateTime;
    
    // Marital Status
    @Enumerated(EnumType.STRING)
    private MaritalStatus maritalStatus;
    
    // Language
    private String preferredLanguage;
    
    // Emergency Contact
    private String emergencyContactName;
    
    private String emergencyContactPhone;
    
    private String emergencyContactRelationship;
    
    // Metadata
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    
    private String createdBy;
    
    private String updatedBy;
    
    @Version
    private Integer version;
    
    // Photo URL (if stored)
    private String photoUrl;
    
    // Additional fields
    private String bloodGroup;
    
    private String occupation;
    
    @Column(length = 1000)
    private String notes;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (fhirId == null) {
            fhirId = "PT-" + System.currentTimeMillis();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    // Enums
    public enum Gender {
        MALE, FEMALE, OTHER, UNKNOWN
    }
    
    public enum MaritalStatus {
        SINGLE, MARRIED, DIVORCED, WIDOWED, SEPARATED, UNKNOWN
    }
}
