package com.medmeeasy.clinic.dashboard.dto;

import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@Builder
@Getter
@Setter
public class ClinicDashboardResponse {

    private Double totalRevenue;
    private Long totalLabTests;
    private Long lowStockMedicines; // ✅ NUMBER, NOT LIST
    private Long todayAppointments;
}

