package com.medmeeasy.clinic.lab.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "clinic_lab_test_types")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class LabTestType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "test_type_id")
    private Long testTypeId;

    @Column(name = "test_name", nullable = false, unique = true)
    private String testName;

    @Column(name = "base_cost", nullable = false)
    private Double baseCost;
}
