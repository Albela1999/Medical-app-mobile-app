package com.medmeeasy.clinicmanagement.service;

import com.medmeeasy.clinicmanagement.dto.DiagnosticFacilityRegistrationRequest;
import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;

public interface DiagnosticFacilityService {
    String register(DiagnosticFacilityRegistrationRequest request);
}
