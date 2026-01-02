package com.medmeeasy.patientportal.model.dto.fhir;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * FHIR R4 Patient Resource DTO
 * 
 * Compliant with HL7 FHIR R4 Patient Resource specification.
 * Used for ABDM integration and healthcare data interoperability.
 * 
 * Reference: http://hl7.org/fhir/R4/patient.html
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FhirPatientResource {

    @JsonProperty("resourceType")
    private String resourceType = "Patient";

    @JsonProperty("id")
    private String id; // FHIR Patient ID

    @JsonProperty("identifier")
    @Builder.Default
    private List<Identifier> identifier = new ArrayList<>();

    @JsonProperty("active")
    private Boolean active;

    @JsonProperty("name")
    @Builder.Default
    private List<HumanName> name = new ArrayList<>();

    @JsonProperty("telecom")
    @Builder.Default
    private List<ContactPoint> telecom = new ArrayList<>();

    @JsonProperty("gender")
    private String gender; // male, female, other, unknown

    @JsonProperty("birthDate")
    private LocalDate birthDate;

    @JsonProperty("address")
    @Builder.Default
    private List<Address> address = new ArrayList<>();

    @JsonProperty("contact")
    @Builder.Default
    private List<Contact> contact = new ArrayList<>();

    @JsonProperty("managingOrganization")
    private Reference managingOrganization;

    @JsonProperty("extension")
    @Builder.Default
    private List<Extension> extension = new ArrayList<>();

    @JsonProperty("meta")
    private Meta meta;

    // Nested Classes for FHIR Structure

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Identifier {
        @JsonProperty("system")
        private String system; // e.g., "https://healthid.ndhm.gov.in"

        @JsonProperty("value")
        private String value; // e.g., ABHA Number

        @JsonProperty("use")
        private String use; // official, temp, secondary

        @JsonProperty("type")
        private CodeableConcept type;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class HumanName {
        @JsonProperty("use")
        private String use; // official, temp, nickname, anonymous

        @JsonProperty("family")
        private String family; // Last name

        @JsonProperty("given")
        @Builder.Default
        private List<String> given = new ArrayList<>(); // First name(s)

        @JsonProperty("text")
        private String text; // Full name as text
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ContactPoint {
        @JsonProperty("system")
        private String system; // phone, email, fax

        @JsonProperty("value")
        private String value; // Actual phone/email

        @JsonProperty("use")
        private String use; // home, work, temp, mobile
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Address {
        @JsonProperty("use")
        private String use; // home, work, temp

        @JsonProperty("type")
        private String type; // postal, physical, both

        @JsonProperty("line")
        @Builder.Default
        private List<String> line = new ArrayList<>();

        @JsonProperty("city")
        private String city;

        @JsonProperty("state")
        private String state;

        @JsonProperty("postalCode")
        private String postalCode;

        @JsonProperty("country")
        private String country;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Contact {
        @JsonProperty("relationship")
        @Builder.Default
        private List<CodeableConcept> relationship = new ArrayList<>();

        @JsonProperty("name")
        private HumanName name;

        @JsonProperty("telecom")
        @Builder.Default
        private List<ContactPoint> telecom = new ArrayList<>();
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Reference {
        @JsonProperty("reference")
        private String reference; // e.g., "Organization/HFR-11209"

        @JsonProperty("display")
        private String display; // Human-readable name
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Extension {
        @JsonProperty("url")
        private String url; // Extension URL

        @JsonProperty("valueBoolean")
        private Boolean valueBoolean;

        @JsonProperty("valueString")
        private String valueString;

        @JsonProperty("valueCode")
        private String valueCode;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Meta {
        @JsonProperty("versionId")
        private String versionId;

        @JsonProperty("lastUpdated")
        private LocalDateTime lastUpdated;

        @JsonProperty("security")
        @Builder.Default
        private List<Coding> security = new ArrayList<>();

        @JsonProperty("tag")
        @Builder.Default
        private List<Coding> tag = new ArrayList<>();
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CodeableConcept {
        @JsonProperty("coding")
        @Builder.Default
        private List<Coding> coding = new ArrayList<>();

        @JsonProperty("text")
        private String text;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Coding {
        @JsonProperty("system")
        private String system; // Code system URL

        @JsonProperty("code")
        private String code;

        @JsonProperty("display")
        private String display;
    }
}
