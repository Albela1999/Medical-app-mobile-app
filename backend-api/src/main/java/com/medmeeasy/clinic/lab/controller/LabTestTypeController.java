package com.medmeeasy.clinic.lab.controller;

import com.medmeeasy.clinic.lab.entity.LabTestType;
import com.medmeeasy.clinic.lab.repository.LabTestTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clinic/lab")
@RequiredArgsConstructor
public class LabTestTypeController {

    private final LabTestTypeRepository repo;

    @GetMapping("/test-types")
    public List<LabTestType> getAllTestTypes() {
        return repo.findAll();
    }
}
