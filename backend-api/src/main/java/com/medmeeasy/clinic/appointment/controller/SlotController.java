package com.medmeeasy.clinic.appointment.controller;

import com.medmeeasy.clinic.appointment.service.ClinicAppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/slots")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class SlotController {

    private final ClinicAppointmentService service;

    // 🔥 GET AVAILABLE SLOTS
    @GetMapping("/{doctorId}")
    public List<String> getAvailableSlots(
            @PathVariable String doctorId,
            @RequestParam String date
    ) {
        return service.getAvailableSlots(
                doctorId,
                LocalDate.parse(date)
        );
    }

    // 🔥 CHECK SLOT AVAILABLE (optional)
    @GetMapping("/check")
    public boolean checkSlot(
            @RequestParam String doctorId,
            @RequestParam String date,
            @RequestParam String time
    ) {
        return service.isSlotAvailable(
                doctorId,
                LocalDate.parse(date),
                time
        );
    }
}