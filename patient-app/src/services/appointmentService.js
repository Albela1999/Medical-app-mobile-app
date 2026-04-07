import api from "../utils/api";

export const bookAppointment = (data) => {
  return api.post("/appointments", data);
};

export const getMyAppointments = (patientId) => {
  return api.get(`/appointments/patient/${patientId}`);
};

export const cancelAppointment = (appointmentId) => {
  return api.delete(`/appointments/${appointmentId}`);
};