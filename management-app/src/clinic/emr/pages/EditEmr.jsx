// src/clinic/emr/pages/EditEmr.jsx
import React, { useEffect, useState } from "react";
import Modal from "../components/Modal";
import { getEmrById, updateEmr } from "../api/emrApi";

export default function EditEmr({ id, open = true, onClose, onSaved }) {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    getEmrById(id)
      .then(res => {
        const data = res.data ?? res;
        if (data.visitDate && typeof data.visitDate !== "string") {
          data.visitDate = new Date(data.visitDate).toISOString().split("T")[0];
        }
        setForm(data);
      })
      .catch(err => console.error("load failed", err));
  }, [id]);

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    if (!form) return;
    setLoading(true);
    try {
      await updateEmr(id, {
        ...form,
        bpSystolic: form.bpSystolic || null,
        bpDiastolic: form.bpDiastolic || null,
        pulse: form.pulse || null,
        temperature: form.temperature || null,
        oxygenSaturation: form.oxygenSaturation || null,
      });
      onSaved && onSaved();
      onClose && onClose();
    } catch (err) {
      console.error("update failed", err);
      alert(err?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!open || !form) return null;

  return (
    <Modal open={open} onClose={onClose} panelWidth="w-[760px]" glass>
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          ✏️ Edit EMR
        </h2>
        <p className="text-sm text-gray-500">
          Update patient medical record details
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={save}
        className="
          rounded-2xl p-6
          bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50
          border shadow-inner
          space-y-4
        "
      >
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <input
            name="patientName"
            value={form.patientName || ""}
            onChange={handle}
            placeholder="Patient Name"
            className="input-style"
            required
          />
          <input
            name="doctorName"
            value={form.doctorName || ""}
            onChange={handle}
            placeholder="Doctor Name"
            className="input-style"
            required
          />
        </div>

        {/* Visit Info */}
        <div className="grid grid-cols-3 gap-4">
          <input
            name="visitDate"
            type="date"
            value={form.visitDate || ""}
            onChange={handle}
            className="input-style"
            required
          />
          <input
            name="followUp"
            placeholder="Follow-Up Date"
            value={form.followUp || ""}
            onChange={handle}
            className="input-style"
          />
          <input
            name="diagnosis"
            placeholder="Diagnosis"
            value={form.diagnosis || ""}
            onChange={handle}
            className="input-style"
          />
        </div>

        {/* Text Areas */}
        <textarea
          name="chiefComplaint"
          value={form.chiefComplaint || ""}
          onChange={handle}
          placeholder="Chief Complaint"
          rows="3"
          className="input-style"
        />

        <textarea
          name="treatment"
          value={form.treatment || ""}
          onChange={handle}
          placeholder="Treatment"
          rows="3"
          className="input-style"
        />

        {/* Vitals */}
        <div>
          <h4 className="font-semibold text-gray-700 mb-2">
            🩺 Vitals
          </h4>
          <div className="grid grid-cols-5 gap-3">
            <input name="bpSystolic" value={form.bpSystolic ?? ""} onChange={handle} placeholder="BP Sys" className="input-style" />
            <input name="bpDiastolic" value={form.bpDiastolic ?? ""} onChange={handle} placeholder="BP Dia" className="input-style" />
            <input name="pulse" value={form.pulse ?? ""} onChange={handle} placeholder="Pulse" className="input-style" />
            <input name="temperature" value={form.temperature ?? ""} onChange={handle} placeholder="Temp °C" className="input-style" />
            <input name="oxygenSaturation" value={form.oxygenSaturation ?? ""} onChange={handle} placeholder="SpO₂ %" className="input-style" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="
              px-5 py-2 rounded-lg
              bg-gradient-to-r from-sky-500 to-blue-600
              hover:from-sky-600 hover:to-blue-700
              text-white font-semibold
              shadow transition
            "
          >
            {loading ? "Updating..." : "Update EMR"}
          </button>
        </div>
      </form>

      {/* Input Styles */}
      <style>
        {`
          .input-style {
            width: 100%;
            padding: 12px;
            border-radius: 12px;
            border: 1px solid rgba(105, 116, 214, 0.1);
            background: rgba(255,255,255,0.9);
            outline: none;
            font-size: 14px;
          }

          .input-style:focus {
            border-color: #38bdf8;
            box-shadow: 0 0 0 2px rgba(56,189,248,0.25);
          }
        `}
      </style>
    </Modal>
  );
}
