package com.medmeeasy.fhir.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

/**
 * JPA Entity for Practitioner (FHIR Resource)
 * 
 * Stores healthcare provider/doctor information.
 */
@Data
@Entity
@Table(name = "fhir_practitioners")
public class PractitionerEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String fhirId; // FHIR resource ID (e.g., DR-001)
    
    // Name fields
    @Column(nullable = false)
    private String familyName;
    
    @Column(nullable = false)
    private String givenName;
    
    private String prefix; // Dr., Prof., etc.
    
    private String suffix;
    
    // Identifiers
    @Column(unique = true)
    private String employeeId;
    
    @Column(unique = true)
    private String licenseNumber;
    
    private String npiNumber; // National Provider Identifier (USA)
    
    // Demographics
    @Enumerated(EnumType.STRING)
    private Gender gender;
    
    // Contact
    private String phoneNumber;
    
    private String email;
    
    // Address
    private String addressLine1;
    
    private String addressLine2;
    
    private String city;
    
    private String state;
    
    private String postalCode;
    
    private String country;
    
    // Professional Information
    @ElementCollection
    @CollectionTable(name = "practitioner_specialties", joinColumns = @JoinColumn(name = "practitioner_id"))
    @Column(name = "specialty")
    private Set<String> specialties = new HashSet<>();
    
    @ElementCollection
    @CollectionTable(name = "practitioner_qualifications", joinColumns = @JoinColumn(name = "practitioner_id"))
    @Column(name = "qualification")
    private Set<String> qualifications = new HashSet<>();
    
    private String department;
    
    private String designation;
    
    // Status
    @Column(nullable = false)
    private Boolean active = true;
    
    // Availability
    private String workingHours;
    
    private Integer consultationFee;
    
    private String consultationDuration; // e.g., "30 minutes"
    
    // Languages spoken
    @ElementCollection
    @CollectionTable(name = "practitioner_languages", joinColumns = @JoinColumn(name = "practitioner_id"))
    @Column(name = "language")
    private Set<String> languages = new HashSet<>();
    
    // Metadata
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    
    private String createdBy;
    
    private String updatedBy;
    
    @Version
    private Integer version;
    
    // Photo
    private String photoUrl;
    
    private String signature;
    
    @Column(length = 2000)
    private String biography;
    
    private Integer yearsOfExperience;
    
    private Double rating;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (fhirId == null) {
            fhirId = "DR-" + System.currentTimeMillis();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum Gender {
        MALE, FEMALE, OTHER, UNKNOWN
    }
}
