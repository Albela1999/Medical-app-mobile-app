import React, { useState } from "react";

const STATUS_OPTIONS = [
  "REQUESTED",
  "ASSIGNED",
  "OUT_FOR_PICKUP",
  "SAMPLE_COLLECTED",
  "COMPLETED",
  "CANCELLED",
];

export default function HomeCollectionTable({
  data = [],
  onUpdate,
  onRefresh,
}) {
  const [loadingId, setLoadingId] = useState(null);

  // 🔒 Safety check
  if (!Array.isArray(data)) {
    return (
      <p className="text-red-500 text-sm">
        Failed to load home collection data
      </p>
    );
  }

  // 🟡 Empty state
  if (data.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No home collection requests found
      </div>
    );
  }

  // Assign handler
  const markAssigned = async (id) => {
    try {
      setLoadingId(id);

      await onUpdate(id, {
        collectionStatus: "ASSIGNED",
        phlebotomistName: "Staff A",
        phlebotomistPhone: "9999999999",
      });

      onRefresh();
    } catch (err) {
      console.error("Failed to assign home collection", err);
      alert("Failed to assign collection. Please try again.");
    } finally {
      setLoadingId(null);
    }
  };

  // Status change handler
  const updateStatus = async (id, status) => {
    try {
      setLoadingId(id);

      await onUpdate(id, {
        collectionStatus: status,
      });

      onRefresh();
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Failed to update status");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg">
      {/* 🔽 Scrollable container */}
      <div className="max-h-[420px] overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-100 text-sm sticky top-0 z-10">
            <tr>
              <th className="p-3 text-left">Test ID</th>
              <th className="p-3 text-left">Patient Code</th>
              <th className="p-3 text-left">Patient</th>
              <th className="p-3 text-left">Tests</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row) => (
              <tr
                key={row.collectionId || row.homeCollectionId}
                className="border-t hover:bg-gray-50 text-sm"
              >
                <td className="p-3 text-gray-600 font-mono text-xs">
                  {row.testRequestId || "-"}
                </td>
                <td className="p-3 text-gray-700">
                  {row.patientCode || "-"}
                </td>
                {/* Patient + Address */}
                <td className="p-3">
                  <div className="font-medium">
                    {row.patientName}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {row.patientAddress}
                  </div>
                </td>

                <td className="p-3 text-gray-700">
                  {row.testNames}
                </td>

                <td className="p-3">
                  {row.preferredDate || "-"}
                </td>

                {/* Status badge */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium
                      ${
                        row.collectionStatus === "REQUESTED"
                          ? "bg-yellow-100 text-yellow-700"
                          : row.collectionStatus === "ASSIGNED"
                          ? "bg-blue-100 text-blue-700"
                          : row.collectionStatus === "OUT_FOR_PICKUP"
                          ? "bg-purple-100 text-purple-700"
                          : row.collectionStatus === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : row.collectionStatus === "CANCELLED"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-600"
                      }
                    `}
                  >
                    {row.collectionStatus}
                  </span>
                </td>

                {/* Action */}
                <td className="p-3">
                  {row.collectionStatus === "REQUESTED" ? (
                    <button
                      disabled={loadingId === row.homeCollectionId}
                      onClick={() =>
                        markAssigned(row.homeCollectionId)
                      }
                      className={`text-blue-600 hover:underline
                        ${
                          loadingId === row.homeCollectionId
                            ? "opacity-50 cursor-not-allowed"
                            : ""
                        }
                      `}
                    >
                      {loadingId === row.homeCollectionId
                        ? "Assigning..."
                        : "Assign"}
                    </button>
                  ) : (
                    <select
                      className="border rounded px-2 py-1 text-sm"
                      value={row.collectionStatus}
                      disabled={loadingId === row.homeCollectionId}
                      onChange={(e) =>
                        updateStatus(
                          row.homeCollectionId,
                          e.target.value
                        )
                      }
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
