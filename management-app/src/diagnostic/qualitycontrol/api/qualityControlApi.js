import api from "../../../utils/api";

// GET
export const getQualityControls = () =>
  api.get("/diagnostic/quality-control");

// CREATE
export const createQualityControl = (data) =>
  api.post("/diagnostic/quality-control", data);

// DELETE
export const deleteQualityControl = (id) =>
  api.delete(`/diagnostic/quality-control/${id}`);
