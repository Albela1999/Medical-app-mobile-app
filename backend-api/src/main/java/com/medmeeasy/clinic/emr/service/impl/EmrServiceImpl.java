package com.medmeeasy.clinic.emr.service.impl;

import com.medmeeasy.clinic.emr.dto.EmrRequest;
import com.medmeeasy.clinic.emr.dto.EmrResponse;
import com.medmeeasy.clinic.emr.entity.EmrRecord;
import com.medmeeasy.clinic.emr.repository.EmrRepository;
import com.medmeeasy.clinic.emr.service.EmrService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EmrServiceImpl implements EmrService {

    private final EmrRepository repo;

    private EmrResponse map(EmrRecord r) {
        EmrResponse res = new EmrResponse();
        res.setId(r.getId());
        res.setPatientName(r.getPatientName());
        res.setDoctorName(r.getDoctorName());
        res.setVisitDate(r.getVisitDate());
        res.setChiefComplaint(r.getChiefComplaint());
        res.setDiagnosis(r.getDiagnosis());
        res.setTreatment(r.getTreatment());
        res.setFollowUp(r.getFollowUp());

        // Vitals
        res.setPulse(r.getPulse());
        res.setBpSystolic(r.getBpSystolic());
        res.setBpDiastolic(r.getBpDiastolic());
        res.setTemperature(r.getTemperature());
        res.setOxygenSaturation(r.getOxygenSaturation());

        res.setTreatedAt(r.getTreatedAt());
        res.setUpdatedAt(r.getUpdatedAt());
        return res;
    }

    @Override
    public EmrResponse create(EmrRequest req) {
        EmrRecord r = new EmrRecord();
        r.setPatientName(req.getPatientName());
        r.setDoctorName(req.getDoctorName());
        r.setVisitDate(req.getVisitDate());
        r.setChiefComplaint(req.getChiefComplaint());
        r.setDiagnosis(req.getDiagnosis());
        r.setTreatment(req.getTreatment());
        r.setFollowUp(req.getFollowUp());

        // vitals
        r.setPulse(req.getPulse());
        r.setBpSystolic(req.getBpSystolic());
        r.setBpDiastolic(req.getBpDiastolic());
        r.setTemperature(req.getTemperature());
        r.setOxygenSaturation(req.getOxygenSaturation());

        return map(repo.save(r));
    }

    @Override
    public List<EmrResponse> getAll() {
        return repo.findAll().stream().map(this::map).toList();
    }

    @Override
    public EmrResponse getById(UUID id) {
        return repo.findById(id)
                .map(this::map)
                .orElseThrow(() -> new RuntimeException("EMR not found"));
    }

    @Override
    public EmrResponse update(UUID id, EmrRequest req) {
        EmrRecord r = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("EMR not found"));

        r.setPatientName(req.getPatientName());
        r.setDoctorName(req.getDoctorName());
        r.setVisitDate(req.getVisitDate());
        r.setChiefComplaint(req.getChiefComplaint());
        r.setDiagnosis(req.getDiagnosis());
        r.setTreatment(req.getTreatment());
        r.setFollowUp(req.getFollowUp());

        // vitals
        r.setPulse(req.getPulse());
        r.setBpSystolic(req.getBpSystolic());
        r.setBpDiastolic(req.getBpDiastolic());
        r.setTemperature(req.getTemperature());
        r.setOxygenSaturation(req.getOxygenSaturation());

        r.setUpdatedAt(java.time.LocalDateTime.now());

        return map(repo.save(r));
    }

    @Override
    public void delete(UUID id) {
        repo.deleteById(id);
    }
}
