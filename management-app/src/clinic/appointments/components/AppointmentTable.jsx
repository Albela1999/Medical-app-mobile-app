import React from "react";
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";

const statusStyles = {
  CONFIRMED: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function AppointmentTable({
  appointments,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">

      {/* Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-700">

          {/* Header */}
          <thead className="bg-gradient-to-r from-sky-100 to-blue-100 sticky top-0 z-10">
            <tr className="text-gray-800 text-xs uppercase tracking-wide">
              <th className="px-5 py-3 text-left font-semibold">Time</th>
              <th className="px-5 py-3 text-left font-semibold">Patient</th>
              <th className="px-5 py-3 text-left font-semibold">Doctor</th>
              <th className="px-5 py-3 text-left font-semibold">Department</th>
              <th className="px-5 py-3 text-left font-semibold">Status</th>
              <th className="px-5 py-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {appointments.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-10 text-gray-400"
                >
                  No appointments found
                </td>
              </tr>
            )}

            {appointments.map((a, index) => (
              <tr
                key={a.appointmentId}
                className={`
                  border-b last:border-none
                  ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  hover:bg-sky-50 transition
                `}
              >
                <td className="px-5 py-4 font-medium">
                  {a.appointmentTime}
                </td>

                <td className="px-5 py-4">
                  <div className="font-medium text-gray-800">
                    {a.patientName || a.patientId}
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="font-medium text-gray-800">
                    {a.doctorName || a.doctorId}
                  </div>
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {a.department || "—"}
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`
                      px-3 py-1 rounded-full text-xs font-semibold
                      ${statusStyles[a.appointmentStatus] || "bg-gray-100 text-gray-600"}
                    `}
                  >
                    {a.appointmentStatus}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4 text-center space-x-3">
                  <button
                    onClick={() => onView(a)}
                    className="text-sky-600 hover:text-sky-800 transition"
                    title="View"
                  >
                    <FiEye size={16} />
                  </button>

                  <button
                    onClick={() => onEdit(a)}
                    className="text-emerald-600 hover:text-emerald-800 transition"
                    title="Edit"
                  >
                    <FiEdit2 size={16} />
                  </button>

                  <button
                    onClick={() => onDelete(a.appointmentId)}
                    className="text-red-600 hover:text-red-800 transition"
                    title="Delete"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
