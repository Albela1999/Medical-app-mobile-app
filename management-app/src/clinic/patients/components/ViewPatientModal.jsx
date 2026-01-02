import React from "react";

export default function ViewPatientModal({ patient, onClose }) {
  if (!patient) return null;

  const name = `${patient.first_name || ""} ${patient.last_name || ""}`.trim();

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[560px] p-6 rounded-lg shadow-lg">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">{name}</h3>
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-gray-700">
          <div><strong>ID:</strong> {patient.patient_uuid}</div>
          <div><strong>Age / Gender:</strong> {patient.age || "-"} / {patient.gender || "-"}</div>
          <div><strong>Phone:</strong> {patient.contact_phone || "-"}</div>
          <div><strong>ABHA:</strong> {patient.abha_id || "-"}</div>
          <div><strong>Medical History:</strong> {patient.medical_history || "No significant history"}</div>
          <div><strong>Allergies:</strong> {patient.allergies || "No known allergies"}</div>
        </div>

        <div className="flex justify-end mt-5">
          <button onClick={onClose} className="px-4 py-2 bg-indigo-600 text-white rounded">Close</button>
        </div>
      </div>
    </div>
  );
}
