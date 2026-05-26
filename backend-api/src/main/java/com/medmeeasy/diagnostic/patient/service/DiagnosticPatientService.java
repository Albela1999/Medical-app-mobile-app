package com.medmeeasy.diagnostic.patient.service;

import com.medmeeasy.diagnostic.patient.dto.CreatePatientRequest;
import com.medmeeasy.diagnostic.patient.dto.PatientResponse;
import com.medmeeasy.diagnostic.patient.dto.UpdatePatientRequest;

import java.util.List;
import java.util.UUID;

public interface DiagnosticPatientService {

    PatientResponse create(CreatePatientRequest request, UUID facilityId);

    List<PatientResponse> getAll(UUID facilityId);

    PatientResponse update(UUID patientId, UpdatePatientRequest request, UUID facilityId);

    void delete(UUID patientId, UUID facilityId);
}
