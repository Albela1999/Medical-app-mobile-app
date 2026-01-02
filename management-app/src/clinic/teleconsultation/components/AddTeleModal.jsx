import React, { useState } from "react";

export default function AddTeleModal({ patients, doctors, onSubmit, onClose }) {
  const [form, setForm] = useState({
    patientUuid: "",
    doctorUuid: "",
    sessionType: "Video",
    sessionFee: "",
    sessionStartTime: "",
    notes: "",
  });

  const fixDate = (value) => {
    if (!value) return null;
    return new Date(value).toISOString();
  };

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    if (!form.patientUuid || !form.doctorUuid || !form.sessionStartTime) {
      alert("Please fill all required fields");
      return;
    }

    const payload = {
      patientUuid: form.patientUuid,
      doctorUuid: form.doctorUuid,
      sessionType: form.sessionType,
      status: "Scheduled", // 🔥 FIXED — REQUIRED BY DB
      sessionFee: Number(form.sessionFee || 0),
      sessionStartTime: fixDate(form.sessionStartTime),
      notes: form.notes || "",
    };

    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 w-96 rounded-xl shadow">

        <h2 className="text-lg font-semibold mb-4">Schedule Session</h2>

        {/* Patient */}
        <label className="text-sm font-medium">Patient</label>
        <select
          name="patientUuid"
          className="w-full border p-2 rounded mb-3"
          value={form.patientUuid}
          onChange={update}
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.patient_uuid} value={p.patient_uuid}>
              {p.first_name} {p.last_name}
            </option>
          ))}
        </select>

        {/* Doctor */}
        <label className="text-sm font-medium">Doctor</label>
        <select
          name="doctorUuid"
          className="w-full border p-2 rounded mb-3"
          value={form.doctorUuid}
          onChange={update}
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d.doctor_uuid} value={d.doctor_uuid}>
              {d.first_name} {d.last_name}
            </option>
          ))}
        </select>

        {/* Type */}
        <label className="text-sm font-medium">Session Type</label>
        <select
          name="sessionType"
          className="w-full border p-2 rounded mb-3"
          value={form.sessionType}
          onChange={update}
        >
          <option value="Video">Video</option>
          <option value="Audio">Audio</option>
        </select>

        {/* Fee */}
        <label className="text-sm font-medium">Fee</label>
        <input
          name="sessionFee"
          type="number"
          className="w-full border p-2 rounded mb-3"
          value={form.sessionFee}
          onChange={update}
        />

        {/* Start Time */}
        <label className="text-sm font-medium">Start Time</label>
        <input
          name="sessionStartTime"
          type="datetime-local"
          className="w-full border p-2 rounded mb-3"
          value={form.sessionStartTime}
          onChange={update}
        />

        {/* Notes */}
        <label className="text-sm font-medium">Notes</label>
        <textarea
          name="notes"
          className="w-full border p-2 rounded mb-3"
          value={form.notes}
          onChange={update}
        />

        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 bg-gray-500 text-white rounded" onClick={onClose}>
            Cancel
          </button>

          <button className="px-4 py-2 bg-purple-600 text-white rounded" onClick={handleCreate}>
            Create
          </button>
        </div>

      </div>
    </div>
  );
}
