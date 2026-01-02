package com.medmeeasy.fhir.mapper;

import com.medmeeasy.fhir.entity.PatientEntity;
import org.springframework.stereotype.Component;

import java.time.format.DateTimeFormatter;
import java.util.*;

/**
 * Mapper to convert between PatientEntity and FHIR Patient resource
 */
@Component
public class FhirPatientMapper {
    
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE;
    private static final DateTimeFormatter DATETIME_FORMATTER = DateTimeFormatter.ISO_DATE_TIME;
    
    /**
     * Convert PatientEntity to FHIR Patient resource (Map representation)
     */
    public Map<String, Object> toFhirResource(PatientEntity entity) {
        Map<String, Object> patient = new LinkedHashMap<>();
        
        patient.put("resourceType", "Patient");
        patient.put("id", entity.getFhirId());
        
        // Identifier
        List<Map<String, Object>> identifiers = new ArrayList<>();
        if (entity.getMedicalRecordNumber() != null) {
            identifiers.add(createIdentifier("http://medmeeasy.com/mrn", entity.getMedicalRecordNumber()));
        }
        if (entity.getNationalId() != null) {
            identifiers.add(createIdentifier("http://medmeeasy.com/national-id", entity.getNationalId()));
        }
        patient.put("identifier", identifiers);
        
        // Name
        List<Map<String, Object>> names = new ArrayList<>();
        Map<String, Object> name = new LinkedHashMap<>();
        name.put("use", "official");
        name.put("family", entity.getFamilyName());
        name.put("given", List.of(entity.getGivenName()));
        if (entity.getPrefix() != null) {
            name.put("prefix", List.of(entity.getPrefix()));
        }
        names.add(name);
        patient.put("name", names);
        
        // Telecom
        List<Map<String, Object>> telecom = new ArrayList<>();
        if (entity.getPhoneNumber() != null) {
            telecom.add(createTelecom("phone", entity.getPhoneNumber()));
        }
        if (entity.getMobileNumber() != null) {
            telecom.add(createTelecom("phone", entity.getMobileNumber()));
        }
        if (entity.getEmail() != null) {
            telecom.add(createTelecom("email", entity.getEmail()));
        }
        patient.put("telecom", telecom);
        
        // Gender
        if (entity.getGender() != null) {
            patient.put("gender", entity.getGender().name().toLowerCase());
        }
        
        // Birth Date
        if (entity.getBirthDate() != null) {
            patient.put("birthDate", entity.getBirthDate().format(DATE_FORMATTER));
        }
        
        // Active
        patient.put("active", entity.getActive());
        
        // Address
        if (entity.getAddressLine1() != null) {
            List<Map<String, Object>> addresses = new ArrayList<>();
            Map<String, Object> address = new LinkedHashMap<>();
            address.put("use", "home");
            List<String> lines = new ArrayList<>();
            lines.add(entity.getAddressLine1());
            if (entity.getAddressLine2() != null) {
                lines.add(entity.getAddressLine2());
            }
            address.put("line", lines);
            address.put("city", entity.getCity());
            address.put("state", entity.getState());
            address.put("postalCode", entity.getPostalCode());
            address.put("country", entity.getCountry());
            addresses.add(address);
            patient.put("address", addresses);
        }
        
        // Marital Status
        if (entity.getMaritalStatus() != null) {
            Map<String, Object> maritalStatus = new LinkedHashMap<>();
            Map<String, String> coding = new LinkedHashMap<>();
            coding.put("system", "http://terminology.hl7.org/CodeSystem/v3-MaritalStatus");
            coding.put("code", entity.getMaritalStatus().name());
            coding.put("display", entity.getMaritalStatus().name());
            maritalStatus.put("coding", List.of(coding));
            patient.put("maritalStatus", maritalStatus);
        }
        
        // Meta
        Map<String, Object> meta = new LinkedHashMap<>();
        meta.put("versionId", String.valueOf(entity.getVersion()));
        if (entity.getUpdatedAt() != null) {
            meta.put("lastUpdated", entity.getUpdatedAt().format(DATETIME_FORMATTER));
        }
        patient.put("meta", meta);
        
        return patient;
    }
    
