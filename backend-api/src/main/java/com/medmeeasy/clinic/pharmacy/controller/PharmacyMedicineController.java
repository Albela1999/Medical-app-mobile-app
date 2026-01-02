package com.medmeeasy.clinic.pharmacy.controller;

import com.medmeeasy.clinic.pharmacy.entity.PharmacyMedicine;
import com.medmeeasy.clinic.pharmacy.service.PharmacyMedicineService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/clinic/pharmacy")   // ✅ MATCH FRONTEND URL EXACTLY
@RequiredArgsConstructor
public class PharmacyMedicineController {

    private final PharmacyMedicineService service;

    @GetMapping
    public Page<PharmacyMedicine> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "medicineName") String sort,
            @RequestParam(defaultValue = "asc") String direction
    ) {
        return service.getAllMedicines(page, size, sort, direction);
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        return service.getStats();
    }

    @GetMapping("/{id}")
    public PharmacyMedicine getOne(@PathVariable Long id) {
        return service.get(id);
    }

    @PostMapping
    public PharmacyMedicine add(@RequestBody PharmacyMedicine medicine) {
        return service.addMedicine(medicine);
    }

    @PutMapping("/{id}")
    public PharmacyMedicine update(
            @PathVariable Long id,
            @RequestBody PharmacyMedicine medicine
    ) {
        return service.update(id, medicine);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
