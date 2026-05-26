package com.medmeeasy.patientportal.controller;

import com.medmeeasy.patientportal.dto.ApiResponse;
import com.medmeeasy.patientportal.dto.JwtAuthenticationResponse;
import com.medmeeasy.patientportal.dto.LoginRequest;
import com.medmeeasy.patientportal.dto.TokenRefreshRequest;
import com.medmeeasy.patientportal.model.entity.Facility;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.repository.FacilityRepository;
import com.medmeeasy.patientportal.security.JwtTokenProvider;
import com.medmeeasy.patientportal.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private FacilityRepository facilityRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<JwtAuthenticationResponse>> login(
            @Valid @RequestBody LoginRequest loginRequest) {
        try {
            JwtAuthenticationResponse response = authService.login(loginRequest);
            return ResponseEntity.ok(
                    ApiResponse.success("Login successful", response)
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("Invalid email or password")); // ✅ FIXED
        }
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<JwtAuthenticationResponse>> register(
            @Valid @RequestBody Map<String, Object> registrationData) {
        try {
            Patient patient = new Patient();
            patient.setFirstName((String) registrationData.get("firstName"));
            patient.setLastName((String) registrationData.get("lastName"));
            patient.setEmail((String) registrationData.get("email"));
            patient.setPhone((String) registrationData.get("phone"));
            patient.setGender(com.medmeeasy.patientportal.model.enums.Gender.valueOf(
                    (String) registrationData.get("gender")
            ));

            String password = (String) registrationData.get("password");

            JwtAuthenticationResponse response = authService.register(patient, password);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Registration successful", response));

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(ApiResponse.error(e.getMessage())); // ✅ FIXED
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error("Registration failed: " + e.getMessage())); // ✅ FIXED
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<JwtAuthenticationResponse>> refreshToken(
            @Valid @RequestBody TokenRefreshRequest request) {
        try {
            JwtAuthenticationResponse response = authService.refreshToken(request.getRefreshToken());
            return ResponseEntity.ok(
                    ApiResponse.success("Token refreshed successfully", response)
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("Invalid refresh token")); // ✅ FIXED
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Map<String, String>>> logout() {
        Map<String, String> result = new HashMap<>();
        result.put("message", "Logout successful. Please remove tokens from client storage.");
        return ResponseEntity.ok(
                ApiResponse.success("Logout successful", result)
        );
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<Map<String, String>>> getCurrentUser() {
        try {
            String email = authService.getCurrentUserEmail();

            if (email != null) {
                Map<String, String> userInfo = new HashMap<>();
                userInfo.put("email", email);

                return ResponseEntity.ok(
                        ApiResponse.success("User info retrieved", userInfo)
                );
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(ApiResponse.error("Not authenticated")); // ✅ FIXED
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Error retrieving user info")); // ✅ FIXED
        }
    }

    @PostMapping("/change-password")
    public ResponseEntity<ApiResponse<Map<String, String>>> changePassword(
            @RequestBody Map<String, String> passwordData) {
        try {
            String email = authService.getCurrentUserEmail();

            String oldPassword = passwordData.get("oldPassword");
            String newPassword = passwordData.get("newPassword");

            authService.changePassword(email, oldPassword, newPassword);

            Map<String, String> result = new HashMap<>();
            result.put("message", "Password changed successfully");

            return ResponseEntity.ok(
                    ApiResponse.success("Password changed successfully", result)
            );

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error("Password change failed: " + e.getMessage())); // ✅ FIXED
        }
    }

    // ✅ FACILITY LOGIN — used by management-app
    @PostMapping("/facility-login")
    public ResponseEntity<?> facilityLogin(@RequestBody LoginRequest request) {
        try {
            Facility facility = facilityRepository
                    .findByEmailAndIsActiveTrue(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("Invalid credentials"));

            // Support both plain-text (legacy) and BCrypt passwords
            String stored = facility.getPassword();
            boolean passwordValid = stored != null && (
                stored.equals(request.getPassword()) ||
                passwordEncoder.matches(request.getPassword(), stored)
            );
            if (!passwordValid) {
                throw new RuntimeException("Invalid credentials");
            }

            String token = tokenProvider.generateTokenFromUsername(facility.getEmail());

            String role = switch (facility.getFacilityType().name().toUpperCase()) {
                case "HOSPITAL" -> "HOSPITAL_ADMIN";
                case "DIAGNOSTIC_CENTER" -> "DIAGNOSTIC_CENTER";
                case "DOCTOR" -> "DOCTOR";
                default -> "CLINIC_ADMIN";
            };

            Map<String, Object> user = new HashMap<>();
            user.put("id", facility.getFacilityId());
            user.put("facility_id", facility.getFacilityId());
            user.put("name", facility.getFacilityName());
            user.put("facility_name", facility.getFacilityName());
            user.put("email", facility.getEmail());
            user.put("role", role);
            user.put("facility_type", facility.getFacilityType().name());
            user.put("city", facility.getCity());
            user.put("state", facility.getState());
            user.put("phone", facility.getPhone());
            user.put("is_verified", facility.getIsVerified());

            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("user", user);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid credentials");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }
}