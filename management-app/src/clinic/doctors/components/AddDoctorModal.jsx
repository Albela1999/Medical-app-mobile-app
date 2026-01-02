// /doctors/components/AddDoctorModal.jsx
import React, { useState } from "react";

export default function AddDoctorModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    department: "",
    title: "",
    specialty: "",
    qualification: "",
    experienceYears: "",
    consultationFee: "",
    contact_number: "",
    rating: "",
    weekly_schedule: {}
  });

  const update = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    // basic validation
    if (!form.first_name) return alert("First name required");
    // convert numeric fields
    const payload = {
      ...form,
      experienceYears: form.experienceYears ? Number(form.experienceYears) : undefined,
      consultationFee: form.consultationFee ? Number(form.consultationFee) : undefined,
      rating: form.rating ? Number(form.rating) : undefined,
    };
    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form onSubmit={submit} className="bg-white rounded-lg w-full max-w-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Add Doctor</h3>
          <button type="button" onClick={onClose} className="text-gray-500">Close</button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input value={form.first_name} onChange={(e)=>update("first_name", e.target.value)} placeholder="First name" className="border p-2 rounded" />
          <input value={form.last_name} onChange={(e)=>update("last_name", e.target.value)} placeholder="Last name" className="border p-2 rounded" />
          <input value={form.title} onChange={(e)=>update("title", e.target.value)} placeholder="Title (e.g. General Physician)" className="border p-2 rounded" />
          <input value={form.department} onChange={(e)=>update("department", e.target.value)} placeholder="Department" className="border p-2 rounded" />
          <input value={form.qualification} onChange={(e)=>update("qualification", e.target.value)} placeholder="Qualification" className="border p-2 rounded" />
          <input value={form.experienceYears} onChange={(e)=>update("experienceYears", e.target.value)} placeholder="Experience years" className="border p-2 rounded" />
          <input value={form.contact_number} onChange={(e)=>update("contact_number", e.target.value)} placeholder="Contact number" className="border p-2 rounded" />
          <input value={form.consultationFee} onChange={(e)=>update("consultationFee", e.target.value)} placeholder="Consultation fee" className="border p-2 rounded" />
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  );
}
