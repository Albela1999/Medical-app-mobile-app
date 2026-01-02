package com.medmeeasy.clinic.dashboard.service.impl;

import com.medmeeasy.clinic.appointment.repository.ClinicAppointmentRepository;
import com.medmeeasy.clinic.dashboard.dto.ClinicDashboardResponse;
import com.medmeeasy.clinic.dashboard.repository.DashboardRepository;
import com.medmeeasy.clinic.dashboard.service.ClinicDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ClinicDashboardServiceImpl implements ClinicDashboardService {

    private final DashboardRepository dashboardRepo;
    private final ClinicAppointmentRepository appointmentRepo;

    @Override
    public ClinicDashboardResponse getDashboard(String clinicId) {

        return ClinicDashboardResponse.builder()
                .totalRevenue(dashboardRepo.totalRevenue())
                .totalLabTests(dashboardRepo.totalLabTests())
                .lowStockMedicines(dashboardRepo.lowStockMedicinesCount())
                .todayAppointments(
                        (long) appointmentRepo.findByClinicId(clinicId).size()
                )
                .build();
    }
}
