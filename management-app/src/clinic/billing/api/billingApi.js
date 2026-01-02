import apiClient from "../../../utils/api";

const BASE = "/clinic/billing";  // FIXED → remove /api

export const getInvoices = () => apiClient.get(`${BASE}/all`);
export const createInvoice = (data) => apiClient.post(`${BASE}/create`, data);
export const getInvoice = (id) => apiClient.get(`${BASE}/${id}`);
export const updateInvoiceStatus = (id, status) =>
  apiClient.put(`${BASE}/${id}/status?status=${status}`, {});
export const deleteInvoice = (id) => apiClient.delete(`${BASE}/${id}`);

export const downloadInvoice = (id) =>
  apiClient.get(`${BASE}/download/${id}`, {
    responseType: "blob",
  });
