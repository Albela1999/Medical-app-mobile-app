package com.medmeeasy.patientportal.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class JwtAuthenticationResponse {

    private String accessToken;
    private String refreshToken;
    private String email;
    private String patientId;
    private String role;
}