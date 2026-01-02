package com.medmeeasy.diagnostic.patient.service.impl;

import com.medmeeasy.diagnostic.patient.dto.CreatePatientRequest;
import com.medmeeasy.diagnostic.patient.dto.PatientResponse;
import com.medmeeasy.diagnostic.patient.dto.UpdatePatientRequest;
import com.medmeeasy.diagnostic.patient.entity.DiagnosticPatient;
import com.medmeeasy.diagnostic.patient.repository.DiagnosticPatientRepository;
import com.medmeeasy.diagnostic.patient.service.DiagnosticPatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticPatientServiceImpl implements DiagnosticPatientService {

    private final DiagnosticPatientRepository repository;

    // ✅ CREATE
    @Override
    public PatientResponse create(CreatePatientRequest req) {

        DiagnosticPatient patient = DiagnosticPatient.builder()
                .patientCode(req.getPatientCode())
                .firstName(req.getFirstName())
                .lastName(req.getLastName())
                .gender(req.getGender())
                .age(req.getAge())
                .phone(req.getPhone())
                .testsDone(0)                     // ✅ DEFAULT
                .lastVisitDate(LocalDate.now())   // ✅ DEFAULT
                .build();

        return toResponse(repository.save(patient));
    }

    // ✅ GET ALL
    @Override
    public List<PatientResponse> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // ✅ UPDATE (NULL SAFE)
    @Override
    public PatientResponse update(UUID patientId, UpdatePatientRequest req) {

        DiagnosticPatient patient = repository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        if (req.getFirstName() != null) patient.setFirstName(req.getFirstName());
        if (req.getLastName() != null) patient.setLastName(req.getLastName());
        if (req.getGender() != null) patient.setGender(req.getGender());
        if (req.getAge() != null) patient.setAge(req.getAge());
        if (req.getPhone() != null) patient.setPhone(req.getPhone());
        if (req.getTestsDone() != null) patient.setTestsDone(req.getTestsDone());
        if (req.getLastVisitDate() != null)
            patient.setLastVisitDate(req.getLastVisitDate());

        return toResponse(repository.save(patient));
    }

    // ✅ DELETE
    @Override
    public void delete(UUID patientId) {
        repository.deleteById(patientId);
    }

    // ✅ RESPONSE MAPPER
    private PatientResponse toResponse(DiagnosticPatient p) {
        return PatientResponse.builder()
                .patientId(p.getPatientId())
                .patientCode(p.getPatientCode())
                .name(p.getFirstName() + " " + p.getLastName())
                .age(p.getAge())
                .gender(p.getGender())
                .phone(p.getPhone())
                .testsDone(p.getTestsDone())
                .lastVisitDate(p.getLastVisitDate())
                .build();
    }
}
