import React from "react";
import ReportStatusBadge from "./ReportStatusBadge";
import ReportActions from "./ReportActions";
import { formatTime } from "../utils/formatTime";

export default function ReportRow({ report, even, onView, onDownload, onSend, onDelete }) {
  return (
    <tr
      className={`
        ${even ? "bg-gray-50" : "bg-white"}
        hover:bg-blue-50 transition cursor-pointer
      `}
    >
      <td className="p-3">{report.reportCode}</td>
      <td className="p-3">{report.testRequestId || "-"}</td>
      <td className="p-3">{report.patientCode || "-"}</td>
      <td className="p-3">{report.patientName}</td>
      <td className="p-3">{report.testName}</td>
      <td className="p-3">{formatTime(report.generatedAt)}</td>
      <td className="p-3">
        <ReportStatusBadge status={report.status} />
      </td>
      <td className="p-3">
        <ReportActions
          onView={() => onView(report)}
          onDownload={() => onDownload(report)}
          onSend={() => onSend(report)}
          onDelete={() => onDelete(report)}
        />
      </td>
    </tr>
  );
}
