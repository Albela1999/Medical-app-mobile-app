import React from "react";
import { FiX } from "react-icons/fi";

export default function ViewTeleModal({ session, onClose }) {
  if (!session) return null;

  const formatDate = (d) => {
    if (!d) return "-";
    try {
      return new Date(d).toLocaleString();
    } catch {
      return d;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-[420px] relative">

        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
          onClick={onClose}
        >
          <FiX size={22} />
        </button>

        <h2 className="text-xl font-semibold mb-4">Session Details</h2>

        <div className="space-y-3 text-sm">

          <div>
            <strong>Patient:</strong>
            <div>{session.patientName}</div>
          </div>

          <div>
            <strong>Doctor:</strong>
            <div>{session.doctorName}</div>
          </div>

          <div>
            <strong>Type:</strong>
            <div>{session.sessionType}</div>
          </div>

          <div>
            <strong>Status:</strong>
            <div>{session.status}</div>
          </div>

          <div>
            <strong>Fee:</strong>
            <div>₹{session.sessionFee}</div>
          </div>

          <div>
            <strong>Start Time:</strong>
            <div>{formatDate(session.sessionStartTime)}</div>
          </div>

          <div>
            <strong>End Time:</strong>
            <div>{formatDate(session.sessionEndTime)}</div>
          </div>

          <div>
            <strong>Notes:</strong>
            <div>{session.notes || "-"}</div>
          </div>

        </div>
      </div>
    </div>
  );
}
