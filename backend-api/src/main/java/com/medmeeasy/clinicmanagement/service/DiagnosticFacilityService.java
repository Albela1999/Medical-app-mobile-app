package com.medmeeasy.clinicmanagement.service;

import com.medmeeasy.clinicmanagement.dto.DiagnosticFacilityRegistrationRequest;
import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;

import java.util.List;
import java.util.UUID;

public interface DiagnosticFacilityService {

    UUID register(DiagnosticFacilityRegistrationRequest request);

    List<DiagnosticFacility> getPendingFacilities();

    DiagnosticFacility getFacilityById(Integer id);

    void approveFacility(Integer id);

    void rejectFacility(Integer id, String reason);
}
