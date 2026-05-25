package com.medmeeasy.clinic.doctor.repository;

import com.medmeeasy.clinic.doctor.entity.ClinicDoctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ClinicDoctorRepository extends JpaRepository<ClinicDoctor, UUID> {

    // 🔥 Get all active doctors (for mobile app)
    List<ClinicDoctor> findByIsActiveTrue();
}