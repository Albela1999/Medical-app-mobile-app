// src/clinic/emr/pages/AddEmr.jsx
import React, { useState } from "react";
import Modal from "../components/Modal";
import { createEmr } from "../api/emrApi";

export default function AddEmr({ open, onClose, onSaved }) {
  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    visitDate: "",
    chiefComplaint: "",
    diagnosis: "",
    treatment: "",
    followUp: "",
    bpSystolic: "",
    bpDiastolic: "",
    pulse: "",
    temperature: "",
    oxygenSaturation: "",
  });

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    try {
      await createEmr(form);
      onSaved && onSaved();
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Modal open={open} onClose={onClose} panelWidth="w-[700px]" glass={true}>
      <h2 className="text-2xl font-semibold mb-6 text-gray-900">Add EMR Record</h2>

      <form onSubmit={save} className="space-y-5">
        {/* Row 1 */}
        <div className="grid grid-cols-2 gap-4">
          <input className="input-box" name="patientName" required placeholder="Patient Name" onChange={handle} />
          <input className="input-box" name="doctorName" required placeholder="Doctor Name" onChange={handle} />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-3 gap-4">
          <input type="date" className="input-box" name="visitDate" required onChange={handle} />
          <input className="input-box" name="diagnosis" placeholder="Diagnosis" onChange={handle} />
          <input className="input-box" name="followUp" placeholder="Follow-Up" onChange={handle} />
        </div>

        <textarea className="input-area" name="chiefComplaint" rows="2" placeholder="Chief Complaint" onChange={handle} />

        <textarea className="input-area" name="treatment" rows="3" placeholder="Treatment Plan" onChange={handle} />

        {/* Vitals */}
        <div>
          <h3 className="text-md font-semibold mb-2">Vitals</h3>
          <div className="grid grid-cols-5 gap-3">
            <input className="input-box" name="bpSystolic" placeholder="BP Sys" onChange={handle} />
            <input className="input-box" name="bpDiastolic" placeholder="BP Dia" onChange={handle} />
            <input className="input-box" name="pulse" placeholder="Pulse" onChange={handle} />
            <input className="input-box" name="temperature" placeholder="Temp °C" onChange={handle} />
            <input className="input-box" name="oxygenSaturation" placeholder="SpO₂ %" onChange={handle} />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" className="btn-primary">Save</button>
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
