package com.medmeeasy.clinic.dashboard.service;

import com.medmeeasy.clinic.dashboard.dto.ClinicDashboardResponse;

public interface ClinicDashboardService {

    ClinicDashboardResponse getDashboard(String clinicId);
}
