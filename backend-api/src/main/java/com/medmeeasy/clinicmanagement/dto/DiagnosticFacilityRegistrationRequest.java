package com.medmeeasy.clinicmanagement.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DiagnosticFacilityRegistrationRequest {

    private String facilityName;
    private String facilityType;
    private String email;
    private String phone;

    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String pincode;

    private Double latitude;
    private Double longitude;
    private String geocode;

    private String hfrId;
    private String rohiniId;
    private String nhcxProviderCode;

    private Boolean nabhAccredited;
    private String nabhCertificateNumber;
    private Boolean nablAccredited;
    private String nablCertificateNumber;

    private String services;
    private String operatingHoursStart;
    private String operatingHoursEnd;
    private Boolean emergencyServices;

    private String contactPersonName;
    private String contactPersonDesignation;
    private String contactPersonPhone;
    private String contactPersonEmail;

    private String password;

    private Boolean consentTerms;
    private Boolean consentDataSharing;
    private Boolean consentHfr;
    private Boolean consentNhcx;
    private Boolean consentDataRetention;
}
