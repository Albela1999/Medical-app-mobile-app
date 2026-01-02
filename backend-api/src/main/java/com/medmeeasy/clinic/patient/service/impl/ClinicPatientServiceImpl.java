package com.medmeeasy.clinic.patient.service.impl;

import com.medmeeasy.clinic.patient.dto.ClinicPatientRequest;
import com.medmeeasy.clinic.patient.dto.ClinicPatientResponse;
import com.medmeeasy.clinic.patient.entity.ClinicPatient;
import com.medmeeasy.clinic.patient.repository.ClinicPatientRepository;
import com.medmeeasy.clinic.patient.service.ClinicPatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClinicPatientServiceImpl implements ClinicPatientService {

    private final ClinicPatientRepository repo;

    @Override
    public ClinicPatientResponse createPatient(ClinicPatientRequest req) {
        ClinicPatient p = new ClinicPatient();

        p.setPatientUuid(UUID.randomUUID());
        p.setPatientNumber(req.getPatientNumber());
        p.setAbhaId(req.getAbhaId());
        p.setFirstName(req.getFirstName());
        p.setLastName(req.getLastName());
        p.setAge(req.getAge());
        p.setGender(req.getGender());
        p.setBloodGroup(req.getBloodGroup());
        p.setInsuranceStatus(req.getInsuranceStatus());
        p.setCriticalCaseStatus(req.getCriticalCaseStatus());

        if (req.getLastVisitDate() != null && !req.getLastVisitDate().isBlank()) {
            p.setLastVisitDate(LocalDate.parse(req.getLastVisitDate()));
        }

        p.setContactPhone(req.getContactPhone());
        p.setMedicalHistory(req.getMedicalHistory());
        p.setAllergies(req.getAllergies());
        p.setCreatedAt(Instant.now());
        p.setUpdatedAt(Instant.now());

        ClinicPatient saved = repo.save(p);
        return map(saved);
    }

    @Override
    public ClinicPatientResponse updatePatient(UUID id, ClinicPatientRequest req) {

        ClinicPatient p = repo.findById(id).orElseThrow();

        p.setPatientNumber(req.getPatientNumber());
        p.setAbhaId(req.getAbhaId());
        p.setFirstName(req.getFirstName());
        p.setLastName(req.getLastName());
        p.setAge(req.getAge());
        p.setGender(req.getGender());
        p.setBloodGroup(req.getBloodGroup());
        p.setInsuranceStatus(req.getInsuranceStatus());
        p.setCriticalCaseStatus(req.getCriticalCaseStatus());

        if (req.getLastVisitDate() != null && !req.getLastVisitDate().isBlank()) {
            p.setLastVisitDate(LocalDate.parse(req.getLastVisitDate()));
        }

        p.setContactPhone(req.getContactPhone());
        p.setMedicalHistory(req.getMedicalHistory());
        p.setAllergies(req.getAllergies());
        p.setUpdatedAt(Instant.now());

        return map(repo.save(p));
    }

    @Override
    public ClinicPatientResponse getPatient(UUID id) {
        return repo.findById(id).map(this::map).orElseThrow();
    }

    @Override
    public List<ClinicPatientResponse> getAllPatients() {
        return repo.findAll().stream().map(this::map).collect(Collectors.toList());
    }

    @Override
    public void deletePatient(UUID id) {
        repo.deleteById(id);
    }

    private ClinicPatientResponse map(ClinicPatient p) {
        return ClinicPatientResponse.builder()
                .patientUuid(p.getPatientUuid())
                .patientNumber(p.getPatientNumber())
                .abhaId(p.getAbhaId())
                .firstName(p.getFirstName())
                .lastName(p.getLastName())
                .age(p.getAge())
                .gender(p.getGender())
                .bloodGroup(p.getBloodGroup())
                .insuranceStatus(p.getInsuranceStatus())
                .criticalCaseStatus(p.getCriticalCaseStatus())
                .lastVisitDate(p.getLastVisitDate())
                .contactPhone(p.getContactPhone())
                .medicalHistory(p.getMedicalHistory())
                .allergies(p.getAllergies())
                .createdAt(p.getCreatedAt())
                .updatedAt(p.getUpdatedAt())
                .build();
    }
}
