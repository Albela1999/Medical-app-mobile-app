import React from "react";

export default function TeleStats({ today, completed, revenue }) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">

      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Today's Sessions</p>
        <h2 className="text-3xl font-bold">{today}</h2>
      </div>

      <div className="bg-green-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Completed</p>
        <h2 className="text-3xl font-bold text-green-700">{completed}</h2>
      </div>

      <div className="bg-purple-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Total Revenue</p>
        <h2 className="text-3xl font-bold text-purple-700">₹{revenue}</h2>
      </div>

    </div>
  );
}
