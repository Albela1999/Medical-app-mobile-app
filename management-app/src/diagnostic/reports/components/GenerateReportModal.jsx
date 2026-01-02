import React, { useState } from "react";
import { createReport } from "../api/reportApi";

export default function GenerateReportModal({ onClose, onSuccess }) {
  const [data, setData] = useState({
    patientName: "",
    testName: "",
    verifiedBy: "",
    doctorNotes: ""
  });

  const submit = async () => {
    try {
      await createReport(data);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Report Create Error:", err);
      alert("Something went wrong while creating the report.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[400px] shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Generate Report</h3>

        {/* Patient Name */}
        <input
          type="text"
          placeholder="Patient Name"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setData({ ...data, patientName: e.target.value })
          }
        />

        {/* Test Name */}
        <input
          type="text"
          placeholder="Test Name"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setData({ ...data, testName: e.target.value })
          }
        />

        {/* Verified By */}
        <input
          type="text"
          placeholder="Verified By"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setData({ ...data, verifiedBy: e.target.value })
          }
        />

        {/* Doctor Notes */}
        <textarea
          placeholder="Doctor Notes"
          className="w-full border p-2 rounded mb-3"
          rows="3"
          onChange={(e) =>
            setData({ ...data, doctorNotes: e.target.value })
          }
        />

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <button className="px-4 py-2" onClick={onClose}>
            Cancel
          </button>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={submit}
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}
