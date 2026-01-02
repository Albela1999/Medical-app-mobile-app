import api from "../../../utils/api";

/* ============================
   Billing / Invoice APIs
============================ */

// 📄 Get all invoices
export const getInvoices = () =>
  api.get("/diagnostic/billing/invoices");

// 📄 Get invoice by ID
export const getInvoiceById = (id) =>
  api.get(`/diagnostic/billing/invoices/${id}`);

// ➕ Create invoice
export const createInvoice = (data) =>
  api.post("/diagnostic/billing/invoices", data);

// ✏️ Update payment status
export const updateInvoicePaymentStatus = (id, data) =>
  api.put(`/diagnostic/billing/invoices/${id}/payment-status`, data);

// 🗑 Delete invoice
export const deleteInvoice = (id) =>
  api.delete(`/diagnostic/billing/invoices/${id}`);

// ⬇ Download invoice PDF
export const downloadInvoice = (id) =>
  api.get(`/diagnostic/billing/invoices/${id}/download`, {
    responseType: "blob",
  });
