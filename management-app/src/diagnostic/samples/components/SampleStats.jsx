import React from "react";

export default function SampleStats({ stats }) {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      
      <div className="p-4 bg-blue-100 border border-blue-200 rounded-xl">
        <p className="text-sm text-gray-600">Collected Today</p>
        <h2 className="text-2xl font-bold text-blue-700">{stats.collectedToday}</h2>
      </div>

      <div className="p-4 bg-yellow-100 border border-yellow-200 rounded-xl">
        <p className="text-sm text-gray-600">Processing</p>
        <h2 className="text-2xl font-bold text-yellow-700">{stats.processing}</h2>
      </div>

      <div className="p-4 bg-red-100 border border-red-200 rounded-xl">
        <p className="text-sm text-gray-600">Rejected</p>
        <h2 className="text-2xl font-bold text-red-700">{stats.rejected}</h2>
      </div>

      <div className="p-4 bg-green-100 border border-green-200 rounded-xl">
        <p className="text-sm text-gray-600">Completed</p>
        <h2 className="text-2xl font-bold text-green-700">{stats.completed}</h2>
      </div>

    </div>
  );
}
