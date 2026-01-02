import React from "react";

export default function ReportStats({ stats }) {
  return (
    <div className="grid grid-cols-4 gap-4 my-4">
      <div className="bg-blue-50 p-4 rounded-xl">
        <h4 className="text-sm">Reports Today</h4>
        <p className="text-3xl font-semibold">{stats.today}</p>
      </div>

      <div className="bg-green-50 p-4 rounded-xl">
        <h4 className="text-sm">Verified</h4>
        <p className="text-3xl font-semibold">{stats.verified}</p>
      </div>

      <div className="bg-yellow-50 p-4 rounded-xl">
        <h4 className="text-sm">Pending Review</h4>
        <p className="text-3xl font-semibold">{stats.pending}</p>
      </div>

      <div className="bg-red-50 p-4 rounded-xl">
        <h4 className="text-sm">Critical Values</h4>
        <p className="text-3xl font-semibold">{stats.critical}</p>
      </div>
    </div>
  );
}
