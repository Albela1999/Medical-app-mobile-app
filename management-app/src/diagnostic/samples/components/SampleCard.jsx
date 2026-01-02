export default function SampleCard({
  sample,
  even,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <tr className={even ? "bg-gray-50" : "bg-white"}>
      <td className="p-3">{sample.sampleId}</td>
      <td className="p-3">{sample.patientName}</td>
      <td className="p-3">{sample.testName}</td>
      <td className="p-3">{sample.sampleType}</td>
      <td className="p-3">{sample.collectionTime || "-"}</td>
      <td className="p-3">
        <span className="px-2 py-1 rounded text-sm bg-blue-100 text-blue-700">
          {sample.status}
        </span>
      </td>
      <td className="p-3 flex gap-2">
        <button onClick={onView} title="View">👁️</button>
        <button onClick={onEdit} title="Edit">✏️</button>
        <button onClick={onDelete} title="Delete" className="text-red-600">
          🗑️
        </button>
      </td>
    </tr>
  );
}
