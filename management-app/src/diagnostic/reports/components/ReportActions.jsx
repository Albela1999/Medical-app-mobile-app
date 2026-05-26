import React from "react";
import { Eye, Download, Send, Trash } from "lucide-react";

export default function ReportActions({ onView, onDownload, onSend, onDelete }) {
  return (
    <div className="flex items-center gap-3">
      <Eye
        size={15}
        className="text-blue-600 cursor-pointer hover:scale-110 transition"
        onClick={onView}
      />
      <Download
        size={15}
        className="text-green-600 cursor-pointer hover:scale-110 transition"
        onClick={onDownload}
      />
      <Send
        size={15}
        className="text-purple-600 cursor-pointer hover:scale-110 transition"
        onClick={onSend}
      />
      {onDelete ? (
        <Trash
          size={15}
          className="text-red-600 cursor-pointer hover:scale-110 transition"
          onClick={onDelete}
        />
      ) : (
        // show placeholder dash where delete icon would normally appear
        <span className="text-gray-400">-</span>
      )}
    </div>
  );
}
