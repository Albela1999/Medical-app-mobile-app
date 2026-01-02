import api from "../../../utils/api";

export const getReferralSummary = () =>
  api.get("/api/referrals/analytics/summary");
