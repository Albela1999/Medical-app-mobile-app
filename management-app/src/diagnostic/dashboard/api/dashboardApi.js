import api from "../../../utils/api";

/**
 * Diagnostic Dashboard APIs
 * Using centralized axios instance (api)
 * Sends X-Facility-Id header required by backend
 */

const getFacilityId = () => localStorage.getItem("facility_id") || "";

const facilityHeaders = () => ({
  headers: { "X-Facility-Id": getFacilityId() },
});

export const getSummary = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/summary", facilityHeaders());
    return res;
  } catch (err) {
    console.error("❌ getSummary API failed", err?.response || err);
    return { data: {} }; // prevent UI crash
  }
};

export const getPendingTests = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/pending-tests", facilityHeaders());
    return res;
  } catch (err) {
    console.error("❌ getPendingTests API failed", err?.response || err);
    return { data: [] };
  }
};

export const getRecentReports = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/recent-reports", facilityHeaders());
    return res;
  } catch (err) {
    console.error("❌ getRecentReports API failed", err?.response || err);
    return { data: [] };
  }
};

export const getTopTests = async () => {
  try {
    const res = await api.get("/diagnostic/dashboard/top-tests", facilityHeaders());
    return res;
  } catch (err) {
    console.error("❌ getTopTests API failed", err?.response || err);
    return { data: [] };
  }
};
