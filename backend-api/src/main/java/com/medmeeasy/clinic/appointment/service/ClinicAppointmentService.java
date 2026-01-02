package com.medmeeasy.clinic.appointment.service;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;

import java.util.List;
import java.util.UUID;

public interface ClinicAppointmentService {

    ClinicAppointmentResponse createAppointment(ClinicAppointmentRequest request);

    ClinicAppointmentResponse updateAppointment(UUID id, ClinicAppointmentRequest request);

    ClinicAppointmentResponse getAppointment(UUID id);

    List<ClinicAppointmentResponse> getAppointmentsByClinic(String clinicId);

    List<ClinicAppointmentResponse> getAllAppointments();

    void deleteAppointment(UUID appointmentId);
}
