package com.medmeeasy.clinic.appointment.controller;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;
import com.medmeeasy.clinic.appointment.entity.ClinicAppointment;
import com.medmeeasy.clinic.appointment.repository.ClinicAppointmentRepository;
import com.medmeeasy.clinic.appointment.service.ClinicAppointmentService;
import com.medmeeasy.clinic.doctor.repository.ClinicDoctorRepository;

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
@CrossOrigin(origins = "*")
public class ClinicAppointmentController {

    private final ClinicAppointmentService service;
    private final ClinicDoctorRepository clinicDoctorRepository;
    private final ClinicAppointmentRepository clinicAppointmentRepository;

    // ✅ CREATE
    @PostMapping
    public ClinicAppointmentResponse createAppointment(
            @RequestBody ClinicAppointmentRequest request
    ) {
        return service.createAppointment(request);
    }

    // ✅ BOOK APPOINTMENT
    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(
            @RequestBody ClinicAppointmentRequest request
    ) {

        try {

            // ✅ VALIDATE DOCTOR UUID
            UUID doctorUuid = UUID.fromString(request.getDoctorId());

            // ✅ CHECK DOCTOR EXISTS
            clinicDoctorRepository.findById(doctorUuid)
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Doctor not found with doctorId : '"
                                            + request.getDoctorId() + "'"
                            )
                    );

            LocalDate appointmentDate =
                    LocalDate.parse(request.getAppointmentDate());

            LocalTime appointmentTime =
                    LocalTime.parse(request.getAppointmentTime());

            // ✅ SLOT CHECK
            boolean exists =
                    clinicAppointmentRepository
                            .existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                                    request.getDoctorId(),
                                    appointmentDate,
                                    appointmentTime
                            );

            if (exists) {

                return ResponseEntity.badRequest().body(
                        java.util.Map.of(
                                "success", false,
                                "message", "Slot already booked"
                        )
                );
            }

            // ✅ SAVE APPOINTMENT
            ClinicAppointment appointment = new ClinicAppointment();

            appointment.setDoctorId(request.getDoctorId());
            appointment.setPatientId(request.getPatientId());
            appointment.setClinicId(request.getClinicId());

            appointment.setAppointmentDate(appointmentDate);
            appointment.setAppointmentTime(appointmentTime);

            appointment.setAppointmentStatus(
                    request.getAppointmentStatus() != null
                            ? request.getAppointmentStatus()
                            : "CONFIRMED"
            );

            appointment.setDepartment(request.getDepartment());

            appointment.setSlot(request.getAppointmentTime());

            appointment.setPaymentMode(request.getPaymentMode());

            appointment.setFees(request.getFees());

            clinicAppointmentRepository.save(appointment);

            return ResponseEntity.ok(
                    java.util.Map.of(
                            "success", true,
                            "message", "Appointment booked successfully"
                    )
            );

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    java.util.Map.of(
                            "success", false,
                            "message", "Invalid UUID/date/time format"
                    )
            );

        } catch (Exception e) {

            return ResponseEntity.badRequest().body(
                    java.util.Map.of(
                            "success", false,
                            "message", e.getMessage()
                    )
            );
        }
    }

    // ✅ AVAILABLE SLOTS
    @GetMapping("/available-slots")
    public List<String> getAvailableSlots(
            @RequestParam String doctorId,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date
    ) {

        return service.getAvailableSlots(
                doctorId,
                date
        );
    }

    // ✅ GET SINGLE
    @GetMapping("/id/{appointmentId}")
    public ClinicAppointmentResponse getById(
            @PathVariable UUID appointmentId
    ) {

        return service.getAppointment(appointmentId);
    }

    // ✅ GET ALL
    @GetMapping("/all")
    public List<ClinicAppointmentResponse> getAll() {

        return service.getAllAppointments();
    }

    // ✅ GET BY PATIENT
    @GetMapping("/patient/{patientId}")
    public List<ClinicAppointmentResponse> getByPatient(
            @PathVariable String patientId
    ) {

       return service.getAppointmentsByPatient(
        UUID.fromString(patientId)
);
    }

    // ✅ GET BY CLINIC
    @GetMapping("/clinic/{clinicId}")
    public List<ClinicAppointmentResponse> getByClinic(
            @PathVariable String clinicId
    ) {

       return service.getAppointmentsByClinic(
        UUID.fromString(clinicId)
);
    }

    // ✅ UPDATE
    @PutMapping("/id/{appointmentId}")
    public ClinicAppointmentResponse updateAppointment(
            @PathVariable UUID appointmentId,

            @RequestBody ClinicAppointmentRequest request
    ) {

        return service.updateAppointment(
                appointmentId,
                request
        );
    }

    // ✅ DELETE
    @DeleteMapping("/id/{appointmentId}")
    public void deleteAppointment(
            @PathVariable UUID appointmentId
    ) {

        service.deleteAppointment(appointmentId);
    }
}