    /**
     * Convert FHIR Patient resource to PatientEntity
     */
    @SuppressWarnings("unchecked")
    public PatientEntity fromFhirResource(Map<String, Object> fhirPatient) {
        PatientEntity entity = new PatientEntity();
        
        // FHIR ID
        if (fhirPatient.containsKey("id")) {
            entity.setFhirId((String) fhirPatient.get("id"));
        }
        
        // Name
        if (fhirPatient.containsKey("name")) {
            List<Map<String, Object>> names = (List<Map<String, Object>>) fhirPatient.get("name");
            if (!names.isEmpty()) {
                Map<String, Object> name = names.get(0);
                entity.setFamilyName((String) name.get("family"));
                List<String> given = (List<String>) name.get("given");
                if (given != null && !given.isEmpty()) {
                    entity.setGivenName(given.get(0));
                }
                List<String> prefix = (List<String>) name.get("prefix");
                if (prefix != null && !prefix.isEmpty()) {
                    entity.setPrefix(prefix.get(0));
                }
            }
        }
        
        // Telecom
        if (fhirPatient.containsKey("telecom")) {
            List<Map<String, Object>> telecom = (List<Map<String, Object>>) fhirPatient.get("telecom");
            for (Map<String, Object> contact : telecom) {
                String system = (String) contact.get("system");
                String value = (String) contact.get("value");
                if ("phone".equals(system)) {
                    if (entity.getPhoneNumber() == null) {
                        entity.setPhoneNumber(value);
                    } else {
                        entity.setMobileNumber(value);
                    }
                } else if ("email".equals(system)) {
                    entity.setEmail(value);
                }
            }
        }
        
        // Gender
        if (fhirPatient.containsKey("gender")) {
            String gender = (String) fhirPatient.get("gender");
            entity.setGender(PatientEntity.Gender.valueOf(gender.toUpperCase()));
        }
        
        // Birth Date
        if (fhirPatient.containsKey("birthDate")) {
            String birthDate = (String) fhirPatient.get("birthDate");
            entity.setBirthDate(java.time.LocalDate.parse(birthDate));
        }
        
        // Active
        if (fhirPatient.containsKey("active")) {
            entity.setActive((Boolean) fhirPatient.get("active"));
        }
        
        // Address
        if (fhirPatient.containsKey("address")) {
            List<Map<String, Object>> addresses = (List<Map<String, Object>>) fhirPatient.get("address");
            if (!addresses.isEmpty()) {
                Map<String, Object> address = addresses.get(0);
                List<String> lines = (List<String>) address.get("line");
                if (lines != null && !lines.isEmpty()) {
                    entity.setAddressLine1(lines.get(0));
                    if (lines.size() > 1) {
                        entity.setAddressLine2(lines.get(1));
                    }
                }
                entity.setCity((String) address.get("city"));
                entity.setState((String) address.get("state"));
                entity.setPostalCode((String) address.get("postalCode"));
                entity.setCountry((String) address.get("country"));
            }
        }
        
        return entity;
    }
    
    /**
     * Create FHIR Bundle for search results
     */
    public Map<String, Object> createBundle(List<PatientEntity> patients, int total) {
        Map<String, Object> bundle = new LinkedHashMap<>();
        bundle.put("resourceType", "Bundle");
        bundle.put("type", "searchset");
        bundle.put("total", total);
        
        List<Map<String, Object>> entries = new ArrayList<>();
        for (PatientEntity patient : patients) {
            Map<String, Object> entry = new LinkedHashMap<>();
            entry.put("resource", toFhirResource(patient));
            entries.add(entry);
        }
        bundle.put("entry", entries);
        
        return bundle;
    }
    
    private Map<String, Object> createIdentifier(String system, String value) {
        Map<String, Object> identifier = new LinkedHashMap<>();
        identifier.put("system", system);
        identifier.put("value", value);
        return identifier;
    }
    
    private Map<String, Object> createTelecom(String system, String value) {
        Map<String, Object> telecom = new LinkedHashMap<>();
        telecom.put("system", system);
        telecom.put("value", value);
        return telecom;
    }
}
