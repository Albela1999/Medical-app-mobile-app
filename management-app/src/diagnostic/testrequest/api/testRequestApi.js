import apiClient from "../../../utils/api";

export const getTestRequests = () =>
  apiClient.get("/diagnostic/test-requests");

export const createTestRequest = (data) =>
  apiClient.post("/diagnostic/test-requests", data);

export const updateTestRequest = (id, data) =>
  apiClient.put(`/diagnostic/test-requests/${id}`, data);

export const deleteTestRequest = (id) =>
  apiClient.delete(`/diagnostic/test-requests/${id}`);
