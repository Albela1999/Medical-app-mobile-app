package com.medmeeasy.clinicmanagement.service.impl;

import com.medmeeasy.clinicmanagement.dto.DiagnosticFacilityRegistrationRequest;
import com.medmeeasy.clinicmanagement.entity.DiagnosticFacility;
import com.medmeeasy.clinicmanagement.repository.DiagnosticFacilityRepository;
import com.medmeeasy.clinicmanagement.service.DiagnosticFacilityService;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiagnosticFacilityServiceImpl implements DiagnosticFacilityService {

    private final DiagnosticFacilityRepository facilityRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public String register(DiagnosticFacilityRegistrationRequest req) {

        // 🔥 Generate UUID manually to avoid null errors
        UUID generatedFacilityId = UUID.randomUUID();

        DiagnosticFacility facility = DiagnosticFacility.builder()
                .facilityId(generatedFacilityId)

                // BASIC INFO
                .facilityName(req.getFacilityName())
                .facilityType(req.getFacilityType())
                .email(req.getEmail())
                .phone(req.getPhone())

                // ADDRESS
                .addressLine1(req.getAddressLine1())
                .addressLine2(req.getAddressLine2())
                .city(req.getCity())
                .state(req.getState())
                .pincode(req.getPincode())

                // LOCATION
                .latitude(req.getLatitude())
                .longitude(req.getLongitude())
                .geocode(req.getGeocode())

                // COMPLIANCE
                .hfrId(req.getHfrId())
                .rohiniId(req.getRohiniId())
                .nhcxProviderCode(req.getNhcxProviderCode())

                // ACCREDITATIONS
                .nabhAccredited(req.getNabhAccredited())
                .nabhCertificateNumber(req.getNabhCertificateNumber())
                .nablAccredited(req.getNablAccredited())
                .nablCertificateNumber(req.getNablCertificateNumber())

                // SERVICES
                .services(req.getServices())
                .operatingHoursStart(req.getOperatingHoursStart())
                .operatingHoursEnd(req.getOperatingHoursEnd())
                .emergencyServices(req.getEmergencyServices())

                // CONTACT PERSON
                .contactPersonName(req.getContactPersonName())
                .contactPersonDesignation(req.getContactPersonDesignation())
                .contactPersonPhone(req.getContactPersonPhone())
                .contactPersonEmail(req.getContactPersonEmail())

                // SECURITY
                .password(passwordEncoder.encode(req.getPassword()))

                // STATUS
                .isActive(false)
                .isVerified(false)

                // CONSENTS
                .consentTerms(req.getConsentTerms())
                .consentDataSharing(req.getConsentDataSharing())
                .consentHfr(req.getConsentHfr())
                .consentNhcx(req.getConsentNhcx())
                .consentDataRetention(req.getConsentDataRetention())

                .build();

        DiagnosticFacility saved = facilityRepository.save(facility);

        // 🔥 Return ONLY UUID string to controller
        return saved.getFacilityId().toString();
    }
}
