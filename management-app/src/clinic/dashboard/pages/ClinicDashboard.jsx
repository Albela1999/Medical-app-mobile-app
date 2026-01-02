import { useEffect, useState } from "react";
import { getClinicDashboard } from "../api/dashboardApi";

import DashboardStats from "../components/DashboardStats";
import TodaysAppointments from "../components/TodaysAppointments";
import LowStockMedicines from "../components/LowStockMedicines";

export default function ClinicDashboard() {

  // ✅ SAFE DEFAULT STATE
  const [data, setData] = useState({
    billingRevenue: 0,
    bloodTestsCount: 0,
    todaysAppointments: [],
    lowStockMedicines: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getClinicDashboard()
      .then(res => {

        const d = res?.data || {};

        // ✅ MAP BACKEND RESPONSE (XML / JSON SAFE)
        setData({
          billingRevenue: d.totalRevenue ?? d.billingRevenue ?? 0,
          bloodTestsCount: d.totalLabTests ?? d.bloodTestsCount ?? 0,

          // backend sends count, UI expects list
          todaysAppointments: [],
          lowStockMedicines: []
        });
      })
      .catch(err => {
        console.error("Dashboard API error", err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="p-6">Loading dashboard...</p>;
  }

  return (
    <div className="p-6 space-y-6">

      <DashboardStats
        revenue={data.billingRevenue}
        bloodTests={data.bloodTestsCount}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TodaysAppointments list={data.todaysAppointments} />
        <LowStockMedicines list={data.lowStockMedicines} />
      </div>

    </div>
  );
}
