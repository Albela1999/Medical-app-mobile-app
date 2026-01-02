import api from "../../../utils/api";


export const getHomeCollections = () =>
  api.get("/diagnostic/home-collection");

export const createHomeCollection = (data) =>
  api.post("/diagnostic/home-collection", data);

export const updateHomeCollectionStatus = (id, data) =>
  api.put(`/diagnostic/home-collection/${id}/status`, data);
