package com.medmeeasy.clinic.lab.repository;

import com.medmeeasy.clinic.lab.entity.LabTest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface LabTestRepository extends JpaRepository<LabTest, String> {

    List<LabTest> findByPatientUuid(UUID patientUuid);
}
