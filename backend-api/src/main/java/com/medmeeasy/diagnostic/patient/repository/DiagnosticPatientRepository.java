package com.medmeeasy.diagnostic.patient.repository;

import com.medmeeasy.diagnostic.patient.entity.DiagnosticPatient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DiagnosticPatientRepository
        extends JpaRepository<DiagnosticPatient, UUID> {
}
