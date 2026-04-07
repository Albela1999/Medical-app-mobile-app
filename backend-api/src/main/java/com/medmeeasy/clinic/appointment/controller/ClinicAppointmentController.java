package com.medmeeasy.clinic.appointment.controller;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;
import com.medmeeasy.clinic.appointment.entity.ClinicAppointment;
import com.medmeeasy.clinic.appointment.service.ClinicAppointmentService;
import com.medmeeasy.clinic.doctor.entity.ClinicDoctor;
import com.medmeeasy.clinic.doctor.repository.ClinicDoctorRepository;
import com.medmeeasy.clinic.appointment.repository.ClinicAppointmentRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/clinic/appointments")
@RequiredArgsConstructor
public class ClinicAppointmentController {

    private final ClinicAppointmentService service;
    private final ClinicDoctorRepository clinicDoctorRepository;
    private final ClinicAppointmentRepository clinicAppointmentRepository;

    // ✅ CREATE
    @PostMapping
    public ClinicAppointmentResponse createAppointment(@RequestBody ClinicAppointmentRequest request) {
        return service.createAppointment(request);
    }

    // 🔥 BOOK APPOINTMENT
    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(@RequestBody ClinicAppointmentRequest request) {

        try {
            UUID doctorUuid = UUID.fromString(request.getDoctorId());
            UUID patientUuid = UUID.fromString(request.getPatientId());

            LocalDate appointmentDate = LocalDate.parse(request.getAppointmentDate());
            LocalTime appointmentTime = LocalTime.parse(request.getAppointmentTime());

            // ✅ doctor check
            clinicDoctorRepository.findById(doctorUuid)
                    .orElseThrow(() -> new RuntimeException("Doctor not found"));

            // ✅ slot check
            boolean exists = clinicAppointmentRepository
                    .existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                            doctorUuid, appointmentDate, appointmentTime
                    );

            if (exists) {
                return ResponseEntity.badRequest().body("Slot already booked");
            }

            ClinicAppointment appointment = new ClinicAppointment();
            appointment.setDoctorId(doctorUuid);
            appointment.setPatientId(patientUuid);
            appointment.setClinicId(request.getClinicId());
            appointment.setAppointmentDate(appointmentDate);
            appointment.setAppointmentTime(appointmentTime);
            appointment.setAppointmentStatus("CONFIRMED");
            appointment.setDepartment(request.getDepartment());
            appointment.setSlot(request.getAppointmentTime());
            appointment.setPaymentMode(request.getPaymentMode());
            appointment.setFees(request.getFees());

            clinicAppointmentRepository.save(appointment);

            return ResponseEntity.ok().body(
                    java.util.Map.of("message", "Appointment booked successfully")
            );

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Booking failed: " + e.getMessage());
        }
    }

    // 🔥 FIXED AVAILABLE SLOTS (IMPORTANT)
    @GetMapping("/available-slots")
    public List<String> getAvailableSlots(
            @RequestParam String doctorId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return service.getAvailableSlots(doctorId, date);
    }

    // ✅ GET BY ID
    @GetMapping("/id/{appointmentId}")
    public ClinicAppointmentResponse getById(@PathVariable UUID appointmentId) {
        return service.getAppointment(appointmentId);
    }

    // ✅ GET ALL
    @GetMapping("/all")
    public List<ClinicAppointmentResponse> getAll() {
        return service.getAllAppointments();
    }

    // ✅ GET BY PATIENT
    @GetMapping("/patient/{patientId}")
    public List<ClinicAppointmentResponse> getByPatient(@PathVariable UUID patientId) {
        return service.getAppointmentsByPatient(patientId);
    }

    // ✅ GET BY CLINIC
    @GetMapping("/clinic/{clinicId}")
    public List<ClinicAppointmentResponse> getByClinic(@PathVariable String clinicId) {
        return service.getAppointmentsByClinic(clinicId);
    }

    // ✅ UPDATE
    @PutMapping("/id/{appointmentId}")
    public ClinicAppointmentResponse updateAppointment(
            @PathVariable UUID appointmentId,
            @RequestBody ClinicAppointmentRequest request) {
        return service.updateAppointment(appointmentId, request);
    }

    // ✅ DELETE
    @DeleteMapping("/id/{appointmentId}")
    public void deleteAppointment(@PathVariable UUID appointmentId) {
        service.deleteAppointment(appointmentId);
    }
}