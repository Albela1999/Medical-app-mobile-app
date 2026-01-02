// clinicPatientApi.js
import axios from "axios";

const API_BASE = "http://localhost:8080/api/clinic/patients";

export const getAllPatients = async () => {
  const res = await axios.get(`${API_BASE}/all`);
  return res.data;
};

export const createPatient = async (payload) => {
  const res = await axios.post(`${API_BASE}`, payload, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

export const updatePatient = async (id, payload) => {
  const res = await axios.put(`${API_BASE}/${id}`, payload, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

export const deletePatient = async (id) => {
  const res = await axios.delete(`${API_BASE}/${id}`);
  return res.data;
};

export const getPatientById = async (id) => {
  const res = await axios.get(`${API_BASE}/${id}`);
  return res.data;
};
