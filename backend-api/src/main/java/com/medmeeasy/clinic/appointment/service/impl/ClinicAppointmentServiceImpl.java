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
public class ClinicAppointmentServiceImpl implements ClinicAppointmentService {

    private final ClinicAppointmentRepository repo;

    private final ClinicDoctorRepository doctorRepo;

    private final List<String> ALL_SLOTS = List.of(
            "10:00", "11:00", "12:00",
            "13:00", "14:00", "15:00"
    );

    // ============================
    // ✅ CREATE APPOINTMENT
    // ============================
    @Override
    public ClinicAppointmentResponse createAppointment(ClinicAppointmentRequest req) {

        UUID doctorId = UUID.fromString(req.getDoctorId());
        UUID patientId = UUID.fromString(req.getPatientId());

        LocalDate date = LocalDate.parse(req.getAppointmentDate());
        LocalTime time = LocalTime.parse(req.getAppointmentTime());

        boolean exists = repo.existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                doctorId, date, time
        );

        if (exists) {
            throw new RuntimeException("❌ Slot already booked");
        }

        ClinicAppointment appointment = ClinicAppointment.builder()
                .clinicId(req.getClinicId())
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

        return mapToResponse(repo.save(appointment));
    }

    // ============================
    // ✅ UPDATE APPOINTMENT
    // ============================
    @Override
    public ClinicAppointmentResponse updateAppointment(UUID id, ClinicAppointmentRequest req) {

        ClinicAppointment app = repo.findById(id).orElseThrow();

        app.setPatientId(UUID.fromString(req.getPatientId()));
        app.setDoctorId(UUID.fromString(req.getDoctorId()));
        app.setAppointmentDate(LocalDate.parse(req.getAppointmentDate()));
        app.setAppointmentTime(LocalTime.parse(req.getAppointmentTime()));
        app.setAppointmentStatus(req.getAppointmentStatus());
        app.setDepartment(req.getDepartment());
        app.setSlot(req.getAppointmentTime());
        app.setPaymentMode(req.getPaymentMode());
        app.setFees(req.getFees());

        return mapToResponse(repo.save(app));
    }

    // ============================
    // ✅ GET SINGLE
    // ============================
    @Override
    public ClinicAppointmentResponse getAppointment(UUID id) {
        return repo.findById(id)
                .map(this::mapToResponse)
                .orElseThrow();
    }

    // ============================
    // ✅ GET ALL
    // ============================
    @Override
    public List<ClinicAppointmentResponse> getAllAppointments() {
        return repo.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ============================
    // ✅ GET BY CLINIC
    // ============================
    @Override
    public List<ClinicAppointmentResponse> getAppointmentsByClinic(String clinicId) {
        return repo.findByClinicId(clinicId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ============================
    // ✅ GET BY PATIENT 🔥 (IMPORTANT)
    // ============================
    @Override
    public List<ClinicAppointmentResponse> getAppointmentsByPatient(UUID patientId) {
        return repo.findByPatientId(patientId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ============================
    // ✅ DELETE
    // ============================
    @Override
    public void deleteAppointment(UUID appointmentId) {
        repo.deleteById(appointmentId);
    }

    // ============================
    // 🔥 GET AVAILABLE SLOTS
    // ============================
    @Override
    public List<String> getAvailableSlots(String doctorId, LocalDate date) {

        UUID doctorUuid = UUID.fromString(doctorId);

        List<String> bookedSlots = repo
                .findByDoctorIdAndAppointmentDate(doctorUuid, date)
                .stream()
                .map(a -> String.format("%02d:%02d",
                        a.getAppointmentTime().getHour(),
                        a.getAppointmentTime().getMinute()))
                .collect(Collectors.toList());

        return ALL_SLOTS.stream()
                .filter(slot -> !bookedSlots.contains(slot))
                .collect(Collectors.toList());
    }

    // ============================
    // 🔥 CHECK SLOT AVAILABLE
    // ============================
    @Override
    public boolean isSlotAvailable(String doctorId, LocalDate date, String time) {

        UUID doctorUuid = UUID.fromString(doctorId);

        return !repo.existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                doctorUuid,
                date,
                LocalTime.parse(time)
        );
    }

    // ============================
    // 🔹 RESPONSE MAPPER
    // ============================
  private ClinicAppointmentResponse mapToResponse(ClinicAppointment a) {

    String doctorName = doctorRepo.findById(a.getDoctorId())
            .map(doc -> doc.getFirstName() + " " + doc.getLastName())
            .orElse("Unknown Doctor");

    List<ClinicAppointment> list = repo
            .findByDoctorIdAndAppointmentDateOrderByAppointmentTime(
                    a.getDoctorId(),
                    a.getAppointmentDate()
            );

    int position = 0;

    for (int i = 0; i < list.size(); i++) {
        if (list.get(i).getAppointmentId().equals(a.getAppointmentId())) {
            position = i + 1;
            break;
        }
    }

    int total = list.size();

    int estimatedWait = (position > 0 ? (position - 1) * 10 : 0);

    return ClinicAppointmentResponse.builder()
            .appointmentId(a.getAppointmentId().toString())
            .clinicId(a.getClinicId())
            .patientId(a.getPatientId().toString())
            .doctorId(a.getDoctorId().toString())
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