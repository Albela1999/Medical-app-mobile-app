import { useEffect, useState, useCallback } from "react";
import {
  getIncomingReferrals,
  updateReferralStatus,
} from "../api/referralApi";

import IncomingReferralTable from "../components/IncomingReferralTable";
import UpdateReferralStatusModal from "../components/UpdateReferralStatusModal";
import { RefreshCw, Send } from "lucide-react";

export default function DiagnosticIncomingReferrals() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReferral, setSelectedReferral] = useState(null);

  // ✅ Use the real logged-in facility's ID from localStorage
  const diagnosticId = localStorage.getItem("facilityId");

  const loadReferrals = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!diagnosticId) {
        setError(
          "Diagnostic Center ID not found. Please log in again."
        );
        return;
      }

      const res = await getIncomingReferrals(diagnosticId);
      // res.data is what axios unwraps; backend returns List<Referral> directly
      const data = Array.isArray(res.data) ? res.data : [];
      setReferrals(data);
    } catch (err) {
      console.error("Failed to load incoming referrals", err);
      setError("Failed to load incoming referrals. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [diagnosticId]);

  useEffect(() => {
    loadReferrals();
  }, [loadReferrals]);

  const onUpdateStatus = async (status) => {
    try {
      await updateReferralStatus(selectedReferral.referralId, status);
      setSelectedReferral(null);
      loadReferrals();
    } catch (err) {
      console.error("Failed to update referral status", err);
      alert("Failed to update referral status");
    }
  };

  const statusColor = {
    CREATED:   "bg-blue-100 text-blue-700",
    ACCEPTED:  "bg-emerald-100 text-emerald-700",
    REJECTED:  "bg-red-100 text-red-700",
    VISITED:   "bg-yellow-100 text-yellow-700",
    COMPLETED: "bg-green-100 text-green-700",
  };

  return (
    <div className="p-6 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Send size={20} className="text-blue-500" />
            Incoming Referrals
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Referrals sent by clinics to your diagnostic center
          </p>
          {diagnosticId && (
            <p className="text-xs text-gray-400 mt-1 font-mono">
              Center ID: {diagnosticId}
            </p>
          )}
        </div>

        <button
          onClick={loadReferrals}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* No facility ID warning */}
      {!diagnosticId && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-200 text-amber-700 rounded-lg text-sm">
          ⚠️ Facility ID not found in session. Please log out and log back in.
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="flex-1 overflow-y-auto bg-white rounded-xl shadow border">
        {loading ? (
          <div className="p-12 text-center text-gray-400">
            <RefreshCw size={28} className="animate-spin mx-auto mb-3 text-blue-400" />
            <p>Loading referrals…</p>
          </div>
        ) : referrals.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <Send size={40} className="mx-auto mb-3 text-gray-300" />
            <p className="font-medium">No incoming referrals</p>
            <p className="text-sm mt-1">
              Referrals from clinics will appear here.
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="sticky top-0 bg-gray-50 border-b">
              <tr className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <th className="p-3 text-left">Referral Code</th>
                <th className="p-3 text-left">Patient</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Referred By</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {referrals.map((r) => (
                <tr key={r.referralId} className="hover:bg-gray-50 text-sm transition-colors">
                  <td className="p-3 font-mono font-medium text-blue-600 text-xs">
                    {r.referralCode}
                  </td>
                  <td className="p-3">
                    <div className="font-medium text-gray-800">{r.patientName || "—"}</div>
                    <div className="text-xs text-gray-400">{r.patientPhone || ""}</div>
                  </td>
                  <td className="p-3 text-gray-700">
                    <div className="font-medium">{r.serviceName || "—"}</div>
                    <div className="text-xs text-gray-400">{r.serviceType || ""}</div>
                  </td>
                  <td className="p-3 text-gray-600 text-xs">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full font-medium">
                      {r.referredByType || "—"}
                    </span>
                  </td>
                  <td className="p-3 text-gray-500 text-xs">
                    {r.createdAt
                      ? new Date(r.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        statusColor[r.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {r.status === "CREATED" || r.status === "ACCEPTED" ? (
                      <button
                        onClick={() => setSelectedReferral(r)}
                        className="px-3 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                      >
                        Update
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400 italic">Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Status Update Modal */}
      {selectedReferral && (
        <UpdateReferralStatusModal
          referral={selectedReferral}
          onClose={() => setSelectedReferral(null)}
          onSuccess={onUpdateStatus}
        />
      )}
    </div>
  );
}

