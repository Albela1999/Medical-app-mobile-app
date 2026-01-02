import axios from "axios";

const BASE = "http://localhost:8080/api/clinic/doctors";

export const getAllDoctors = async () =>
  (await axios.get(`${BASE}/all`)).data;

export const getDoctor = async (id) =>
  (await axios.get(`${BASE}/${id}`)).data;

export const createDoctor = async (payload) =>
  (await axios.post(BASE, payload)).data;

export const updateDoctor = async (id, payload) =>
  (await axios.put(`${BASE}/${id}`, payload)).data;

export const deleteDoctor = async (id) =>
  (await axios.delete(`${BASE}/${id}`)).data;
