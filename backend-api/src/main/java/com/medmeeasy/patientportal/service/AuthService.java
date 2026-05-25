package com.medmeeasy.patientportal.service;

import com.medmeeasy.patientportal.dto.JwtAuthenticationResponse;
import com.medmeeasy.patientportal.dto.LoginRequest;
import com.medmeeasy.patientportal.model.entity.Patient;
import com.medmeeasy.patientportal.model.entity.PatientCredential;
import com.medmeeasy.patientportal.repository.PatientCredentialRepository;
import com.medmeeasy.patientportal.repository.PatientRepository;
import com.medmeeasy.patientportal.security.JwtTokenProvider;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private PatientCredentialRepository credentialRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ✅ LOGIN (FIXED — NO AuthenticationManager)
    @Transactional
    public JwtAuthenticationResponse login(LoginRequest loginRequest) {

        Patient patient = patientRepository
                .findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email"));

        PatientCredential credential = credentialRepository
                .findByUsername(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        // 🔐 Password check
        if (!passwordEncoder.matches(loginRequest.getPassword(), credential.getPasswordHash())) {
            throw new RuntimeException("Invalid password");
        }

        String accessToken = tokenProvider.generateTokenFromUsername(patient.getEmail());
        String refreshToken = tokenProvider.generateRefreshToken(patient.getEmail());

        return JwtAuthenticationResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .email(patient.getEmail())
                .patientId(patient.getPatientId().toString())
                .role("PATIENT")
                .build();
    }

    // ✅ REGISTER
    @Transactional
    public JwtAuthenticationResponse register(Patient patient, String password) {

        if (credentialRepository.existsByUsername(patient.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        Patient saved = patientRepository.save(patient);

        PatientCredential credential = PatientCredential.builder()
                .patient(saved)
                .username(saved.getEmail()) // use email as username
                .passwordHash(passwordEncoder.encode(password))
                .isActive(true)
                .build();

        credentialRepository.save(credential);

        return login(new LoginRequest(saved.getEmail(), password));
    }

    // ✅ REFRESH TOKEN
    public JwtAuthenticationResponse refreshToken(String refreshToken) {

        String email = tokenProvider.getUsernameFromToken(refreshToken);

        String newAccessToken = tokenProvider.generateTokenFromUsername(email);

        Patient patient = patientRepository
                .findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        return JwtAuthenticationResponse.builder()
                .accessToken(newAccessToken)
                .refreshToken(refreshToken)
                .email(patient.getEmail())
                .patientId(patient.getPatientId().toString())
                .role("PATIENT")
                .build();
    }

    // TEMP METHODS
    public String getCurrentUserEmail() {
        return "test@gmail.com";
    }

    public void changePassword(String email, String oldPassword, String newPassword) {
        // implement later
    }
}