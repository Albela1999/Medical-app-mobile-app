import api from "../../../utils/api";

/**
 * Diagnostic → Incoming referrals
 * @param {string} diagnosticId
 */
export const getIncomingReferrals = (diagnosticId) => {
  return api.get(`/referrals/incoming/${diagnosticId}`);
};

/**
 * Update referral status (ACCEPTED / REJECTED)
 * @param {string} id
 * @param {string} status
 */
export const updateReferralStatus = (id, status) => {
  return api.patch(`/referrals/${id}/status`, {
    status,
  });
};

/**
 * Convenience helpers
 */
export const acceptReferral = (id) =>
  updateReferralStatus(id, "ACCEPTED");

export const rejectReferral = (id) =>
  updateReferralStatus(id, "REJECTED");
