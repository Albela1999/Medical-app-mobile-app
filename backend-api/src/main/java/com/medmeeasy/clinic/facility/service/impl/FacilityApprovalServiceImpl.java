package com.medmeeasy.clinic.facility.service.impl;

import com.medmeeasy.clinic.facility.dto.ApproveRequest;
import com.medmeeasy.clinic.facility.dto.ApproveResponseDto;
import com.medmeeasy.clinic.facility.dto.RejectRequestDto;
import com.medmeeasy.clinic.facility.entity.ClinicFacility;
import com.medmeeasy.clinic.facility.exception.ResourceNotFoundException;
import com.medmeeasy.clinic.facility.repository.ClinicFacilityRepository;
import com.medmeeasy.clinic.facility.service.FacilityApprovalService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FacilityApprovalServiceImpl implements FacilityApprovalService {

    private final ClinicFacilityRepository repository;

    @Override
    public List<ClinicFacility> getPendingFacilities() {
        return repository.findByVerifiedFalse();
    }

    @Override
    public ClinicFacility getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Facility not found: " + id));
    }

    @Override
    @Transactional
    public ApproveResponseDto approve(Integer id, ApproveRequest req) {

        ClinicFacility f = getById(id);

        f.setVerified(true);
        f.setActive(true);
        f.setRejectionReason(null);

        ClinicFacility updated = repository.save(f);

        return ApproveResponseDto.builder()
                .id(updated.getId())
                .facilityName(updated.getFacilityName())
                .verified(updated.getVerified())
                .active(updated.getActive())
                .build();
    }

    @Override
    @Transactional
    public ApproveResponseDto reject(Integer id, RejectRequestDto dto) {

        ClinicFacility f = getById(id);

        f.setVerified(false);
        f.setActive(false);
        f.setRejectionReason(dto.getReason());

        ClinicFacility updated = repository.save(f);

        return ApproveResponseDto.builder()
                .id(updated.getId())
                .facilityName(updated.getFacilityName())
                .verified(updated.getVerified())
                .active(updated.getActive())
                .build();
    }
}
