import { Eye, Edit, Trash2 } from "lucide-react";

export default function SampleCard({
  sample,
  even,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  return (
    <tr className={even ? "bg-gray-50" : "bg-white"}>
      <td className="p-3">{sample.testRequestId || "-"}</td>
      <td className="p-3">{sample.patientCode || "-"}</td>
      <td className="p-3">{sample.patientName}</td>
      <td className="p-3">{sample.testName}</td>
      <td className="p-3">{sample.sampleType}</td>
      <td className="p-3">{sample.collectionTime || "-"}</td>
      <td className="p-3">
        <select
          value={sample.status}
          onChange={(e) => onStatusChange && onStatusChange(sample.sampleId, e.target.value)}
          className={`px-2 py-1 rounded text-sm border focus:outline-none focus:ring-1 ${
            sample.status === "COMPLETED" ? "bg-green-100 text-green-800 border-green-200" :
            sample.status === "REJECTED" ? "bg-red-100 text-red-800 border-red-200" :
            sample.status === "PROCESSING" ? "bg-yellow-100 text-yellow-800 border-yellow-200" :
            "bg-blue-100 text-blue-800 border-blue-200"
          }`}
        >
          <option value="PENDING">Pending</option>
          <option value="COLLECTED">Collected</option>
          <option value="PROCESSING">Processing</option>
          <option value="COMPLETED">Completed</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </td>
      <td className="p-3 flex gap-2">
        <button onClick={onView} title="View" className="text-blue-600 hover:text-blue-800">
          <Eye size={16} />
        </button>
        <button onClick={onEdit} title="Edit" className="text-green-600 hover:text-green-800">
          <Edit size={16} />
        </button>
        <button onClick={onDelete} title="Delete" className="text-red-600 hover:text-red-800">
          <Trash2 size={16} />
        </button>
      </td>
    </tr>
  );
}
