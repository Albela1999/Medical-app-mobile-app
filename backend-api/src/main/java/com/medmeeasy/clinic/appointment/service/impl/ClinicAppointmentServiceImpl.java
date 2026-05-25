package com.medmeeasy.clinic.appointment.service.impl;

import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentRequest;
import com.medmeeasy.clinic.appointment.dto.ClinicAppointmentResponse;
import com.medmeeasy.clinic.appointment.entity.ClinicAppointment;
import com.medmeeasy.clinic.appointment.repository.ClinicAppointmentRepository;
import com.medmeeasy.clinic.appointment.service.ClinicAppointmentService;
import com.medmeeasy.clinic.doctor.repository.ClinicDoctorRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClinicAppointmentServiceImpl
        implements ClinicAppointmentService {

    private final ClinicAppointmentRepository repo;

    private final ClinicDoctorRepository doctorRepo;

    private final List<String> ALL_SLOTS = List.of(
            "10:00",
            "11:00",
            "12:00",
            "13:00",
            "14:00",
            "15:00"
    );

    // ==============================
    // CREATE
    // ==============================
    @Override
    public ClinicAppointmentResponse createAppointment(
            ClinicAppointmentRequest req
    ) {

        String doctorId = req.getDoctorId();

        String patientId = req.getPatientId();

        String clinicId = req.getClinicId();

        LocalDate date =
                LocalDate.parse(
                        req.getAppointmentDate()
                );

        LocalTime time =
                LocalTime.parse(
                        req.getAppointmentTime()
                );

        boolean exists =
                repo.existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                        doctorId,
                        date,
                        time
                );

        if (exists) {
            throw new RuntimeException(
                    "Slot already booked"
            );
        }

        ClinicAppointment appointment =
                ClinicAppointment.builder()
                        .clinicId(clinicId)
                        .patientId(patientId)
                        .doctorId(doctorId)
                        .appointmentDate(date)
                        .appointmentTime(time)
                        .appointmentStatus(
                                req.getAppointmentStatus() != null
                                        ? req.getAppointmentStatus()
                                        : "CONFIRMED"
                        )
                        .department(req.getDepartment())
                        .slot(req.getAppointmentTime())
                        .paymentMode(req.getPaymentMode())
                        .fees(req.getFees())
                        .build();

        return mapToResponse(
                repo.save(appointment)
        );
    }

    // ==============================
    // UPDATE
    // ==============================
    @Override
    public ClinicAppointmentResponse updateAppointment(
            UUID id,
            ClinicAppointmentRequest req
    ) {

        ClinicAppointment app =
                repo.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Appointment not found"
                                )
                        );

        app.setPatientId(req.getPatientId());

        app.setDoctorId(req.getDoctorId());

        app.setClinicId(req.getClinicId());

        app.setAppointmentDate(
                LocalDate.parse(
                        req.getAppointmentDate()
                )
        );

        app.setAppointmentTime(
                LocalTime.parse(
                        req.getAppointmentTime()
                )
        );

        app.setAppointmentStatus(
                req.getAppointmentStatus()
        );

        app.setDepartment(
                req.getDepartment()
        );

        app.setSlot(
                req.getAppointmentTime()
        );

        app.setPaymentMode(
                req.getPaymentMode()
        );

        app.setFees(
                req.getFees()
        );

        return mapToResponse(
                repo.save(app)
        );
    }

    // ==============================
    // GET ONE
    // ==============================
    @Override
    public ClinicAppointmentResponse getAppointment(
            UUID id
    ) {

        return repo.findById(id)
                .map(this::mapToResponse)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Appointment not found"
                        )
                );
    }

    // ==============================
    // GET ALL
    // ==============================
    @Override
    public List<ClinicAppointmentResponse>
    getAllAppointments() {

        return repo.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ==============================
    // GET BY CLINIC
    // ==============================
    @Override
    public List<ClinicAppointmentResponse>
    getAppointmentsByClinic(
            UUID clinicId
    ) {

        return repo.findByClinicId(
                        clinicId.toString()
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ==============================
    // GET BY PATIENT
    // ==============================
    @Override
    public List<ClinicAppointmentResponse>
    getAppointmentsByPatient(
            UUID patientId
    ) {

        return repo.findByPatientId(
                        patientId.toString()
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ==============================
    // DELETE
    // ==============================
    @Override
    public void deleteAppointment(
            UUID appointmentId
    ) {

        repo.deleteById(appointmentId);
    }

    // ==============================
    // AVAILABLE SLOTS
    // ==============================
    @Override
    public List<String> getAvailableSlots(
            String doctorId,
            LocalDate date
    ) {

        List<String> bookedSlots =
                repo.findByDoctorIdAndAppointmentDate(
                                doctorId,
                                date
                        )
                        .stream()
                        .map(a ->
                                String.format(
                                        "%02d:%02d",
                                        a.getAppointmentTime().getHour(),
                                        a.getAppointmentTime().getMinute()
                                )
                        )
                        .toList();

        return ALL_SLOTS.stream()
                .filter(
                        slot ->
                                !bookedSlots.contains(slot)
                )
                .toList();
    }

    // ==============================
    // SLOT AVAILABLE CHECK
    // ==============================
    @Override
    public boolean isSlotAvailable(
            String doctorId,
            LocalDate date,
            String time
    ) {

        return !repo
                .existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                        doctorId,
                        date,
                        LocalTime.parse(time)
                );
    }

    // ==============================
    // RESPONSE MAPPER
    // ==============================
    private ClinicAppointmentResponse mapToResponse(
            ClinicAppointment a
    ) {

        String doctorName =
                "Unknown Doctor";

        try {

            // SAFE UUID CHECK
            if (
                    a.getDoctorId() != null &&
                    a.getDoctorId().contains("-")
            ) {

                UUID doctorUuid =
                        UUID.fromString(
                                a.getDoctorId()
                        );

                doctorName =
                        doctorRepo.findById(
                                        doctorUuid
                                )
                                .map(doc ->
                                        doc.getFirstName()
                                                + " "
                                                + doc.getLastName()
                                )
                                .orElse(
                                        "Unknown Doctor"
                                );
            }

        } catch (Exception e) {

            System.out.println(
                    "Invalid doctor UUID: "
                            + a.getDoctorId()
            );
        }

        List<ClinicAppointment> list =
                repo.findByDoctorIdAndAppointmentDateOrderByAppointmentTime(
                        a.getDoctorId(),
                        a.getAppointmentDate()
                );

        int position = 0;

        for (int i = 0; i < list.size(); i++) {

            if (
                    list.get(i)
                            .getAppointmentId()
                            .equals(
                                    a.getAppointmentId()
                            )
            ) {

                position = i + 1;
                break;
            }
        }

        int total = list.size();

        int estimatedWait =
                position > 0
                        ? (position - 1) * 10
                        : 0;

        return ClinicAppointmentResponse.builder()
                .appointmentId(
                        a.getAppointmentId().toString()
                )
                .clinicId(a.getClinicId())
                .patientId(a.getPatientId())
                .doctorId(a.getDoctorId())
                .doctorName(doctorName)
                .queuePosition(position)
                .totalInQueue(total)
                .estimatedWait(estimatedWait)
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