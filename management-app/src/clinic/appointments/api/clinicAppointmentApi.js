import axios from "axios";

// 🔥 Set correct backend URL
const API_BASE = "http://localhost:8080/api/clinic/appointments";

export const getAppointmentsByClinic = async () => {
  const res = await axios.get(`${API_BASE}/all`);
  return res.data;
};

export const createAppointment = async (data) => {
  const res = await axios.post(API_BASE, data);
  return res.data;
};

export const updateAppointment = async (id, data) => {
  const res = await axios.put(`${API_BASE}/${id}`, data);
  return res.data;
};

export const deleteAppointment = async (id) => {
  await axios.delete(`${API_BASE}/${id}`);
};
