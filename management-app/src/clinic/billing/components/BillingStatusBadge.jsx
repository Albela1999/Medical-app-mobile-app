import React from "react";

export default function BillingStatusBadge({ status }) {
  const color =
    status === "Paid"
      ? "bg-green-100 text-green-700"
      : status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : status === "Overdue"
      ? "bg-red-100 text-red-700"
      : "bg-gray-200 text-gray-600";

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${color}`}>
      {status}
    </span>
  );
}
