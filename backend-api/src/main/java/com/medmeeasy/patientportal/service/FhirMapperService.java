package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.model.dto.fhir.FhirPatientResource;
import com.medmeeasy.patientportal.model.entity.Patient;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * FHIR Mapper Service
 * 
 * Converts internal Patient entity to FHIR R4 Patient Resource format.
 * Ensures interoperability with ABDM and other FHIR-compliant systems.
 */
@Service
public class FhirMapperService {

    /**
     * Convert Patient entity to FHIR R4 Patient Resource
     */
    public FhirPatientResource toFhirPatientResource(Patient patient) {
        FhirPatientResource fhir = FhirPatientResource.builder()
                .resourceType("Patient")
                .id(patient.getFhirPatientId() != null ? patient.getFhirPatientId() : patient.getPatientId().toString())
                .active(patient.getIsActive())
                .gender(mapGender(patient.getGender() != null ? patient.getGender().name() : null))
                .birthDate(patient.getDateOfBirth())
                .build();

        // Add identifiers
        addIdentifiers(fhir, patient);

        // Add name
        addName(fhir, patient);

        // Add telecom
        addTelecom(fhir, patient);

        // Add address
        addAddress(fhir, patient);

        // Add contact (emergency contact)
        addEmergencyContact(fhir, patient);

        // Add extensions (ABDM consent, DPDP compliance, etc.)
        addExtensions(fhir, patient);

        // Add meta (security, tags, version)
        addMeta(fhir, patient);

        // Managing organization (linked facility)
        if (patient.getLinkedFacilityId() != null) {
            fhir.setManagingOrganization(FhirPatientResource.Reference.builder()
                    .reference("Organization/" + patient.getLinkedFacilityId())
                    .display("Linked Healthcare Facility")
                    .build());
        }

        return fhir;
    }

    /**
     * Add FHIR identifiers (ABHA, Health ID, etc.)
     */
    private void addIdentifiers(FhirPatientResource fhir, Patient patient) {
        List<FhirPatientResource.Identifier> identifiers = new ArrayList<>();

        // ABHA Number (Primary identifier)
        if (patient.getAbhaNumber() != null) {
            identifiers.add(FhirPatientResource.Identifier.builder()
                    .system("https://healthid.ndhm.gov.in")
                    .value(patient.getAbhaNumber())
                    .use("official")
                    .type(FhirPatientResource.CodeableConcept.builder()
                            .coding(List.of(FhirPatientResource.Coding.builder()
                                    .system("http://terminology.hl7.org/CodeSystem/v2-0203")
                                    .code("ABHA")
                                    .display("ABHA Number")
                                    .build()))
                            .text("ABHA Number")
                            .build())
                    .build());
        }

        // ABHA Address
        if (patient.getAbhaAddress() != null) {
            identifiers.add(FhirPatientResource.Identifier.builder()
                    .system("https://healthid.ndhm.gov.in/address")
                    .value(patient.getAbhaAddress())
                    .use("secondary")
                    .build());
        }

        // Internal Patient ID
        identifiers.add(FhirPatientResource.Identifier.builder()
                .system("https://medmeeasy.com/patient")
                .value(patient.getPatientId().toString())
                .use("official")
                .build());

        // Insurance ID (NHCX)
        if (patient.getNhcxBeneficiaryId() != null) {
            identifiers.add(FhirPatientResource.Identifier.builder()
                    .system("https://nhcx.ndhm.gov.in/beneficiary")
                    .value(patient.getNhcxBeneficiaryId())
                    .use("official")
                    .type(FhirPatientResource.CodeableConcept.builder()
                            .coding(List.of(FhirPatientResource.Coding.builder()
                                    .system("http://terminology.hl7.org/CodeSystem/v2-0203")
                                    .code("NHCX")
                                    .display("NHCX Beneficiary ID")
                                    .build()))
                            .build())
                    .build());
        }

        fhir.setIdentifier(identifiers);
    }

    /**
     * Add patient name
     */
    private void addName(FhirPatientResource fhir, Patient patient) {
        FhirPatientResource.HumanName name = FhirPatientResource.HumanName.builder()
                .use("official")
                .family(patient.getLastName())
                .given(List.of(patient.getFirstName()))
                .text(patient.getFullName() != null ? patient.getFullName() : 
                      patient.getFirstName() + " " + patient.getLastName())
                .build();
        
        fhir.setName(List.of(name));
    }

    /**
     * Add telecom (phone, email)
     */
    private void addTelecom(FhirPatientResource fhir, Patient patient) {
        List<FhirPatientResource.ContactPoint> telecom = new ArrayList<>();

        // Phone
        if (patient.getPhone() != null) {
            telecom.add(FhirPatientResource.ContactPoint.builder()
                    .system("phone")
                    .value(patient.getPhone())
                    .use("mobile")
                    .build());
        }

        // Email
        if (patient.getEmail() != null) {
            telecom.add(FhirPatientResource.ContactPoint.builder()
                    .system("email")
                    .value(patient.getEmail())
                    .use("home")
                    .build());
        }

        fhir.setTelecom(telecom);
    }

