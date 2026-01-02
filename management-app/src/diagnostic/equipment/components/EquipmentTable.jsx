const STATUS_OPTIONS = [
  "OPERATIONAL",
  "UNDER_MAINTENANCE",
  "DUE_FOR_CALIBRATION",
];

export default function EquipmentTable({ data, onUpdate, onRefresh }) {
  if (!Array.isArray(data)) {
    return <p className="text-red-500">Failed to load equipment</p>;
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Scroll container */}
      <div className="max-h-[420px] overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-100 sticky top-0 z-10 text-sm">
            <tr>
              <th className="p-3 text-left">Code</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Model</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Last Calibration</th>
              <th className="p-3 text-left">Next Service</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row) => {
              const isCalibrationSoon =
                row.status === "DUE_FOR_CALIBRATION";

              return (
                <tr
                  key={row.equipmentId}
                  className="border-t text-sm hover:bg-gray-50"
                >
                  <td className="p-3 font-medium">{row.equipmentCode}</td>
                  <td className="p-3">{row.equipmentName}</td>
                  <td className="p-3 text-gray-600">{row.model}</td>

                  {/* Status Badge */}
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium
                        ${
                          row.status === "OPERATIONAL"
                            ? "bg-green-100 text-green-700"
                            : row.status === "UNDER_MAINTENANCE"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }
                      `}
                    >
                      {row.status.replaceAll("_", " ")}
                    </span>
                  </td>

                  <td className="p-3">{row.lastCalibrationDate || "-"}</td>

                  {/* 🔔 Calibration Reminder Badge */}
                  <td className="p-3">
                    {row.nextServiceDate}
                    {isCalibrationSoon && (
                      <span className="ml-2 text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                        Calibration Due
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="p-3">
                    <select
                      className="border rounded px-2 py-1 text-sm"
                      value={row.status}
                      onChange={(e) =>
                        onUpdate(row.equipmentId, {
                          status: e.target.value,
                        }).then(onRefresh)
                      }
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
