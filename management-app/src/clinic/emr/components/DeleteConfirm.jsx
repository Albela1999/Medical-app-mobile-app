import React from "react";

export default function DeleteConfirm({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50 pointer-events-auto"
      onClick={onClose} // click outside closes
    >
      <div
        className="bg-white p-6 rounded-xl w-80 shadow-xl pointer-events-auto"
        onClick={(e) => e.stopPropagation()} // prevent backdrop click
      >
        <h2 className="text-lg font-semibold mb-4">Delete EMR Record?</h2>

        <p className="text-sm mb-4">
          Are you sure you want to delete this record?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-1 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
