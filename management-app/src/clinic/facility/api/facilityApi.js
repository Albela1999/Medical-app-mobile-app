import apiClient from "../../../utils/api";

const BASE = "/facility-approval";

export const getPendingFacilities = () =>
  apiClient.get(`${BASE}/pending`);

export const approveFacility = (id) =>
  apiClient.post(`${BASE}/${id}/approve`, {});

export const rejectFacility = (id, data) =>
  apiClient.post(`${BASE}/${id}/reject`, data);
