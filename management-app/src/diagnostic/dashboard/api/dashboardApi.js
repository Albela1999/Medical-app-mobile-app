import api from "../../../utils/api";

/**
 * Diagnostic Dashboard APIs
 * Using centralized axios instance (api)
 */

export const getSummary = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/summary");
    return res;
  } catch (err) {
    console.error("❌ getSummary API failed", err?.response || err);
    return { data: {} }; // prevent UI crash
  }
};

export const getPendingTests = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/pending-tests");
    return res;
  } catch (err) {
    console.error("❌ getPendingTests API failed", err?.response || err);
    return { data: [] };
  }
};

export const getRecentReports = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/recent-reports");
    return res;
  } catch (err) {
    console.error("❌ getRecentReports API failed", err?.response || err);
    return { data: [] };
  }
};

export const getTopTests = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/top-tests");
    return res;
  } catch (err) {
    console.error("❌ getTopTests API failed", err?.response || err);
    return { data: [] };
  }
};
