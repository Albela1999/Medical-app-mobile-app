import React from "react";
import { FiEye, FiTrash2 } from "react-icons/fi";

export default function TeleconsultationTable({ data, onView, onDelete }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="text-gray-600 text-sm border-b">
          <th className="p-3">Patient</th>
          <th className="p-3">Doctor</th>
          <th className="p-3">Type</th>
          <th className="p-3">Status</th>
          <th className="p-3">Fee</th>
          <th className="p-3">Start</th>
          <th className="p-3">End</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {data.map((s) => (
          <tr key={s.sessionId} className="border-b text-sm">
            <td className="p-3">{s.patientName}</td>
            <td className="p-3">{s.doctorName}</td>
            <td className="p-3">{s.sessionType}</td>

            <td className="p-3">
              <span
                className={`px-2 py-1 rounded text-xs ${
                  s.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : s.status === "Cancelled"
                    ? "bg-red-100 text-red-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {s.status}
              </span>
            </td>

            <td className="p-3">₹{s.sessionFee}</td>
            <td className="p-3">{s.sessionStartTime}</td>
            <td className="p-3">{s.sessionEndTime ?? "-"}</td>

            <td className="p-3 flex gap-3">
              {/* FIXED: View works now */}
              <FiEye
                className="cursor-pointer hover:text-blue-600"
                onClick={() => onView(s)}
              />

              <FiTrash2
                className="cursor-pointer hover:text-red-600"
                onClick={() => onDelete(s.sessionId)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
