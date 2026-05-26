import api from "../../../utils/api";

const BASE = "/diagnostic/patients";  

export const getPatients = () => api.get(BASE);

export const createPatient = (data) => api.post(BASE, data);

export const updatePatient = (id, data) =>
  api.put(`${BASE}/${id}`, data);

export const deletePatient = (id) =>
  api.delete(`${BASE}/${id}`);
