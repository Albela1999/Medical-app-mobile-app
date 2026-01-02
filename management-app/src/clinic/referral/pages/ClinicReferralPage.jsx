import { useEffect, useState } from "react";
import { getSentReferrals } from "../api/referralApi";
import ReferralTable from "../components/ReferralTable";
import CreateReferralModal from "../components/CreateReferralModal";
import { FiPlus } from "react-icons/fi";

export default function ClinicReferralPage() {
  const clinicId = "52e63614-ef0f-41d2-9e63-a0da38f218cb"; // ✅ REAL UUID

  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getSentReferrals(clinicId);
      setData(res.data || []);
    } catch (err) {
      console.error("Referral API failed", err);
      setError("Failed to load referrals");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] p-6 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Referrals</h2>

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <FiPlus /> Create Referral
        </button>
      </div>

      {/* Content */}
      {loading && <div className="text-gray-500">Loading...</div>}

      {error && (
        <div className="text-red-600 bg-red-50 p-3 rounded">
          {error}
        </div>
      )}

      {!loading && !error && <ReferralTable data={data} />}

      {open && (
        <CreateReferralModal
          onClose={() => setOpen(false)}
          onSuccess={load}
        />
      )}
    </div>
  );
}
