import React from "react";
import { FiEdit2, FiTrash2, FiEye, FiArrowUp, FiArrowDown } from "react-icons/fi";

export default function MedicineTable({
  data,
  onEdit,
  onDelete,
  onView,
  sortBy,
  direction,
  onSort,
}) {
  const getStatusColor = (status) => {
    if (status === "Expired") return "bg-red-100 text-red-600";
    if (status === "Low Stock") return "bg-yellow-100 text-yellow-600";
    return "bg-green-100 text-green-600";
  };

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return <FiArrowUp className="opacity-30" />;
    return direction === "asc" ? (
      <FiArrowUp className="text-blue-500" />
    ) : (
      <FiArrowDown className="text-blue-500" />
    );
  };

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="text-gray-600 text-sm border-b">
          <th className="p-3 cursor-pointer" onClick={() => onSort("medicineName")}>
            Medicine <SortIcon field="medicineName" />
          </th>
          <th className="p-3">Strength</th>
          <th className="p-3 cursor-pointer" onClick={() => onSort("stock")}>
            Stock <SortIcon field="stock" />
          </th>
          <th className="p-3">Min. Stock</th>
          <th className="p-3 cursor-pointer" onClick={() => onSort("unitPrice")}>
            Unit Price <SortIcon field="unitPrice" />
          </th>
          <th className="p-3 cursor-pointer" onClick={() => onSort("expiryDate")}>
            Expiry <SortIcon field="expiryDate" />
          </th>
          <th className="p-3">Status</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {data.map((med) => (
          <tr key={med.id} className="border-b text-sm hover:bg-gray-50">
            <td className="p-3">
              <div className="font-medium text-gray-800">{med.medicineName}</div>
              <div className="text-xs text-gray-500">{med.manufacturer}</div>
            </td>
            <td className="p-3">{med.strength}</td>
            <td className="p-3 font-semibold">{med.stock}</td>
            <td className="p-3">{med.minStock}</td>
            <td className="p-3">₹{med.unitPrice}</td>
            <td className="p-3">{med.expiryDate}</td>

            <td className="p-3">
              <span className={`px-2 py-1 rounded text-xs ${getStatusColor(med.status)}`}>
                {med.status}
              </span>
            </td>

            <td className="p-3 flex gap-3 text-gray-600">
              <FiEye
                className="cursor-pointer hover:text-blue-600"
                onClick={() => onView(med.id)}
              />
              <FiEdit2
                className="cursor-pointer hover:text-green-600"
                onClick={() => onEdit(med.id)}
              />
              <FiTrash2
                className="cursor-pointer hover:text-red-600"
                onClick={() => onDelete(med.id)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
