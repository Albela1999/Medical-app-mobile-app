import api from "../../../utils/api";

/**
 * Clinic → Sent referrals
 */
export const getSentReferrals = () => {
  return api.get("/referrals");
};

/**
 * Create referral
 */
export const createReferral = (data) => {
  return api.post("/referrals", data);
};

/**
 * Update referral status (generic)
 */
export const updateReferralStatus = (id, status) => {
  return api.put(`/referrals/${id}/status`, { status });
};
