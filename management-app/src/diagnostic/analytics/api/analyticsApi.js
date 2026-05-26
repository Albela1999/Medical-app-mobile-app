import api from "../../../utils/api";



export const getRevenueAnalytics = () =>
  api.get("/diagnostic/analytics/revenue");

export const getInvoiceReport = (params) => {
  // Filter out empty params
  const filteredParams = Object.fromEntries(
    Object.entries(params).filter(([key, value]) => value !== "" && value !== null && value !== undefined)
  );
  return api.get("/diagnostic/analytics/invoices", { params: filteredParams });
};
