import React, { useEffect, useState } from "react";
import { registerSample, updateSample } from "../api/sampleApi";
import { getPatients } from "../../patient/api/patientApi";
import { doctorAPI } from "../../../utils/api";

export default function RegisterSampleModal({
  onClose,
  onSuccess,
  initialData,
  mode = "add", // add | edit | view
}) {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const readOnly = mode === "view";

  const [form, setForm] = useState({
    patientName: "",
    patientCode: "",
    testRequestId: "",
    testName: "",
    sampleType: "Blood",
    doctorName: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsRes, doctorsRes] = await Promise.all([
          getPatients(),
          doctorAPI.getAll(),
        ]);
        setPatients(patientsRes.data || []);
        setDoctors(doctorsRes.data || doctorsRes || []);
      } catch (error) {
        console.error("Failed to fetch dropdown data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (initialData) {
      setForm({
        patientName: initialData.patientName || "",
        patientCode: initialData.patientCode || "",
        testRequestId: initialData.testRequestId || "",
        testName: initialData.testName || "",
        sampleType: initialData.sampleType || "Blood",
        doctorName: initialData.doctorName || "",
      });
    }
  }, [initialData]);

  const handlePatientChange = (e) => {
    const name = e.target.value;
    const selectedPatient = patients.find(p => p.name === name);
    setForm({ 
      ...form, 
      patientName: name,
      patientCode: selectedPatient?.patientCode || "" 
    });
  };

  const onSubmit = async () => {
    if (mode === "view") return onClose();

    try {
      if (mode === "edit") {
        await updateSample(initialData.sampleId, form);
      } else {
        await registerSample(form);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to save sample registration:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-[450px]">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          {mode === "view"
            ? "View Sample Record"
            : mode === "edit"
            ? "Edit Sample Record"
            : "Register New Sample"}
        </h2>

        {/* Patient Selection */}
        <div className="flex gap-3 mb-3">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
            <select
              disabled={readOnly || loading}
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.patientName}
              onChange={handlePatientChange}
            >
              <option value="">{loading ? "Loading..." : "-- Select Patient --"}</option>
              {patients.map((p) => (
                <option key={p.patientId} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient Code</label>
            <input
              readOnly
              className="w-full border p-2 rounded bg-gray-50 text-gray-500 outline-none"
              value={form.patientCode || "-"}
            />
          </div>
        </div>

        {/* Test ID */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Test Request ID</label>
          <input
            disabled={readOnly}
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. TR-1001"
            value={form.testRequestId}
            onChange={(e) => setForm({ ...form, testRequestId: e.target.value })}
          />
        </div>

        {/* Doctor Selection */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Referring Doctor</label>
          <select
            disabled={readOnly || loading}
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.doctorName}
            onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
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
            disabled={readOnly}
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. Blood Sugar, CBC"
            value={form.testName}
            onChange={(e) => setForm({ ...form, testName: e.target.value })}
          />
        </div>

        {/* Sample Type */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Sample Type</label>
          <select
            disabled={readOnly}
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.sampleType}
            onChange={(e) => setForm({ ...form, sampleType: e.target.value })}
          >
            <option>Blood</option>
            <option>Urine</option>
            <option>Stool</option>
            <option>Sputum</option>
            <option>Swab</option>
          </select>
        </div>

        <div className="flex justify-end gap-3">
          <button 
            className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" 
            onClick={onClose}
          >
            {mode === "view" ? "Close" : "Cancel"}
          </button>

          {mode !== "view" && (
            <button
              disabled={loading}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:bg-blue-300"
              onClick={onSubmit}
            >
              {mode === "edit" ? "Update Record" : "Register Sample"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
