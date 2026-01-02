package com.medmeeasy.referral.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateReferralStatusRequest {
    private String status; // VISITED / COMPLETED / CANCELLED
}
