package com.medmeeasy.clinic.teleconsultation.controller;

import com.medmeeasy.clinic.teleconsultation.entity.TeleconsultationSession;
import com.medmeeasy.clinic.teleconsultation.service.TeleconsultationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clinic/teleconsultation")
@RequiredArgsConstructor
public class TeleconsultationController {

    private final TeleconsultationService service;

    @GetMapping
    public List<TeleconsultationSession> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public TeleconsultationSession get(@PathVariable Long id) {
        return service.get(id);
    }

    @PostMapping
    public TeleconsultationSession create(@RequestBody TeleconsultationSession session) {
        return service.create(session);
    }

    @PutMapping("/{id}")
    public TeleconsultationSession update(
            @PathVariable Long id,
            @RequestBody TeleconsultationSession session) {
        return service.update(id, session);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
