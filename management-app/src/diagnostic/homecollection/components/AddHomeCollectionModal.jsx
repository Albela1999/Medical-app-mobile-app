import { useState, useEffect } from "react";
import { getPatients } from "../../patient/api/patientApi";
import { doctorAPI } from "../../../utils/api";

export default function AddHomeCollectionModal({
  onClose,
  onCreate,
  onSuccess,
}) {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    patientName: "",
    patientCode: "",
    testRequestId: "",
    patientPhone: "",
    patientAddress: "",
    testNames: "",
    preferredDate: "",
    preferredTimeSlot: "",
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
      } catch (err) {
        console.error("Failed to fetch dropdown data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePatientChange = (e) => {
    const name = e.target.value;
    const selectedPatient = patients.find(p => p.name === name);
    setForm({ 
      ...form, 
      patientName: name,
      patientCode: selectedPatient?.patientCode || "",
      patientPhone: selectedPatient?.phone || form.patientPhone 
    });
  };

  const submit = async () => {
    if (
      !form.patientName ||
      !form.patientPhone ||
      !form.patientAddress ||
      !form.testNames ||
      !form.preferredDate
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await onCreate({
        ...form,
        status: "REQUESTED", // ✅ default status
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error("Home Collection Create Error:", err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[480px] rounded-xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold mb-4 text-gray-800">
          New Home Collection Request
        </h3>

        {/* Patient Preference */}
        <div className="flex gap-3 mb-3">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Registered Patient</label>
            <select
              name="patientName"
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.patientName}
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
          <div className="w-1/3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient Code</label>
            <input
              readOnly
              className="w-full border p-2 rounded bg-gray-50 text-gray-500 outline-none"
              value={form.patientCode || "-"}
            />
          </div>
        </div>

        {/* Test ID & Phone */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Test Request ID</label>
            <input
              name="testRequestId"
              placeholder="e.g. TR-1001"
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.testRequestId}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient Phone *</label>
            <input
              name="patientPhone"
              placeholder="e.g. +91 9876543210"
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.patientPhone}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Doctor Selection */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Referring Doctor</label>
          <select
            name="doctorName"
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.doctorName}
            onChange={handleChange}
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

        {/* Address */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Collection Address *</label>
          <textarea
            name="patientAddress"
            placeholder="Full Address (Flat/House No, Area, Landmark, City) *"
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            rows={2}
            value={form.patientAddress}
            onChange={handleChange}
          />
        </div>

        {/* Tests */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Tests to be Collected *</label>
          <input
            name="testNames"
            placeholder="e.g. CBC, FBS, Thyroid Profile"
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.testNames}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Preferred Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
            <input
              type="date"
              name="preferredDate"
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.preferredDate}
              onChange={handleChange}
            />
          </div>
          {/* Time Slot */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time Slot</label>
            <input
              name="preferredTimeSlot"
              placeholder="e.g. 7-9 AM"
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.preferredTimeSlot}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:bg-blue-300"
          >
            {loading ? "Processing..." : "Save Request"}
          </button>
        </div>
      </div>
    </div>
  );
}
