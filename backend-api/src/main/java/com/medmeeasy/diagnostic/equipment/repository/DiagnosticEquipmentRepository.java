package com.medmeeasy.diagnostic.equipment.repository;

import com.medmeeasy.diagnostic.equipment.entity.DiagnosticEquipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DiagnosticEquipmentRepository
        extends JpaRepository<DiagnosticEquipment, UUID> {
    List<DiagnosticEquipment> findByFacilityId(UUID facilityId);
    java.util.Optional<DiagnosticEquipment> findByEquipmentIdAndFacilityId(UUID id, UUID facilityId);
}
