import api from "../../../utils/api";

export const getEquipment = () =>
  api.get("/diagnostic/equipment");

export const createEquipment = (data) =>
  api.post("/diagnostic/equipment", data);

export const updateEquipmentStatus = (id, data) =>
  api.put(`/diagnostic/equipment/${id}/status`, data);
