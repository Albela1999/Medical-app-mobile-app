package com.medmeeasy.fhir.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * JPA Entity for Observation (FHIR Resource)
 * 
 * Stores clinical observations like vitals, lab results, etc.
 */
@Data
@Entity
@Table(name = "fhir_observations")
public class ObservationEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String fhirId; // FHIR resource ID (e.g., OBS-001)
    
    // References
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private PatientEntity patient;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "practitioner_id")
    private PractitionerEntity practitioner;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appointment_id")
    private AppointmentEntity appointment;
    
    // Status
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private ObservationStatus status;
    
    // Category (vital-signs, laboratory, imaging, etc.)
    @Column(nullable = false)
    private String category;
    
    // Code (LOINC, SNOMED, etc.)
    @Column(nullable = false)
    private String code; // e.g., "85354-9" for blood pressure
    
    @Column(nullable = false)
    private String codeSystem; // e.g., "http://loinc.org"
    
    @Column(nullable = false)
    private String display; // Human-readable name
    
    // Value
    private String valueString;
    
    private Double valueQuantity;
    
    private String valueUnit;
    
    private String valueCodeableConcept;
    
    private Boolean valueBoolean;
    
    @Column(length = 2000)
    private String valueText;
    
    // Reference Range
    private Double referenceLow;
    
    private Double referenceHigh;
    
    private String referenceText;
    
    // Interpretation (Normal, High, Low, etc.)
    private String interpretation;
    
    @Enumerated(EnumType.STRING)
    private InterpretationCode interpretationCode;
    
    // Effective Time
    @Column(nullable = false)
    private LocalDateTime effectiveDateTime;
    
    private LocalDateTime effectiveEndDateTime;
    
    // Issued Time
    private LocalDateTime issuedDateTime;
    
    // Body Site
    private String bodySite;
    
    // Method
    private String method;
    
    // Device
    private String device;
    
    // Specimen
    private String specimenType;
    
    private LocalDateTime specimenCollectedAt;
    
    // Metadata
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    
    private String createdBy;
    
    private String updatedBy;
    
    @Version
    private Integer version;
    
    @Column(length = 1000)
    private String notes;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (fhirId == null) {
            fhirId = "OBS-" + System.currentTimeMillis();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum ObservationStatus {
        REGISTERED,
        PRELIMINARY,
        FINAL,
        AMENDED,
        CORRECTED,
        CANCELLED,
        ENTERED_IN_ERROR,
        UNKNOWN
    }
    
    public enum InterpretationCode {
        NORMAL,
        HIGH,
        LOW,
        CRITICAL_HIGH,
        CRITICAL_LOW,
        ABNORMAL
    }
}
