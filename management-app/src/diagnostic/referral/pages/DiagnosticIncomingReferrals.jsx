import { useEffect, useState } from "react";
import {
  getIncomingReferrals,
  updateReferralStatus,
} from "../api/referralApi";

import IncomingReferralTable from "../components/IncomingReferralTable";
import UpdateReferralStatusModal from "../components/UpdateReferralStatusModal";

/**
 * =====================================================
 * TEMPORARY SETUP (IMPORTANT)
 * -----------------------------------------------------
 * We are using a hardcoded Diagnostic Center ID
 * because authentication is not implemented yet.
 *
 * 🔁 FUTURE:
 * Replace this with:
 *   const diagnosticId = authUser.id;
 * or
 *   const diagnosticId = userContext.diagnosticId;
 *
 * DO NOT hardcode this in backend.
 * =====================================================
 */
const HARDCODED_DIAGNOSTIC_ID =
  "52e63614-ef0f-41d2-9e63-a0da38f218cb";

export default function DiagnosticIncomingReferrals() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReferral, setSelectedReferral] =
    useState(null);

  /**
   * 🔹 Diagnostic ID source priority:
   * 1️⃣ localStorage (future login)
   * 2️⃣ sessionStorage (fallback)
   * 3️⃣ HARDCODED ID (development only)
   */
  const diagnosticId =
    localStorage.getItem("diagnosticId") ||
    sessionStorage.getItem("diagnosticId") ||
    HARDCODED_DIAGNOSTIC_ID;

  /**
   * Load incoming referrals for this diagnostic center
   */
  const loadReferrals = async () => {
    try {
      setLoading(true);
      setError("");

      if (!diagnosticId) {
        setError("Diagnostic ID not found");
        return;
      }

      const res = await getIncomingReferrals(diagnosticId);
      setReferrals(res.data || []);
    } catch (err) {
      console.error(
        "Failed to load incoming referrals",
        err
      );
      setError("Failed to load incoming referrals");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reload when diagnosticId changes
   */
  useEffect(() => {
    loadReferrals();
  }, [diagnosticId]);

  /**
   * Accept / Reject referral
   */
  const onUpdateStatus = async (status) => {
    try {
      await updateReferralStatus(
        selectedReferral.referralId,
        status
      );

      setSelectedReferral(null);
      loadReferrals();
    } catch (err) {
      console.error(
        "Failed to update referral status",
        err
      );
      alert("Failed to update referral status");
    }
  };

  return (
    <div className="p-6 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold">
          Incoming Referrals (Diagnostic)
        </h2>
        <p className="text-sm text-gray-500">
          Referrals sent by clinics for diagnostic services
        </p>
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="flex-1 overflow-y-auto bg-white rounded-xl shadow border">
        {loading ? (
          <div className="p-6 text-center text-gray-500">
            Loading referrals...
          </div>
        ) : referrals.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No incoming referrals
          </div>
        ) : (
          <IncomingReferralTable
            data={referrals}
            onAction={setSelectedReferral}
          />
        )}
      </div>

      {/* Status Update Modal */}
      {selectedReferral && (
        <UpdateReferralStatusModal
          referral={selectedReferral}
          onClose={() => setSelectedReferral(null)}
          onUpdate={onUpdateStatus}
        />
      )}
    </div>
  );
}
