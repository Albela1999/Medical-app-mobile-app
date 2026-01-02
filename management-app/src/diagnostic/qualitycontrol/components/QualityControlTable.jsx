import React, { useState } from "react";

export default function QualityControlTable({
  data = [],
  onDelete,
}) {
  const [deletingId, setDeletingId] = useState(null);

  if (!Array.isArray(data)) {
    return (
      <p className="text-red-500 text-sm">
        Failed to load quality control data
      </p>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No quality control records found
      </div>
    );
  }

  const handleDelete = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this QC record?"
    );
    if (!confirm) return;

    try {
      setDeletingId(id);
      await onDelete(id);
    } catch (err) {
      alert("Failed to delete QC record");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-h-[520px] overflow-y-auto border rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 sticky top-0 z-10">
          <tr>
            <th className="p-3 text-left">Type</th>
            <th className="p-3 text-left">Parameter</th>
            <th className="p-3 text-left">Equipment</th>
            <th className="p-3 text-left">Observed</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Checked Date</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr
              key={row.qcId}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-3">{row.qcType}</td>
              <td className="p-3">{row.parameterName}</td>
              <td className="p-3">{row.equipmentName}</td>
              <td className="p-3">{row.observedValue}</td>

              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium
                    ${
                      row.qcStatus === "PASSED"
                        ? "bg-green-100 text-green-700"
                        : row.qcStatus === "FAILED"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }
                  `}
                >
                  {row.qcStatus}
                </span>
              </td>

              <td className="p-3">{row.checkedDate}</td>

              {/* ✅ DELETE ACTION */}
              <td className="p-3">
                <button
                  disabled={deletingId === row.qcId}
                  onClick={() => handleDelete(row.qcId)}
                  className={`text-red-600 hover:underline
                    ${
                      deletingId === row.qcId
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }
                  `}
                >
                  {deletingId === row.qcId ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
