package com.medmeeasy.clinic.pharmacy.service;

import com.medmeeasy.clinic.pharmacy.entity.PharmacyMedicine;
import com.medmeeasy.clinic.pharmacy.repository.PharmacyMedicineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class PharmacyMedicineService {

    private final PharmacyMedicineRepository repository;

    // ----------------------------------------------------------
    // GET ALL MEDICINES (Paged + Sorted)
    // ----------------------------------------------------------
    public Page<PharmacyMedicine> getAllMedicines(int page, int size, String sortBy, String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        PageRequest pageable = PageRequest.of(page, size, sort);

        return repository.findAll(pageable);
    }

    // ----------------------------------------------------------
    // ADD MEDICINE
    // ----------------------------------------------------------
    public PharmacyMedicine addMedicine(PharmacyMedicine m) {

        /*
         * =============================================================
         *  TEMPORARY FIX:
         *  ----------------
         *  clinic_id is REQUIRED (NOT NULL) in the database.
         *  But login-based clinic extraction is not built yet.
         *
         *  So for now, we assign a HARDCODED CLINIC UUID STRING.
         *
         *  IMPORTANT:
         *  Replace this later with:
         *
         *     UUID clinicUUID = userDetailsFromSecurityContext.getClinicId();
         *     m.setClinicId(clinicUUID.toString());
         *
         *  DO NOT KEEP THIS IN PRODUCTION.
         * =============================================================
         */
        m.setClinicId("11111111-1111-1111-1111-111111111111");


        // ----------------------------------------------------------
        // SET STATUS BASED ON STOCK + EXPIRY
        // ----------------------------------------------------------
        if (m.getExpiryDate() != null && m.getExpiryDate().isBefore(LocalDate.now())) {
            m.setStatus("Expired");
        } else if (m.getStock() <= m.getMinStock()) {
            m.setStatus("Low Stock");
        } else {
            m.setStatus("In Stock");
        }

        m.setCreatedAt(LocalDate.now());

        return repository.save(m);
    }

    // ----------------------------------------------------------
    // UPDATE MEDICINE
    // ----------------------------------------------------------
    public PharmacyMedicine update(Long id, PharmacyMedicine updated) {

        PharmacyMedicine m = repository.findById(id).orElseThrow();

        m.setMedicineName(updated.getMedicineName());
        m.setManufacturer(updated.getManufacturer());
        m.setStrength(updated.getStrength());
        m.setStock(updated.getStock());
        m.setMinStock(updated.getMinStock());
        m.setUnitPrice(updated.getUnitPrice());
        m.setExpiryDate(updated.getExpiryDate());

        // Recalculate status
        if (m.getExpiryDate() != null && m.getExpiryDate().isBefore(LocalDate.now())) {
            m.setStatus("Expired");
        } else if (m.getStock() <= m.getMinStock()) {
            m.setStatus("Low Stock");
        } else {
            m.setStatus("In Stock");
        }

        return repository.save(m);
    }

    // ----------------------------------------------------------
    // PHARMACY DASHBOARD STATS
    // ----------------------------------------------------------
    public Map<String, Object> getStats() {

        List<PharmacyMedicine> all = repository.findAll();

        long total = all.size();

        long lowStock = all.stream()
                .filter(m -> m.getStock() <= m.getMinStock())
                .count();

        long expiringSoon = all.stream()
                .filter(m -> m.getExpiryDate() != null &&
                        m.getExpiryDate().isBefore(LocalDate.now().plusDays(30)))
                .count();

        double inventoryValue = all.stream()
                .mapToDouble(m -> m.getUnitPrice() * m.getStock())
                .sum();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalMedicines", total);
        stats.put("lowStock", lowStock);
        stats.put("expiringSoon", expiringSoon);
        stats.put("inventoryValue", inventoryValue);

        return stats;
    }

    // ----------------------------------------------------------
    // DELETE
    // ----------------------------------------------------------
    public void delete(Long id) {
        repository.deleteById(id);
    }

    // ----------------------------------------------------------
    // GET ONE
    // ----------------------------------------------------------
    public PharmacyMedicine get(Long id) {
        return repository.findById(id).orElseThrow();
    }
}
