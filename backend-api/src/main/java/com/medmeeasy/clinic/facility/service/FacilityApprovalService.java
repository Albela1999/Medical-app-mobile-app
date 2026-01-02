package com.medmeeasy.clinic.facility.service;

import com.medmeeasy.clinic.facility.dto.*;
import com.medmeeasy.clinic.facility.entity.ClinicFacility;

import java.util.List;

public interface FacilityApprovalService {

    List<ClinicFacility> getPendingFacilities();

    ClinicFacility getById(Integer id);

    ApproveResponseDto approve(Integer id, ApproveRequest req);

    ApproveResponseDto reject(Integer id, RejectRequestDto dto);
}
