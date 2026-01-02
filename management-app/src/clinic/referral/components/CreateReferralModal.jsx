import { useState } from "react";
import { createReferral } from "../api/referralApi";

/**
 * =====================================================
 * TEMPORARY SETUP (DEV MODE)
 * -----------------------------------------------------
 * Since authentication is NOT implemented yet,
 * we hardcode a Clinic ID for referral creation.
 *
 * 🔁 FUTURE:
 * Replace DUMMY_CLINIC_ID with:
 *   authUser.clinicId
 * or
 *   localStorage.getItem("clinicId")
 *
 * DO NOT hardcode this in backend.
 * =====================================================
 */
const DUMMY_CLINIC_ID =
  "9613206a-e6c1-4169-b599-4e41f7f837db";

export default function CreateReferralModal({
  onClose,
  onSuccess,
}) {
  const [data, setData] = useState({
    // 🔹 WHO is referring (Clinic)
    referredByType: "CLINIC",

    // 🔴 TEMP: hardcoded clinic ID (dev only)
    referredById:
      localStorage.getItem("clinicId") ||
      DUMMY_CLINIC_ID,

    // 🔹 WHERE referral goes (Diagnostic)
    referredToType: "DIAGNOSTIC",

    // 🔴 Must match hardcoded diagnostic ID
    // used in DiagnosticIncomingReferrals.jsx
    referredToId: "",

    // 🔹 Patient details
    patientName: "",
    patientPhone: "",

    // 🔹 Service details
    serviceType: "LAB_TEST",
    serviceName: "",

    // 🔹 Commission (can be NONE / FIXED / PERCENTAGE)
    commissionType: "PERCENTAGE",
    commissionValue: 10,
  });

  /**
   * Submit referral to backend
   */
  const submit = async () => {
    // Basic validation
    if (!data.referredToId || !data.patientName || !data.serviceName) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await createReferral(data);

      // Refresh parent list
      onSuccess();

      // Close modal
      onClose();
    } catch (err) {
      console.error("Referral creation failed", err);
      alert("Failed to create referral");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[420px] shadow-xl">
        <h3 className="text-lg font-semibold mb-4">
          Create Referral
        </h3>

        {/* Diagnostic Center ID */}
        {/* ⚠️ For now, manually paste the diagnostic UUID */}
        <input
          placeholder="Diagnostic Center ID"
          className="input"
          value={data.referredToId}
          onChange={e =>
            setData({
              ...data,
              referredToId: e.target.value,
            })
          }
        />

        {/* Patient Name */}
        <input
          placeholder="Patient Name"
          className="input mt-2"
          value={data.patientName}
          onChange={e =>
            setData({
              ...data,
              patientName: e.target.value,
            })
          }
        />

        {/* Patient Phone */}
        <input
          placeholder="Patient Phone"
          className="input mt-2"
          value={data.patientPhone}
          onChange={e =>
            setData({
              ...data,
              patientPhone: e.target.value,
            })
          }
        />

        {/* Service Name */}
        <input
          placeholder="Test / Service Name"
          className="input mt-2"
          value={data.serviceName}
          onChange={e =>
            setData({
              ...data,
              serviceName: e.target.value,
            })
          }
        />

        {/* Commission */}
        <div className="flex gap-2 mt-2">
          <select
            className="input"
            value={data.commissionType}
            onChange={e =>
              setData({
                ...data,
                commissionType: e.target.value,
              })
            }
          >
            <option value="PERCENTAGE">Percentage</option>
            <option value="FIXED">Fixed</option>
            <option value="NONE">None</option>
          </select>

          <input
            type="number"
            placeholder="Commission"
            className="input"
            value={data.commissionValue}
            onChange={e =>
              setData({
                ...data,
                commissionValue: Number(e.target.value),
              })
            }
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={onClose}
            className="w-1/2 border rounded-lg py-2"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            className="w-1/2 bg-blue-600 text-white py-2 rounded-lg"
          >
            Create Referral
          </button>
        </div>
      </div>
    </div>
  );
}
