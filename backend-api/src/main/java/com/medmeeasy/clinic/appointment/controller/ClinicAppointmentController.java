package com.medmeeasy.clinic.appointment.controller;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;
import com.medmeeasy.clinic.appointment.service.ClinicAppointmentService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/clinic/appointments")
@RequiredArgsConstructor
public class ClinicAppointmentController {

    private final ClinicAppointmentService service;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ClinicAppointmentResponse createAppointment(@RequestBody ClinicAppointmentRequest request) {
        return service.createAppointment(request);
    }

    @GetMapping(value = "/{appointmentId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ClinicAppointmentResponse getById(@PathVariable UUID appointmentId) {
        return service.getAppointment(appointmentId);
    }

    @GetMapping(value = "/all", produces = MediaType.APPLICATION_JSON_VALUE)
    public List<ClinicAppointmentResponse> getAll() {
        return service.getAllAppointments();
    }

    @GetMapping(value = "/clinic/{clinicId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public List<ClinicAppointmentResponse> getByClinic(@PathVariable String clinicId) {
        return service.getAppointmentsByClinic(clinicId);
    }

    @PutMapping(value = "/{appointmentId}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ClinicAppointmentResponse updateAppointment(@PathVariable UUID appointmentId,
                                                       @RequestBody ClinicAppointmentRequest request) {
        return service.updateAppointment(appointmentId, request);
    }

    @DeleteMapping("/{appointmentId}")
    public void deleteAppointment(@PathVariable UUID appointmentId) {
        service.deleteAppointment(appointmentId);
    }
}
