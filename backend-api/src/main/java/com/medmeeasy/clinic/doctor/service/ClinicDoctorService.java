// ClinicDoctorService.java
package com.medmeeasy.clinic.doctor.service;

import com.medmeeasy.clinic.doctor.dto.ClinicDoctorRequest;
import com.medmeeasy.clinic.doctor.dto.ClinicDoctorResponse;

import java.util.List;
import java.util.UUID;

public interface ClinicDoctorService {
    ClinicDoctorResponse create(ClinicDoctorRequest req);
    ClinicDoctorResponse update(UUID uuid, ClinicDoctorRequest req);
    ClinicDoctorResponse get(UUID uuid);
    List<ClinicDoctorResponse> listAll();
    void delete(UUID uuid);
}
