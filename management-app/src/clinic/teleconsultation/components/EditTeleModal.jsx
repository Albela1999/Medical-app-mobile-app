import React, { useState } from "react";
import { updateSession } from "../api/teleApi";

export default function EditTeleModal({ isOpen, onClose, data, onUpdated }) {
  const [status, setStatus] = useState(data.status);
  const [fee, setFee] = useState(data.sessionFee);

  const handleSubmit = async () => {
    await updateSession(data.sessionId, {
      ...data,
      status,
      sessionFee: fee
    });
    onUpdated();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Edit Session</h2>

        <label className="block text-sm mb-2">Status</label>
        <select
          className="w-full border px-3 py-2 rounded mb-4"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Scheduled</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        <label className="block text-sm mb-2">Fee</label>
        <input
          type="number"
          className="w-full border px-3 py-2 rounded mb-4"
          value={fee}
          onChange={(e) => setFee(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="bg-purple-600 text-white px-4 py-2 rounded"
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
