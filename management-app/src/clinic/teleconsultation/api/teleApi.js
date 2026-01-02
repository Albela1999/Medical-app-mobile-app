import api from "../../../utils/api";

// Get raw sessions (UUIDs)
export const getSessions = () => 
  api.get("/clinic/teleconsultation");

// Get one session
export const getSession = (id) => 
  api.get(`/clinic/teleconsultation/${id}`);

// Create
export const createSession = (data) =>
  api.post("/clinic/teleconsultation", data);

// Update
export const updateSession = (id, data) =>
  api.put(`/clinic/teleconsultation/${id}`, data);

// Delete
export const deleteSession = (id) =>
  api.delete(`/clinic/teleconsultation/${id}`);
