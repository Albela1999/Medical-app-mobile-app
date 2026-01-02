import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ApproveRejectModal({ open, onClose, onSubmit }) {
  const [reason, setReason] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-xl p-6 shadow-xl w-[450px]"
      >
        <h2 className="text-lg font-semibold mb-3">Reject Facility</h2>

        <textarea
          placeholder="Enter rejection reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full border rounded-lg p-3 text-sm"
          rows={4}
        />

        <div className="flex justify-end mt-4 gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-600 text-white"
          >
            Cancel
          </button>
          <button
            onClick={() => onSubmit(reason)}
            className="px-4 py-2 rounded-lg bg-red-600 text-white"
          >
            Reject
          </button>
        </div>
      </motion.div>
    </div>
  );
}
