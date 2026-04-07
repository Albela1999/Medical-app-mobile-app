package com.medmeeasy.clinicmanagement.service.impl;

import com.medmeeasy.clinicmanagement.dto.DiagnosticFacilityRegistrationRequest;
import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;
import com.medmeeasy.clinicmanagement.repository.DiagnosticFacilityRepository;
import com.medmeeasy.clinicmanagement.service.DiagnosticFacilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticFacilityServiceImpl implements DiagnosticFacilityService {

    private final DiagnosticFacilityRepository repository;

    @Override
    public UUID register(DiagnosticFacilityRegistrationRequest r) {

        DiagnosticFacility facility = DiagnosticFacility.builder()
                .facilityName(r.getFacilityName())
                .facilityType(r.getFacilityType())
                .email(r.getEmail())
                .phone(r.getPhone())
                .addressLine1(r.getAddressLine1())
                .addressLine2(r.getAddressLine2())
                .city(r.getCity())
                .state(r.getState())
                .pincode(r.getPincode())
                .latitude(r.getLatitude())
                .longitude(r.getLongitude())
                .geocode(r.getGeocode())
                .contactPersonName(r.getContactPersonName())
                .contactPersonDesignation(r.getContactPersonDesignation())
                .contactPersonPhone(r.getContactPersonPhone())
                .contactPersonEmail(r.getContactPersonEmail())
                .password(r.getPassword())
                .isActive(false)
                .isVerified(false)
                .build();

        DiagnosticFacility saved = repository.save(facility);
        return saved.getFacilityId();
    }

    @Override
    public List<DiagnosticFacility> getPendingFacilities() {
        return repository.findByIsVerifiedFalse();
    }

    @Override
    public DiagnosticFacility getFacilityById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found"));
    }

    @Override
    public void approveFacility(Integer id) {
        DiagnosticFacility f = getFacilityById(id);
        f.setIsVerified(true);
        f.setIsActive(true);
        repository.save(f);
    }

    @Override
    public void rejectFacility(Integer id, String reason) {
        DiagnosticFacility f = getFacilityById(id);
        f.setIsVerified(false);
        f.setIsActive(false);
        f.setRejectionReason(reason);
        repository.save(f);
    }
}
