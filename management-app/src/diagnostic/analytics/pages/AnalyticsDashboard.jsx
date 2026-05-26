import { useEffect, useState } from "react";
import {
  getRevenueAnalytics,
  getInvoiceReport,
} from "../api/analyticsApi";

import RevenueCards from "../components/RevenueCards";
import RevenueBarChart from "../components/RevenueBarChart";
import PaymentPieChart from "../components/PaymentPieChart";
import InvoiceReportTable from "../components/InvoiceReportTable";

export default function AnalyticsDashboard() {
  const [summary, setSummary] = useState({});
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters] = useState({
    from: "",
    to: "",
    status: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [revenueRes, invoiceRes] = await Promise.all([
        getRevenueAnalytics(),
        getInvoiceReport(filters),
      ]);

      setSummary(revenueRes.data || {});
      setInvoices(invoiceRes.data || []);
    } catch (err) {
      console.error("Analytics load failed", err);
      setError("Failed to load analytics data");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* 🔐 LOCK HEIGHT + PREVENT PAGE SCROLL */
    <div className="h-[calc(100vh-64px)] flex flex-col p-6 gap-6 overflow-hidden">

      {/* Header */}
      <div className="shrink-0">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">
            Analytics & Reports
          </h1>
          <button
            onClick={loadData}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-gray-500 text-sm">
          Loading analytics...
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Revenue Cards */}
          <div className="shrink-0">
            <RevenueCards data={summary} />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 shrink-0">
            <RevenueBarChart data={summary} />
            <PaymentPieChart data={summary} />
          </div>

          {/* 📊 TABLE SECTION (ONLY THIS SCROLLS) */}
          <div className="flex-1 bg-white rounded-xl shadow border flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b font-medium shrink-0">
              Invoice Report
            </div>

            {/* ✅ INTERNAL SCROLL */}
            <div className="flex-1 overflow-y-auto">
              <InvoiceReportTable invoices={invoices} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
