import api from "../../../utils/api";

// ❌ WRONG (remove forever)
// /diagnostic/analytics/revenue

// ✅ CORRECT
export const getRevenueAnalytics = () =>
  api.get("/analytics/revenue");

export const getInvoiceReport = (params) =>
  api.get("/analytics/invoices", { params });
