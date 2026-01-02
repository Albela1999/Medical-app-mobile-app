import React from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function EmrTableRow({ record, onView, onEdit, onDelete }) {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-3 font-medium">{record.patientName}</td>
      <td className="p-3">{record.doctorName}</td>
      <td className="p-3">{record.visitDate}</td>
      <td className="p-3">
        <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm">{record.diagnosis || "—"}</span>
      </td>
      <td className="p-3 text-center">
        <div className="inline-flex items-center gap-3">
          <Eye className="w-5 h-5 text-blue-600 cursor-pointer" onClick={() => onView(record)} title="View" />
          <Pencil className="w-5 h-5 text-green-600 cursor-pointer" onClick={() => onEdit(record)} title="Edit" />
          <Trash2 className="w-5 h-5 text-red-600 cursor-pointer" onClick={() => onDelete(record.id)} title="Delete" />
        </div>
      </td>
    </tr>
  );
}
