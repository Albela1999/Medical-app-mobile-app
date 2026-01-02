import { useEffect, useState } from "react";
import {
  getSummary,
  getPendingTests,
  getRecentReports,
  getTopTests,
} from "../api/dashboardApi";

import DashboardCards from "../components/DashboardCards";
import PendingRequestsTable from "../components/PendingRequestsTable";
import RecentReportsList from "../components/RecentReportsList";
import QualityMetrics from "../components/QualityMetrics";
import MostPerformedTests from "../components/MostPerformedTests";

export default function DiagnosticDashboard() {
  const [summary, setSummary] = useState({
    todayTests: 0,
    pendingReports: 0,
    totalTests: 0,
    revenue: 0,
  });
  const [pending, setPending] = useState([]);
  const [reports, setReports] = useState([]);
  const [topTests, setTopTests] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const [s, p, r, t] = await Promise.all([
      getSummary(),
      getPendingTests(),
      getRecentReports(),
      getTopTests(),
    ]);

    setSummary(s?.data || {});
    setPending(p?.data || []);
    setReports(r?.data || []);
    setTopTests(t?.data || []);
  };

  return (
   <div className="h-[calc(100vh-64px)] overflow-y-auto p-6 space-y-6 pb-52">

      <h1 className="text-xl font-semibold">
        Diagnostic Center Dashboard
      </h1>

      <DashboardCards data={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PendingRequestsTable data={pending} />
        <RecentReportsList data={reports} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QualityMetrics />
        <MostPerformedTests data={topTests} />
      </div>
    </div>
  );
}
