package com.medmeeasy.diagnostic.equipment.repository;

import com.medmeeasy.diagnostic.equipment.entity.DiagnosticEquipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DiagnosticEquipmentRepository
        extends JpaRepository<DiagnosticEquipment, UUID> {
}
