import apiClient from "../../../utils/api";

export const getReports = () => apiClient.get("/diagnostic/reports");

export const getReport = (id) =>
  apiClient.get(`/diagnostic/reports/${id}`);

export const createReport = (data) =>
  apiClient.post("/diagnostic/reports", data);

export const downloadReport = (id) =>
  apiClient.get(`/diagnostic/reports/${id}/download`, {
    responseType: "blob",
  });
