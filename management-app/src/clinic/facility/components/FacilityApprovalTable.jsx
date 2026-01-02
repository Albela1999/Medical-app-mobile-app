import React from "react";

export default function FacilityApprovalTable({ facilities, onApprove, onReject, onView }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100 text-gray-600 text-sm">
          <th className="p-3">Name</th>
          <th className="p-3">Type</th>
          <th className="p-3">Email</th>
          <th className="p-3">Phone</th>
          <th className="p-3">City</th>
          <th className="p-3">Registered At</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {facilities.map((f) => (
          <tr key={f.id} className="border-b hover:bg-gray-50">
            <td className="p-3">{f.facilityName}</td>
            <td className="p-3">{f.facilityType}</td>
            <td className="p-3">{f.email}</td>
            <td className="p-3">{f.phone}</td>
            <td className="p-3">{f.city}</td>
            <td className="p-3">{f.createdAt}</td>

            <td className="p-3 flex gap-2">
              <button
                className="px-3 py-1 rounded bg-green-600 text-white"
                onClick={() => onApprove(f.id)}
              >
                Approve
              </button>

              <button
                className="px-3 py-1 rounded bg-red-600 text-white"
                onClick={() => onReject(f.id)}
              >
                Reject
              </button>

              <button
                className="px-3 py-1 rounded bg-gray-700 text-white"
                onClick={() => onView(f.id)}
              >
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
