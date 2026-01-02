import React from "react";

export default function LabStats({ tests }) {
  const total = tests.length;
  const pending = tests.filter(t => t.status === "Pending").length;
  const completed = tests.filter(t => t.status === "Completed").length;

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="p-4 bg-blue-50 border rounded">Total: {total}</div>
      <div className="p-4 bg-yellow-50 border rounded">Pending: {pending}</div>
      <div className="p-4 bg-green-50 border rounded">Completed: {completed}</div>
    </div>
  );
}
