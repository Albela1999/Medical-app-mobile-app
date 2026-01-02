import apiClient from "../../../utils/api";

const API = "/clinic/emr";

export const getAllEmr = () => apiClient.get("/clinic/emr");
export const getEmrById = (id) => apiClient.get(`/clinic/emr/${id}`);
export const createEmr = (data) => apiClient.post("/clinic/emr", data);
export const updateEmr = (id, data) => apiClient.put(`/clinic/emr/${id}`, data);
export const deleteEmr = (id) => apiClient.delete(`/clinic/emr/${id}`);

