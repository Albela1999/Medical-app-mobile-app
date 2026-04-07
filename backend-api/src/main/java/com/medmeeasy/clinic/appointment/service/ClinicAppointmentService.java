package com.medmeeasy.clinic.appointment.service;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface ClinicAppointmentService {

    // 🔹 CREATE (booking)
    ClinicAppointmentResponse createAppointment(ClinicAppointmentRequest request);

    // 🔹 UPDATE
    ClinicAppointmentResponse updateAppointment(UUID id, ClinicAppointmentRequest request);

    // 🔹 GET SINGLE
    ClinicAppointmentResponse getAppointment(UUID id);

    // 🔹 GET BY CLINIC
    List<ClinicAppointmentResponse> getAppointmentsByClinic(String clinicId);

    // 🔹 GET ALL
    List<ClinicAppointmentResponse> getAllAppointments();

    // 🔹 DELETE
    void deleteAppointment(UUID appointmentId);

    // 🔥 GET AVAILABLE SLOTS
    List<String> getAvailableSlots(String doctorId, LocalDate date);

    // 🔥 CHECK SLOT AVAILABLE
    boolean isSlotAvailable(String doctorId, LocalDate date, String time);

    // 🔥🔥 ADD THIS (VERY IMPORTANT)
    List<ClinicAppointmentResponse> getAppointmentsByPatient(UUID patientId);
}