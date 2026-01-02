import api from "../../../utils/api"; // CORRECT axios instance

const BASE_URL = "/clinic/pharmacy";

// -------------------- GET ALL --------------------
export const getMedicines = (
  page = 0,
  size = 50,
  sort = "medicineName",
  direction = "asc"
) =>
  api.get(BASE_URL, {
    params: { page, size, sort, direction },
  });

// -------------------- ADD MEDICINE --------------------
export const addMedicine = (data) => api.post(BASE_URL, data);

// -------------------- DELETE MEDICINE --------------------
export const deleteMedicine = (id) => api.delete(`${BASE_URL}/${id}`);

// -------------------- GET STATS --------------------
export const getPharmacyStats = () => api.get(`${BASE_URL}/stats`);

// -------------------- GET SINGLE MEDICINE --------------------
export const getMedicine = (id) => api.get(`${BASE_URL}/${id}`);

// -------------------- UPDATE MEDICINE --------------------
export const updateMedicine = (id, data) =>
  api.put(`${BASE_URL}/${id}`, data);
