package com.medmeeasy.clinic.patient.service;

import com.medmeeasy.clinic.patient.dto.ClinicPatientRequest;
import com.medmeeasy.clinic.patient.dto.ClinicPatientResponse;

import java.util.List;
import java.util.UUID;

public interface ClinicPatientService {
    ClinicPatientResponse createPatient(ClinicPatientRequest req);
    ClinicPatientResponse updatePatient(UUID id, ClinicPatientRequest req);
    ClinicPatientResponse getPatient(UUID id);
    List<ClinicPatientResponse> getAllPatients();
    void deletePatient(UUID id);
}
