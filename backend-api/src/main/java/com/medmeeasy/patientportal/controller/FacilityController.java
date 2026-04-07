package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.model.entity.Facility;
import com.medmeeasy.patientportal.repository.FacilityRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * REST Controller for Facility-related operations
 * Handles facility search, nearby facility discovery, and facility information retrieval
 */
@Slf4j
@RestController
@RequestMapping("/api/v1/facilities")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class FacilityController {

    private final FacilityRepository facilityRepository;

    /**
     * Get all facilities
     * @return List of all registered facilities
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllFacilities() {
        try {
            List<Facility> facilities = facilityRepository.findAll();
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", facilities);
            response.put("count", facilities.size());
            
            log.info("Retrieved {} facilities", facilities.size());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error retrieving facilities", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error retrieving facilities: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get nearby facilities within specified radius
     * @param latitude User's current latitude
     * @param longitude User's current longitude
     * @param radiusMeters Search radius in meters (default: 5000m = 5km)
     * @return List of facilities within the specified radius, ordered by distance
     */
    @GetMapping("/nearby")
    public ResponseEntity<Map<String, Object>> getNearbyFacilities(
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude,
            @RequestParam(defaultValue = "5000") int radiusMeters) {
        
        try {
            log.info("Searching for facilities within {}m of location ({}, {})", 
                    radiusMeters, latitude, longitude);
            
            List<Facility> nearbyFacilities = facilityRepository.findNearbyFacilities(
                    latitude, longitude, radiusMeters);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", nearbyFacilities);
            response.put("count", nearbyFacilities.size());
            response.put("radius", radiusMeters);
            response.put("radiusKm", radiusMeters / 1000.0);
            response.put("userLocation", Map.of(
                    "latitude", latitude,
                    "longitude", longitude
            ));
            
            log.info("Found {} facilities within {} meters", nearbyFacilities.size(), radiusMeters);
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error finding nearby facilities", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error finding nearby facilities: " + e.getMessage());
            errorResponse.put("data", List.of());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get facility by ID
     * @param facilityId The facility ID
     * @return Facility details
     */
    @GetMapping("/{facilityId}")
    public ResponseEntity<Map<String, Object>> getFacilityById(@PathVariable UUID facilityId) {
        try {
            return facilityRepository.findById(facilityId)
                    .map(facility -> {
                        Map<String, Object> response = new HashMap<>();
                        response.put("success", true);
                        response.put("data", facility);
                        return ResponseEntity.ok(response);
                    })
                    .orElseGet(() -> {
                        Map<String, Object> errorResponse = new HashMap<>();
                        errorResponse.put("success", false);
                        errorResponse.put("message", "Facility not found with ID: " + facilityId);
                        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
                    });
        } catch (Exception e) {
            log.error("Error retrieving facility by ID", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error retrieving facility: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Search facilities by type
     * @param type Facility type (HOSPITAL, CLINIC, DIAGNOSTIC_CENTER)
     * @return List of facilities matching the type
     */
    @GetMapping("/type/{type}")
    public ResponseEntity<Map<String, Object>> getFacilitiesByType(@PathVariable String type) {
        try {
            List<Facility> facilities = facilityRepository.findByFacilityType(type.toUpperCase());
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", facilities);
            response.put("count", facilities.size());
            response.put("type", type);
            
            log.info("Found {} facilities of type {}", facilities.size(), type);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error searching facilities by type", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error searching facilities: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Search facilities by city
     * @param city City name
     * @return List of facilities in the specified city
     */
    @GetMapping("/city/{city}")
    public ResponseEntity<Map<String, Object>> getFacilitiesByCity(@PathVariable String city) {
        try {
            List<Facility> facilities = facilityRepository.findByCity(city);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", facilities);
            response.put("count", facilities.size());
            response.put("city", city);
            
            log.info("Found {} facilities in {}", facilities.size(), city);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error searching facilities by city", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error searching facilities: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    /**
     * Register a new facility
     * @param facilityData Facility registration data
     * @return Registration result
     */
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerFacility(@RequestBody Map<String, Object> facilityData) {
        try {
            log.info("Registering new facility: {}", facilityData.get("facilityName"));
            log.debug("Received facility data keys: {}", facilityData.keySet());
            
            Facility facility = new Facility();
            
            // Basic Information - with null checks
            if (facilityData.get("facilityName") != null) {
                facility.setFacilityName((String) facilityData.get("facilityName"));
            }
            
            // Convert facility type string to enum - with validation
            if (facilityData.get("facilityType") != null) {
                String facilityTypeStr = (String) facilityData.get("facilityType");
                try {
                    facility.setFacilityType(com.medmeeasy.patientportal.model.enums.FacilityType.valueOf(facilityTypeStr.toUpperCase()));
                } catch (IllegalArgumentException e) {
                    log.error("Invalid facility type: {}", facilityTypeStr);
                    Map<String, Object> errorResponse = new HashMap<>();
                    errorResponse.put("success", false);
                    errorResponse.put("message", "Invalid facility type: " + facilityTypeStr + ". Must be HOSPITAL, CLINIC, or DIAGNOSTIC_CENTER");
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
                }
            }
            
            // Contact Information
            if (facilityData.get("email") != null) {
                facility.setEmail((String) facilityData.get("email"));
            }
            if (facilityData.get("phone") != null) {
                facility.setPhone((String) facilityData.get("phone"));
            }
            
            // Address Information
            if (facilityData.get("addressLine1") != null) {
                facility.setAddressLine1((String) facilityData.get("addressLine1"));
            }
            if (facilityData.get("addressLine2") != null && !((String) facilityData.get("addressLine2")).isEmpty()) {
                facility.setAddressLine2((String) facilityData.get("addressLine2"));
            }
            if (facilityData.get("city") != null) {
                facility.setCity((String) facilityData.get("city"));
            }
            if (facilityData.get("state") != null) {
                facility.setState((String) facilityData.get("state"));
            }
            
            // Handle both 'pincode' and 'postalCode'
            String postalCode = (String) facilityData.get("postalCode");
            if (postalCode == null || postalCode.isEmpty()) {
                postalCode = (String) facilityData.get("pincode");
            }
            if (postalCode != null && !postalCode.isEmpty()) {
                facility.setPostalCode(postalCode);
            }
            
            // Set default country
            facility.setCountry("India");
            
            // Geolocation - critical for nearby search
            if (facilityData.get("latitude") != null) {
                Object latObj = facilityData.get("latitude");
                if (latObj instanceof Number) {
                    facility.setLatitude(new BigDecimal(latObj.toString()));
                } else if (latObj instanceof String && !((String) latObj).isEmpty()) {
                    facility.setLatitude(new BigDecimal((String) latObj));
                }
            }
            if (facilityData.get("longitude") != null) {
                Object lngObj = facilityData.get("longitude");
                if (lngObj instanceof Number) {
                    facility.setLongitude(new BigDecimal(lngObj.toString()));
                } else if (lngObj instanceof String && !((String) lngObj).isEmpty()) {
                    facility.setLongitude(new BigDecimal((String) lngObj));
                }
            }
            if (facilityData.get("geocode") != null && !((String) facilityData.get("geocode")).isEmpty()) {
                facility.setGeocode((String) facilityData.get("geocode"));
            }
            
            // Operating Hours - with proper time parsing
            try {
                if (facilityData.get("operatingHoursStart") != null) {
                    String startTime = (String) facilityData.get("operatingHoursStart");
                    if (!startTime.isEmpty()) {
                        facility.setOperatingHoursStart(LocalTime.parse(startTime));
                    }
                }
                if (facilityData.get("operatingHoursEnd") != null) {
                    String endTime = (String) facilityData.get("operatingHoursEnd");
                    if (!endTime.isEmpty()) {
                        facility.setOperatingHoursEnd(LocalTime.parse(endTime));
                    }
                }
            } catch (Exception e) {
                log.warn("Error parsing operating hours, using defaults", e);
            }
            
            // Emergency Services
            if (facilityData.get("emergencyServices") != null) {
                facility.setEmergencyServices((Boolean) facilityData.get("emergencyServices"));
            } else {
                facility.setEmergencyServices(false);
            }
            
            // Status flags
            facility.setIsActive(true);
            facility.setIsVerified(false); // Will be verified by admin
            
            // Validate required fields before saving
            if (facility.getFacilityName() == null || facility.getFacilityName().isEmpty()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Facility name is required");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
            }
            
            if (facility.getFacilityType() == null) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Facility type is required");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
            }
            
            // Save to database
            Facility savedFacility = facilityRepository.save(facility);
            
            // Build success response
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Facility registered successfully");
            response.put("facilityId", savedFacility.getFacilityId());
            response.put("data", savedFacility);
            
            log.info("✅ Successfully registered facility: {} (ID: {})", 
                    savedFacility.getFacilityName(), savedFacility.getFacilityId());
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (Exception e) {
            log.error("❌ Error registering facility: {}", e.getMessage(), e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Registration failed: " + e.getMessage());
            errorResponse.put("error", e.getClass().getSimpleName());
            
            // Add stack trace in debug mode
            if (log.isDebugEnabled()) {
                errorResponse.put("stackTrace", e.getStackTrace()[0].toString());
            }
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get all pending facilities for admin approval
     */
    @GetMapping("/pending")
    public ResponseEntity<?> getPendingFacilities() {
        try {
            log.info("Fetching pending facilities for verification");
            
            List<Facility> pendingFacilities = facilityRepository.findByIsVerified(false);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("count", pendingFacilities.size());
            response.put("facilities", pendingFacilities);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching pending facilities", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Failed to fetch pending facilities: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Verify/Approve a facility
     */
    @PutMapping("/{facilityId}/verify")
    public ResponseEntity<?> verifyFacility(@PathVariable UUID facilityId) {
        try {
            log.info("Verifying facility ID: {}", facilityId);
            
            Facility facility = facilityRepository.findById(facilityId)
                    .orElseThrow(() -> new RuntimeException("Facility not found with ID: " + facilityId));
            
            facility.setIsVerified(true);
            facility.setUpdatedAt(java.time.LocalDateTime.now());
            
            Facility savedFacility = facilityRepository.save(facility);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Facility verified successfully");
            response.put("facilityId", savedFacility.getFacilityId());
            response.put("facilityName", savedFacility.getFacilityName());
            response.put("isVerified", savedFacility.getIsVerified());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error verifying facility", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Verification failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Reject a facility
     */
    @DeleteMapping("/{facilityId}/reject")
    public ResponseEntity<?> rejectFacility(@PathVariable UUID facilityId) {
        try {
            log.info("Rejecting facility ID: {}", facilityId);
            
            Facility facility = facilityRepository.findById(facilityId)
                    .orElseThrow(() -> new RuntimeException("Facility not found with ID: " + facilityId));
            
            facilityRepository.delete(facility);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Facility rejected and removed");
            response.put("facilityId", facilityId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error rejecting facility", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Rejection failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}
