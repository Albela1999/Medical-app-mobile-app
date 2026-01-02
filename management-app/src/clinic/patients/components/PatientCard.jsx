import React from "react";
import { FiEye, FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

export default function PatientCard({
  patient,
  onView,
  onEdit,
  onDelete,
  onAddAppointment,
}) {
  const id = patient.patient_uuid;

  const first = patient.first_name || patient.firstName || "";
  const last = patient.last_name || patient.lastName || "";
  const name = `${first} ${last}`.trim() || "Unknown";
  const initial = first ? first.charAt(0).toUpperCase() : "U";

  const age = patient.age || "-";
  const gender = patient.gender || "-";
  const lastVisit = patient.last_visit_date || "N/A";
  const phone = patient.contact_phone || "";
  const medicalHistory = patient.medical_history || "";
  const allergies = patient.allergies || "";

  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl
        border border-sky-100
        bg-gradient-to-br from-sky-50 via-white to-blue-50

        shadow-md
        transition-all duration-300 ease-out
        hover:shadow-2xl
        hover:-translate-y-1
        hover:scale-[1.01]
      "
    >
      {/* Hover Gradient Overlay */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-0 hover:opacity-100
          transition-opacity duration-300
          bg-gradient-to-br from-blue-100/40 via-sky-100/30 to-indigo-100/40
        "
      />

      <div className="relative p-6 flex justify-between gap-6">
        {/* LEFT SECTION */}
        <div className="flex gap-5">
          {/* Avatar */}
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-lg font-bold text-indigo-600">
                {initial}
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-800">
                {name}
              </h3>

              {patient.abha_id && (
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                  ABHA
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500 mt-1">
              ID: {id} • Age: {age} • {gender}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Last Visit: {lastVisit}
            </p>

            {/* Medical History */}
            <div className="mt-4">
              <div className="text-sm font-medium text-gray-700">
                Medical History
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {medicalHistory ? (
                  medicalHistory.split(",").map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-rose-50 text-rose-700"
                    >
                      {t.trim()}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-400">
                    No significant history
                  </span>
                )}
              </div>
            </div>

            {/* Allergies */}
            <div className="mt-3">
              <div className="text-sm font-medium text-gray-700">
                Allergies
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {allergies ? (
                  allergies.split(",").map((a) => (
                    <span
                      key={a}
                      className="text-xs px-3 py-1 rounded-full bg-amber-50 text-amber-700"
                    >
                      {a.trim()}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-400">
                    No known allergies
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col items-end justify-between">
          {phone && (
            <div className="text-sm text-indigo-600 font-medium">
              📞 {phone}
            </div>
          )}

          <div className="flex flex-col gap-2 mt-4">
            <button
              onClick={onView}
              className="flex items-center gap-2 text-sm text-sky-600 hover:text-sky-800 transition"
            >
              <FiEye /> View
            </button>

            <button
              onClick={onEdit}
              className="flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-800 transition"
            >
              <FiEdit2 /> Edit
            </button>

            <button
              onClick={onDelete}
              className="flex items-center gap-2 text-sm text-red-600 hover:text-red-800 transition"
            >
              <FiTrash2 /> Delete
            </button>

            <button
              onClick={onAddAppointment}
              className="
                mt-3 flex items-center gap-2 justify-center
                px-4 py-2 rounded-xl
                bg-gradient-to-r from-indigo-500 to-blue-600
                hover:from-indigo-600 hover:to-blue-700
                text-white text-sm font-semibold
                shadow-md transition
              "
            >
              <FiPlus size={16} />
              Add Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
