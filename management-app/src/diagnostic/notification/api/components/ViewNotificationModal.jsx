import { FiX } from "react-icons/fi";
import { useState, useEffect } from "react";
import { markAsRead } from "../notificationApi";

export default function ViewNotificationModal({ data, onClose }) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Mark as read when modal opens
    if (data?.status === "unread") {
      markAsRead(data.id).catch(err => console.error("Failed to mark as read", err));
    }
  }, [data]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Notification Details</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* ID and Type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notification ID
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border">{data?.id || "N/A"}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border capitalize">
                {data?.type || "N/A"}
              </p>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <p className="text-gray-900 bg-gray-50 p-3 rounded border whitespace-pre-wrap">
              {data?.message || "N/A"}
            </p>
          </div>

          {/* Description */}
          {data?.description && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <p className="text-gray-700 bg-gray-50 p-3 rounded border whitespace-pre-wrap">
                {data.description}
              </p>
            </div>
          )}

          {/* Status and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border capitalize">
                {data?.status || "N/A"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border capitalize">
                {data?.priority || "N/A"}
              </p>
            </div>
          </div>

          {/* Recipient */}
          {data?.recipient && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border">
                {data.recipient}
              </p>
            </div>
          )}

          {/* Timestamps */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Created At
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border text-sm">
                {data?.createdAt ? new Date(data.createdAt).toLocaleString() : "N/A"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Updated At
              </label>
              <p className="text-gray-900 bg-gray-50 p-3 rounded border text-sm">
                {data?.updatedAt ? new Date(data.updatedAt).toLocaleString() : "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t p-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
