import React, { useEffect, useState } from "react";
import { getReports, downloadReport, sendReport, deleteReport } from "../api/reportApi";
import ReportStats from "../components/ReportStats";
import ReportRow from "../components/ReportRow";
import GenerateReportModal from "../components/GenerateReportModal";
import ViewReportModal from "../components/ViewReportModal";

export default function ReportList() {
  const [reports, setReports] = useState([]);
  const [open, setOpen] = useState(false);
  const [viewReport, setViewReport] = useState(null);

  const load = async () => {
    const res = await getReports();
    setReports(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const stats = {
    today: reports.length,
    verified: reports.filter((r) => r.status === "Completed").length,
    pending: reports.filter((r) => r.status === "Pending").length,
    critical: reports.filter((r) => r.status === "Critical").length,
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Report Generation</h2>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setOpen(true)}
        >
          Generate Report
        </button>
      </div>

      <ReportStats stats={stats} />

      <div className="bg-white rounded-xl shadow overflow-hidden mt-4">
        <div className="max-h-[400px] overflow-y-auto overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 sticky top-0 shadow">
              <tr>
                <th className="p-3">Report ID</th>
                <th className="p-3">Test ID</th>
                <th className="p-3">Patient Code</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Test</th>
                <th className="p-3">Time</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report, i) => (
                <ReportRow
                  key={report.reportId}
                  report={report}
                  even={i % 2 === 0}
                  onView={(report) => {
                    setViewReport(report);
                  }}
                  onDownload={async (report) => {
                    try {
                      const res = await downloadReport(report.reportId);
                      const url = window.URL.createObjectURL(new Blob([res.data]));
                      const link = document.createElement("a");
                      link.href = url;
                      link.setAttribute("download", `report-${report.reportCode}.pdf`);
                      document.body.appendChild(link);
                      link.click();
                      link.remove();
                    } catch (err) {
                      console.error("Download failed", err);
                      alert("Failed to download report");
                    }
                  }}
                  onSend={async (report) => {
                    const email = prompt("Enter email to send report to:", "patient@example.com");
                    if (email) {
                      try {
                        await sendReport(report.reportId, email);
                        alert("Report sent successfully!");
                      } catch (err) {
                        console.error("Send failed", err);
                        alert("Failed to send report");
                      }
                    }
                  }}
                  onDelete={async (report) => {
                    if (window.confirm("Are you sure you want to delete this report?")) {
                      try {
                        await deleteReport(report.reportId);
                        alert("Report deleted");
                        load();
                      } catch (err) {
                        console.error("Delete failed", err);
                        alert("Failed to delete report");
                      }
                    }
                  }}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <GenerateReportModal
          onClose={() => setOpen(false)}
          onSuccess={load}
        />
      )}

      {viewReport && (
        <ViewReportModal
          report={viewReport}
          onClose={() => setViewReport(null)}
        />
      )}
    </div>
  );
}
