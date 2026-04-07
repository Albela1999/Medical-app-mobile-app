package com.medmeeasy.clinicmanagement.repository;

import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiagnosticFacilityRepository
        extends JpaRepository<DiagnosticFacility, Integer> {

    List<DiagnosticFacility> findByIsVerifiedFalse();
}
