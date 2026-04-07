// package com.medmeeasy.patientportal.controller;

// import com.medmeeasy.patientportal.dto.ApiResponse;
// import com.medmeeasy.patientportal.dto.JwtAuthenticationResponse;
// import com.medmeeasy.patientportal.dto.LoginRequest;
// import com.medmeeasy.patientportal.dto.TokenRefreshRequest;
// import com.medmeeasy.patientportal.model.entity.Patient;
// import com.medmeeasy.patientportal.service.AuthService;
// import jakarta.validation.Valid;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.HashMap;
// import java.util.Map;

// /**
//  * Authentication Controller
//  * Handles login, registration, and token management
//  */
// @RestController
// @RequestMapping("/auth")
// @CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
// public class AuthController {

//     @Autowired
//     private AuthService authService;

//     /**
//      * User login
//      * POST /api/auth/login
//      */
//     @PostMapping("/login")
//     public ResponseEntity<ApiResponse<JwtAuthenticationResponse>> login(
//             @Valid @RequestBody LoginRequest loginRequest) {
//         try {
//             JwtAuthenticationResponse response = authService.login(loginRequest);
//             return ResponseEntity.ok(
//                     ApiResponse.success("Login successful", response)
//             );
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body(ApiResponse.error("Invalid email or password", null));
//         }
//     }

//     /**
//      * Register new patient
//      * POST /api/auth/register
//      */
//     @PostMapping("/register")
//     public ResponseEntity<ApiResponse<JwtAuthenticationResponse>> register(
//             @Valid @RequestBody Map<String, Object> registrationData) {
//         try {
//             // Extract patient data
//             Patient patient = new Patient();
//             patient.setFirstName((String) registrationData.get("firstName"));
//             patient.setLastName((String) registrationData.get("lastName"));
//             patient.setEmail((String) registrationData.get("email"));
//             patient.setPhone((String) registrationData.get("phone"));
//             patient.setGender(com.medmeeasy.patientportal.model.enums.Gender.valueOf(
//                     (String) registrationData.get("gender")
//             ));
            
//             // Extract password
//             String password = (String) registrationData.get("password");

//             // Register and auto-login
//             JwtAuthenticationResponse response = authService.register(patient, password);

//             return ResponseEntity.status(HttpStatus.CREATED)
//                     .body(ApiResponse.success("Registration successful", response));
//         } catch (RuntimeException e) {
//             return ResponseEntity.status(HttpStatus.CONFLICT)
//                     .body(ApiResponse.error(e.getMessage(), null));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.BAD_REQUEST)
//                     .body(ApiResponse.error("Registration failed: " + e.getMessage(), null));
//         }
//     }

//     /**
//      * Refresh access token
//      * POST /api/auth/refresh
//      */
//     @PostMapping("/refresh")
//     public ResponseEntity<ApiResponse<JwtAuthenticationResponse>> refreshToken(
//             @Valid @RequestBody TokenRefreshRequest request) {
//         try {
//             JwtAuthenticationResponse response = authService.refreshToken(request.getRefreshToken());
//             return ResponseEntity.ok(
//                     ApiResponse.success("Token refreshed successfully", response)
//             );
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body(ApiResponse.error("Invalid refresh token", null));
//         }
//     }

//     /**
//      * Logout (client-side token removal recommended)
//      * POST /api/auth/logout
//      */
//     @PostMapping("/logout")
//     public ResponseEntity<ApiResponse<Map<String, String>>> logout() {
//         Map<String, String> result = new HashMap<>();
//         result.put("message", "Logout successful. Please remove tokens from client storage.");
//         return ResponseEntity.ok(
//                 ApiResponse.success("Logout successful", result)
//         );
//     }

//     /**
//      * Get current user info
//      * GET /api/auth/me
//      */
//     @GetMapping("/me")
//     public ResponseEntity<ApiResponse<Map<String, String>>> getCurrentUser() {
//         try {
//             String email = authService.getCurrentUserEmail();
//             if (email != null) {
//                 Map<String, String> userInfo = new HashMap<>();
//                 userInfo.put("email", email);
//                 return ResponseEntity.ok(
//                         ApiResponse.success("User info retrieved", userInfo)
//                 );
//             } else {
//                 return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                         .body(ApiResponse.error("Not authenticated", null));
//             }
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                     .body(ApiResponse.error("Error retrieving user info", null));
//         }
//     }

//     /**
//      * Change password
//      * POST /api/auth/change-password
//      */
//     @PostMapping("/change-password")
//     public ResponseEntity<ApiResponse<Map<String, String>>> changePassword(
//             @RequestBody Map<String, String> passwordData) {
//         try {
//             String email = authService.getCurrentUserEmail();
//             String oldPassword = passwordData.get("oldPassword");
//             String newPassword = passwordData.get("newPassword");

//             authService.changePassword(email, oldPassword, newPassword);

//             Map<String, String> result = new HashMap<>();
//             result.put("message", "Password changed successfully");
            
//             return ResponseEntity.ok(
//                     ApiResponse.success("Password changed successfully", result)
//             );
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.BAD_REQUEST)
//                     .body(ApiResponse.error("Password change failed: " + e.getMessage(), null));
//         }
//     }
// }
