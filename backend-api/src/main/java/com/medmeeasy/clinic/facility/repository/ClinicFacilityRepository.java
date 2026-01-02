package com.medmeeasy.clinic.facility.repository;

import com.medmeeasy.clinic.facility.entity.ClinicFacility;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClinicFacilityRepository extends JpaRepository<ClinicFacility, Integer> {

    List<ClinicFacility> findByVerifiedFalse();

    java.util.Optional<ClinicFacility> findByEmail(String email);
}
