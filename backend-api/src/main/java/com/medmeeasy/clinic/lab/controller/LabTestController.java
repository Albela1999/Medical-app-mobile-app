package com.medmeeasy.clinic.lab.controller;

import com.medmeeasy.clinic.lab.dto.CreateLabTestRequest;
import com.medmeeasy.clinic.lab.dto.UpdateLabTestRequest;
import com.medmeeasy.clinic.lab.dto.LabTestResponse;
import com.medmeeasy.clinic.lab.service.LabTestService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clinic/lab")
@RequiredArgsConstructor
public class LabTestController {

    private final LabTestService service;

    @GetMapping("/tests")
    public List<LabTestResponse> getAllTests() {
        return service.getAll();
    }

    @GetMapping("/tests/{id}")
    public LabTestResponse getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping("/tests")
    public LabTestResponse create(
            @RequestBody CreateLabTestRequest request
    ) {
        return service.create(request);
    }

    @PutMapping("/tests/{id}")
    public LabTestResponse update(
            @PathVariable String id,
            @RequestBody UpdateLabTestRequest request
    ) {
        return service.update(id, request);
    }

    @DeleteMapping("/tests/{id}")
    public void delete(@PathVariable String id) {
        service.delete(id);
    }
}
