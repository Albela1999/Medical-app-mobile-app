package com.medmeeasy.clinicmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;

public interface DiagnosticFacilityRepository extends JpaRepository<DiagnosticFacility, Integer> {
}
