import React from "react";
import { X, Calendar, User, FileText, CheckCircle, Info } from "lucide-react";
import { formatTime } from "../utils/formatTime";

export default function ViewReportModal({ report, onClose }) {
  if (!report) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <FileText size={20} />
            <h3 className="text-lg font-semibold">Report Details</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-blue-700 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Info size={14} /> Report ID
              </p>
              <p className="font-medium text-gray-900">{report.reportCode || report.reportId}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <CheckCircle size={14} /> Status
              </p>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                report.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                report.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                'bg-blue-100 text-blue-700'
              }`}>
                {report.status}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 bg-blue-50 text-blue-600 rounded-lg">
                <User size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Patient Name</p>
                <p className="font-semibold text-gray-900">{report.patientName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 bg-purple-50 text-purple-600 rounded-lg">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Test Performed</p>
                <p className="font-semibold text-gray-900">{report.testName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 bg-green-50 text-green-600 rounded-lg">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Generated On</p>
                <p className="font-semibold text-gray-900">{formatTime(report.generatedAt)}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-gray-500 mb-2">Verified By</p>
            <p className="text-gray-900 font-medium bg-gray-50 p-2 rounded-lg">
              {report.verifiedBy || "Not verified yet"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Doctor Notes</p>
            <div className="bg-gray-50 p-3 rounded-lg text-gray-700 text-sm italic min-h-[80px]">
              {report.doctorNotes || "No notes available for this report."}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
