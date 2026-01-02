package com.medmeeasy.clinic.teleconsultation.service;

import com.medmeeasy.clinic.teleconsultation.dto.TeleconsultationDTO;
import com.medmeeasy.clinic.teleconsultation.entity.TeleconsultationSession;
import com.medmeeasy.clinic.teleconsultation.repository.TeleconsultationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TeleconsultationService {

    private final TeleconsultationRepository repo;

    public List<TeleconsultationSession> getAll() {
        return repo.findAll();
    }

    public TeleconsultationSession get(Long id) {
        return repo.findById(id).orElseThrow();
    }

    public TeleconsultationSession create(TeleconsultationSession s) {
        return repo.save(s);
    }

    public TeleconsultationSession update(Long id, TeleconsultationSession s) {
        TeleconsultationSession exist = repo.findById(id).orElseThrow();
        s.setSessionId(id);
        return repo.save(s);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
