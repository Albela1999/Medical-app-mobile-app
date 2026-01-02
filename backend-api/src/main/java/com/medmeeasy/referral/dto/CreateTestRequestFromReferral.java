package com.medmeeasy.referral.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class CreateTestRequestFromReferral {

    private UUID referralId;
    private String testName;

    private String patientName;
    private String patientPhone;
}