    /**
     * Add address
     */
    private void addAddress(FhirPatientResource fhir, Patient patient) {
        List<String> addressLines = new ArrayList<>();
        if (patient.getAddressLine1() != null) {
            addressLines.add(patient.getAddressLine1());
        }
        if (patient.getAddressLine2() != null) {
            addressLines.add(patient.getAddressLine2());
        }

        FhirPatientResource.Address address = FhirPatientResource.Address.builder()
                .use("home")
                .type("physical")
                .line(addressLines)
                .city(patient.getCity())
                .state(patient.getState())
                .postalCode(patient.getPincode())
                .country(patient.getCountry() != null ? patient.getCountry() : "India")
                .build();

        fhir.setAddress(List.of(address));
    }

    /**
     * Add emergency contact
     */
    private void addEmergencyContact(FhirPatientResource fhir, Patient patient) {
        if (patient.getEmergencyContactName() != null) {
            FhirPatientResource.Contact contact = FhirPatientResource.Contact.builder()
                    .relationship(List.of(FhirPatientResource.CodeableConcept.builder()
                            .coding(List.of(FhirPatientResource.Coding.builder()
                                    .system("http://terminology.hl7.org/CodeSystem/v2-0131")
                                    .code("C")
                                    .display("Emergency Contact")
                                    .build()))
                            .text(patient.getEmergencyContactRelation())
                            .build()))
                    .name(FhirPatientResource.HumanName.builder()
                            .text(patient.getEmergencyContactName())
                            .build())
                    .telecom(patient.getEmergencyContactPhone() != null ? 
                            List.of(FhirPatientResource.ContactPoint.builder()
                                    .system("phone")
                                    .value(patient.getEmergencyContactPhone())
                                    .build()) : null)
                    .build();

            fhir.setContact(List.of(contact));
        }
    }

    /**
     * Add FHIR extensions for ABDM and DPDP compliance
     */
    private void addExtensions(FhirPatientResource fhir, Patient patient) {
        List<FhirPatientResource.Extension> extensions = new ArrayList<>();

        // ABDM Consent
        extensions.add(FhirPatientResource.Extension.builder()
                .url("https://abdm.gov.in/consent")
                .valueBoolean(patient.getConsentForDataProcessing())
                .build());

        // DPDP Act Compliance
        extensions.add(FhirPatientResource.Extension.builder()
                .url("https://dpdp.gov.in/2023/consent-timestamp")
                .valueString(patient.getConsentTimestamp() != null ? 
                        patient.getConsentTimestamp().toString() : null)
                .build());

        // Data Sharing Consent (NHCX)
        extensions.add(FhirPatientResource.Extension.builder()
                .url("https://nhcx.ndhm.gov.in/data-sharing-consent")
                .valueBoolean(patient.getDataSharingConsent())
                .build());

        // Preferred Language
        if (patient.getCommunicationLanguage() != null) {
            extensions.add(FhirPatientResource.Extension.builder()
                    .url("http://hl7.org/fhir/StructureDefinition/patient-preferredLanguage")
                    .valueCode(patient.getCommunicationLanguage())
                    .build());
        }

        fhir.setExtension(extensions);
    }

    /**
     * Add meta information (security, version, tags)
     */
    private void addMeta(FhirPatientResource fhir, Patient patient) {
        List<FhirPatientResource.Coding> security = new ArrayList<>();

        // DPDP Consent Security Tag
        if (patient.getConsentForDataProcessing() != null && patient.getConsentForDataProcessing()) {
            security.add(FhirPatientResource.Coding.builder()
                    .system("DPDP-Consent")
                    .code("ConsentGranted")
                    .display("User approved data processing per DPDP 2025")
                    .build());
        }

        FhirPatientResource.Meta meta = FhirPatientResource.Meta.builder()
                .versionId(patient.getFhirResourceVersion() != null ? 
                        patient.getFhirResourceVersion().toString() : "1")
                .lastUpdated(patient.getFhirLastUpdated() != null ? 
                        patient.getFhirLastUpdated() : LocalDateTime.now())
                .security(security)
                .build();

        fhir.setMeta(meta);
    }

    /**
     * Map gender enum to FHIR gender code
     */
    private String mapGender(String gender) {
        if (gender == null) {
            return "unknown";
        }
        
        String upperGender = gender.toUpperCase();
        switch (upperGender) {
            case "MALE":
                return "male";
            case "FEMALE":
                return "female";
            case "OTHER":
                return "other";
            default:
                return "unknown";
        }
    }
}
