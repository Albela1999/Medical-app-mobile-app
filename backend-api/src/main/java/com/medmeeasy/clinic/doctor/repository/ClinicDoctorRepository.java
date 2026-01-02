// ClinicDoctorRepository.java
package com.medmeeasy.clinic.doctor.repository;

import com.medmeeasy.clinic.doctor.entity.ClinicDoctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ClinicDoctorRepository extends JpaRepository<ClinicDoctor, UUID> {
}
