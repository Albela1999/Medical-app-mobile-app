package com.medmeeasy.clinic.billing.repository;

import com.medmeeasy.clinic.billing.entity.ClinicBilling;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClinicBillingRepository extends JpaRepository<ClinicBilling, Integer> {
}
