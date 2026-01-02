package com.medmeeasy.clinic.lab.service;

import com.medmeeasy.clinic.lab.dto.CreateLabTestRequest;
import com.medmeeasy.clinic.lab.dto.UpdateLabTestRequest;
import com.medmeeasy.clinic.lab.dto.LabTestResponse;
import com.medmeeasy.clinic.lab.entity.LabTest;
import com.medmeeasy.clinic.lab.entity.LabTestType;
import com.medmeeasy.clinic.lab.repository.LabTestRepository;
import com.medmeeasy.clinic.lab.repository.LabTestTypeRepository;
import com.medmeeasy.clinic.patient.entity.ClinicPatient;
import com.medmeeasy.clinic.patient.repository.ClinicPatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LabTestService {

    private final LabTestRepository labTestRepository;
    private final LabTestTypeRepository labTestTypeRepository;
    private final ClinicPatientRepository patientRepository;

    // ------------------------------------------------------
    // GET ALL LAB TESTS
    // ------------------------------------------------------
    public List<LabTestResponse> getAll() {
        return labTestRepository.findAll()
                .stream()
                .map(test -> {
                    ClinicPatient patient =
                            patientRepository.findById(test.getPatientUuid()).orElse(null);
                    LabTestType type =
                            labTestTypeRepository.findById(test.getTestTypeId()).orElse(null);
                    return toResponse(test, patient, type);
                })
                .toList();
    }

    // ------------------------------------------------------
    // GET TEST BY ID
    // ------------------------------------------------------
    public LabTestResponse getById(String id) {
        LabTest test = labTestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lab test not found"));

        ClinicPatient patient =
                patientRepository.findById(test.getPatientUuid()).orElse(null);
        LabTestType type =
                labTestTypeRepository.findById(test.getTestTypeId()).orElse(null);

        return toResponse(test, patient, type);
    }

    // ------------------------------------------------------
    // CREATE LAB TEST
    // ------------------------------------------------------
    public LabTestResponse create(CreateLabTestRequest req) {

        UUID patientId = UUID.fromString(req.getPatientUuid());

        ClinicPatient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        LabTestType type = labTestTypeRepository.findById(req.getTestTypeId())
                .orElseThrow(() -> new RuntimeException("Test type not found"));

        LabTest test = new LabTest();
        test.setTestId(UUID.randomUUID().toString());
        test.setPatientUuid(patientId);
        test.setTestTypeId(type.getTestTypeId());
        test.setStatus("Pending");
        test.setChargedCost(type.getBaseCost()); // Double → OK
        test.setCreatedAt(Instant.now());

        labTestRepository.save(test);

        return toResponse(test, patient, type);
    }

    // ------------------------------------------------------
    // UPDATE LAB TEST ✅ FINAL FIX
    // ------------------------------------------------------
    public LabTestResponse update(String id, UpdateLabTestRequest req) {

        LabTest test = labTestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lab test not found"));

        if (req.getStatus() != null) {
            test.setStatus(req.getStatus());
        }

        if (req.getChargedCost() != null) {
            // ✅ BigDecimal → Double conversion
            test.setChargedCost(req.getChargedCost().doubleValue());
        }

        labTestRepository.save(test);

        ClinicPatient patient =
                patientRepository.findById(test.getPatientUuid()).orElse(null);
        LabTestType type =
                labTestTypeRepository.findById(test.getTestTypeId()).orElse(null);

        return toResponse(test, patient, type);
    }

    // ------------------------------------------------------
    // DELETE LAB TEST
    // ------------------------------------------------------
    public void delete(String id) {
        if (!labTestRepository.existsById(id)) {
            throw new RuntimeException("Lab test not found");
        }
        labTestRepository.deleteById(id);
    }

    // ------------------------------------------------------
    // MAPPER
    // ------------------------------------------------------
    private LabTestResponse toResponse(
            LabTest t,
            ClinicPatient patient,
            LabTestType type
    ) {
        return LabTestResponse.builder()
                .testId(t.getTestId())
                .patientUuid(t.getPatientUuid().toString())
                .patientName(patient != null
                        ? patient.getFirstName() + " " + patient.getLastName()
                        : "Unknown")
                .testType(type != null ? type.getTestName() : null)
                .baseCost(type != null ? type.getBaseCost() : null)
                .chargedCost(t.getChargedCost())
                .status(t.getStatus())
                .createdAt(t.getCreatedAt())
                .build();
    }
}
