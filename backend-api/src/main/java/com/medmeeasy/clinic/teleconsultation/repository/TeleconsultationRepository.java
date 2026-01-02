package com.medmeeasy.clinic.teleconsultation.repository;

import com.medmeeasy.clinic.teleconsultation.entity.TeleconsultationSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TeleconsultationRepository extends JpaRepository<TeleconsultationSession, Long> {
}
