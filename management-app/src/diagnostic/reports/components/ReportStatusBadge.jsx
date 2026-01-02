import React from "react";
import { reportStatusClasses } from "../utils/reportStatusClasses";

export default function ReportStatusBadge({ status }) {
  return (
    <span
      className={`px-3 py-1 text-xs rounded-full ${reportStatusClasses[status]}`}
    >
      {status}
    </span>
  );
}
