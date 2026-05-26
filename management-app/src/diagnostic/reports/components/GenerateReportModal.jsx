import React, { useState, useEffect } from "react";
import { createReport } from "../api/reportApi";
import { getPatients } from "../../patient/api/patientApi";
import { doctorAPI } from "../../../utils/api";

export default function GenerateReportModal({ onClose, onSuccess }) {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState({
    patientName: "",
    patientCode: "",
    testRequestId: "",
    testName: "",
    doctorName: "",
    verifiedBy: "",
    doctorNotes: ""
  });

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const [patientsRes, doctorsRes] = await Promise.all([
          getPatients(),
          doctorAPI.getAll(),
        ]);
        setPatients(patientsRes.data || []);
        setDoctors(doctorsRes.data || doctorsRes || []);
      } catch (err) {
        console.error("Failed to fetch dropdown data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDropdowns();
  }, []);

  const handlePatientChange = (e) => {
    const name = e.target.value;
    const selectedPatient = patients.find(p => p.name === name);
    setData({ 
      ...data, 
      patientName: name,
      patientCode: selectedPatient?.patientCode || "" 
    });
  };

  const submit = async () => {
    try {
      if (!data.patientName || !data.testName) {
        alert("Please select a patient and enter a test name.");
        return;
      }
      await createReport(data);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Report Create Error:", err);
      alert("Something went wrong while creating the report.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[450px] shadow-2xl">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Generate Report</h3>

        {/* Patient Preference */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Patient</label>
          <select
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.patientName}
            onChange={handlePatientChange}
            disabled={loading}
          >
            <option value="">{loading ? "Loading..." : "-- Select Patient --"}</option>
            {patients.map((p) => (
              <option key={p.patientId} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* Doctor Reference */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Referring Doctor</label>
          <select
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.doctorName}
            onChange={(e) => setData({ ...data, doctorName: e.target.value })}
            disabled={loading}
          >
             <option value="">{loading ? "Loading..." : "-- Select Doctor --"}</option>
             {Array.isArray(doctors) && doctors.map((d) => (
                <option key={d.doctorId || d.id} value={`${d.firstName} ${d.lastName}`}>
                  Dr. {d.firstName} {d.lastName}
                </option>
             ))}
             <option value="Self / Walk-in">Self / Walk-in</option>
          </select>
        </div>

        {/* Test Name */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Test Name</label>
          <input
            type="text"
            placeholder="e.g. CBC, MRI Brain"
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.testName}
            onChange={(e) =>
              setData({ ...data, testName: e.target.value })
            }
          />
        </div>

        {/* Verified By */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Verified By (Pathologist)</label>
          <input
            type="text"
            placeholder="Name of verifier"
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.verifiedBy}
            onChange={(e) =>
              setData({ ...data, verifiedBy: e.target.value })
            }
          />
        </div>

        {/* Doctor Notes */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Doctor's Notes / Interpretation</label>
          <textarea
            placeholder="Add interpretation or clinical notes..."
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            rows="2"
            value={data.doctorNotes}
            onChange={(e) =>
              setData({ ...data, doctorNotes: e.target.value })
            }
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <button 
            className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" 
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:bg-blue-300"
            onClick={submit}
          >
            {loading ? "Generating..." : "Generate Report"}
          </button>
        </div>
      </div>
    </div>
  );
}
