package com.medmeeasy.clinic.patient.repository;

import com.medmeeasy.clinic.patient.entity.ClinicPatient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ClinicPatientRepository extends JpaRepository<ClinicPatient, UUID> {
    Optional<ClinicPatient> findByPatientNumber(String patientNumber);
}
