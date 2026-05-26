import React, { useEffect, useState } from "react";
import { getReport } from "../api/reportApi";
import { useParams } from "react-router-dom";

export default function ViewReport() {
  const { id } = useParams();
  const [report, setReport] = useState(null);

  useEffect(() => {
    getReport(id).then((res) => setReport(res.data));
  }, [id]);

  if (!report) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Report Details</h2>

      <div className="bg-white p-6 rounded-xl shadow">
        <p><b>Patient:</b> {report.patientName}</p>
        <p><b>Test:</b> {report.testName}</p>
        <p><b>Status:</b> {report.status}</p>
        <p><b>Generated At:</b> {new Date(report.generatedAt).toString()}</p>
      </div>
    </div>
  );
}
