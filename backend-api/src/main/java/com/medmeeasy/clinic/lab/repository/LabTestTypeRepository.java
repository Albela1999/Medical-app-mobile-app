package com.medmeeasy.clinic.lab.repository;

import com.medmeeasy.clinic.lab.entity.LabTestType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LabTestTypeRepository extends JpaRepository<LabTestType, Long> {
}
