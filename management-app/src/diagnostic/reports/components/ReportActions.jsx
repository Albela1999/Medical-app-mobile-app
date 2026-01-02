import React from "react";
import { Eye, Download, Send } from "lucide-react";

export default function ReportActions({ onView, onDownload, onSend }) {
  return (
    <div className="flex items-center gap-3">
      <Eye
        className="text-blue-600 cursor-pointer hover:scale-110 transition"
        onClick={onView}
      />
      <Download
        className="text-green-600 cursor-pointer hover:scale-110 transition"
        onClick={onDownload}
      />
      <Send
        className="text-purple-600 cursor-pointer hover:scale-110 transition"
        onClick={onSend}
      />
    </div>
  );
}
