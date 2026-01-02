import React from "react";
import { deleteLabTest } from "../api/labApi";

export default function LabCard({ test, onEdit, onDeleteSuccess }) {
  const handleDelete = async () => {
    if (!window.confirm("Delete this lab test?")) return;

    try {
      await deleteLabTest(test.test_id); // UUID string
      onDeleteSuccess();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete lab test");
    }
  };

  return (
    <div
      className="
        mx-[50px]            /* 👈 reduces size from left & right */

        relative overflow-hidden
        rounded-xl
        border border-sky-100
        bg-gradient-to-br from-sky-50 via-white to-blue-50

        shadow-md
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:scale-[1.02]
        hover:shadow-xl
      "
    >
      {/* Hover Blue Gradient Overlay */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-0 hover:opacity-100
          transition-opacity duration-300
          bg-gradient-to-br from-blue-100/40 via-sky-100/30 to-indigo-100/40
        "
      />

      <div className="relative p-4">
        <div className="flex justify-between items-start">
          {/* LEFT INFO */}
          <div>
            <h3 className="font-semibold text-gray-800">
              {test.patient_name}
            </h3>

            <p className="text-sm text-gray-700 mt-1">
              {test.test_type}
            </p>

            <p className="text-sm mt-1 text-gray-600">
              Cost: ₹{test.charged_cost}
            </p>

            <span className="inline-block mt-2 text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-full">
              {test.status}
            </span>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-2">
            <button
              className="text-sm font-medium text-sky-600 hover:text-sky-800 transition"
              onClick={() => onEdit(test)}
            >
              Edit
            </button>

            <button
              className="text-sm font-medium text-red-600 hover:text-red-800 transition"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
