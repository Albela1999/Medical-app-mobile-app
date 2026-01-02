package com.medmeeasy.clinic.appointment.service.impl;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;
import com.medmeeasy.clinic.appointment.entity.ClinicAppointment;
import com.medmeeasy.clinic.appointment.repository.ClinicAppointmentRepository;
import com.medmeeasy.clinic.appointment.service.ClinicAppointmentService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClinicAppointmentServiceImpl implements ClinicAppointmentService {

    private final ClinicAppointmentRepository repo;

    @Override
    public ClinicAppointmentResponse createAppointment(ClinicAppointmentRequest req) {

        // Parse date/time safely
        LocalDate date = LocalDate.parse(req.getAppointmentDate());
        LocalTime time = LocalTime.parse(req.getAppointmentTime());

        ClinicAppointment appointment = ClinicAppointment.builder()
                .clinicId(req.getClinicId())
                .patientId(req.getPatientId())
                .doctorId(req.getDoctorId())
                .appointmentDate(date)
                .appointmentTime(time)
                .appointmentStatus(req.getAppointmentStatus() != null ? req.getAppointmentStatus() : "PENDING")
                .department(req.getDepartment())
                .slot(req.getSlot())
                .paymentMode(req.getPaymentMode())
                .fees(req.getFees())
                .build();

        ClinicAppointment saved = repo.save(appointment);
        return mapToResponse(saved);
    }

    @Override
    public ClinicAppointmentResponse updateAppointment(UUID id, ClinicAppointmentRequest req) {
        ClinicAppointment app = repo.findById(id).orElseThrow();

        app.setPatientId(req.getPatientId());
        app.setDoctorId(req.getDoctorId());
        app.setAppointmentDate(LocalDate.parse(req.getAppointmentDate()));
        app.setAppointmentTime(LocalTime.parse(req.getAppointmentTime()));
        app.setAppointmentStatus(req.getAppointmentStatus());
        app.setDepartment(req.getDepartment());
        app.setSlot(req.getSlot());
        app.setPaymentMode(req.getPaymentMode());
        app.setFees(req.getFees());

        return mapToResponse(repo.save(app));
    }

    @Override
    public ClinicAppointmentResponse getAppointment(UUID id) {
        return repo.findById(id)
                .map(this::mapToResponse)
                .orElseThrow();
    }

    @Override
    public List<ClinicAppointmentResponse> getAppointmentsByClinic(String clinicId) {
        if (clinicId == null || clinicId.isBlank()) {
            return getAllAppointments();
        }
        return repo.findByClinicId(clinicId).stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public List<ClinicAppointmentResponse> getAllAppointments() {
        return repo.findAll().stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public void deleteAppointment(UUID appointmentId) {
        repo.deleteById(appointmentId);
    }

    private ClinicAppointmentResponse mapToResponse(ClinicAppointment a) {
        return ClinicAppointmentResponse.builder()
                .appointmentId(a.getAppointmentId())
                .clinicId(a.getClinicId())
                .patientId(a.getPatientId())
                .doctorId(a.getDoctorId())
                .appointmentDate(a.getAppointmentDate())
                .appointmentTime(a.getAppointmentTime())
                .appointmentStatus(a.getAppointmentStatus())
                .department(a.getDepartment())
                .slot(a.getSlot())
                .paymentMode(a.getPaymentMode())
                .fees(a.getFees())
                .build();
    }
}
