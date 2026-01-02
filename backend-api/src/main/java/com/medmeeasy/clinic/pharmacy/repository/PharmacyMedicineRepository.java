package com.medmeeasy.clinic.pharmacy.repository;

import com.medmeeasy.clinic.pharmacy.entity.PharmacyMedicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface PharmacyMedicineRepository 
    extends JpaRepository<PharmacyMedicine, Long>, JpaSpecificationExecutor<PharmacyMedicine> {
}
