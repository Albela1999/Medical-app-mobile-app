package com.medmeeasy.referral.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "referrals")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Referral {

    @Id
    @GeneratedValue
    private UUID referralId;

    @Column(unique = true, nullable = false)
    private String referralCode;

    private String referredByType;
    private UUID referredById;

    private String referredToType;
    private UUID referredToId;

    private UUID patientId;
    private String patientName;
    private String patientPhone;

    private String serviceType;
    private String serviceName;

    private String status;

    private String commissionType;
    private BigDecimal commissionValue;
    private BigDecimal commissionAmount;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) status = "CREATED";
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
