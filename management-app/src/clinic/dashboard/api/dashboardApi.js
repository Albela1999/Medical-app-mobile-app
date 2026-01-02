import apiClient from "../../../utils/api";

// 🔴 TEMP DUMMY CLINIC ID (remove when real login is ready)
const DUMMY_CLINIC_ID = "11111111-1111-1111-1111-111111111111";

export const getClinicDashboard = () =>
  apiClient.get(`/clinic/dashboard?clinicId=${DUMMY_CLINIC_ID}`);
