package com.medmeeasy.clinic.facility.service;

import com.medmeeasy.clinic.facility.entity.ClinicFacility;

import java.util.List;

public interface FacilityService {

    ClinicFacility save(ClinicFacility facility);

    ClinicFacility update(Integer id, ClinicFacility facility);

    ClinicFacility getById(Integer id);

    List<ClinicFacility> getAll();
}
