import apiClient from "../../../utils/api";

export const getNotifications = () =>
  apiClient.get("/diagnostic/notifications");

export const getNotificationById = (id) =>
  apiClient.get(`/diagnostic/notifications/${id}`);

export const createNotification = (data) =>
  apiClient.post("/diagnostic/notifications", data);

export const updateNotification = (id, data) =>
  apiClient.put(`/diagnostic/notifications/${id}`, data);

export const deleteNotification = (id) =>
  apiClient.delete(`/diagnostic/notifications/${id}`);

export const markAsRead = (id) =>
  apiClient.put(`/diagnostic/notifications/${id}/read`);

export const markAllAsRead = () =>
  apiClient.put("/diagnostic/notifications/read-all");
