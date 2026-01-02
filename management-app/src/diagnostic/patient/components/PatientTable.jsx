import React from "react";

export default function PatientTable({ patients = [], onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm border">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr className="text-sm text-gray-700">
            <th className="px-4 py-3 text-left">Patient Code</th>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-center">Age</th>
            <th className="px-4 py-3 text-center">Phone</th>
            <th className="px-4 py-3 text-center">Last Visit</th>
            <th className="px-4 py-3 text-center">Tests Done</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center py-6 text-gray-500">
                No patients found
              </td>
            </tr>
          )}

          {patients.map((p) => (
            <tr key={p.patientId} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3">{p.patientCode}</td>
              <td className="px-4 py-3 font-medium">{p.name}</td>
              <td className="px-4 py-3 text-center">{p.age}</td>
              <td className="px-4 py-3 text-center">{p.phone}</td>
              <td className="px-4 py-3 text-center">
                {p.lastVisitDate || "-"}
              </td>
              <td className="px-4 py-3 text-center">{p.testsDone}</td>
              <td className="px-4 py-3 text-center space-x-3">
                <button
                  onClick={() => onEdit(p)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(p.patientId)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
