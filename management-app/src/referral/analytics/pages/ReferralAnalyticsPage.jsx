import { useEffect, useState } from "react";
import { getReferralSummary } from "../api/referralAnalyticsApi";
import ReferralAnalyticsCards from "../components/ReferralAnalyticsCards";

export default function ReferralAnalyticsPage() {
  const [summary, setSummary] = useState({});

  const load = async () => {
    const res = await getReferralSummary();
    setSummary(res.data || {});
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] p-6 space-y-6 overflow-y-auto">
      <h2 className="text-xl font-semibold">
        Referral Analytics
      </h2>

      <ReferralAnalyticsCards data={summary} />
    </div>
  );
}
