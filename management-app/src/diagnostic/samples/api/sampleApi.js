import apiClient from "../../../utils/api";

export const getSamples = () =>
  apiClient.get("/diagnostic/samples");

export const getSample = (id) =>
  apiClient.get(`/diagnostic/samples/${id}`);

export const registerSample = (data) =>
  apiClient.post("/diagnostic/samples", data);

export const updateSample = (id, data) =>
  apiClient.put(`/diagnostic/samples/${id}`, data);

export const deleteSample = (id) =>
  apiClient.delete(`/diagnostic/samples/${id}`);
