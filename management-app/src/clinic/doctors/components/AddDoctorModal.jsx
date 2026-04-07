// /doctors/components/AddDoctorModal.jsx
import React, { useState } from "react";

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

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
    weekly_schedule: {
      monday: [],
      tuesday: [],
      wednesday: [],
      thursday: [],
      friday: [],
      saturday: [],
      sunday: [],
    },
  });

  const update = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const addSlot = (day) => {
    setForm((s) => ({
      ...s,
      weekly_schedule: {
        ...s.weekly_schedule,
        [day]: [...s.weekly_schedule[day], ""],
      },
    }));
  };

  const updateSlot = (day, idx, value) => {
    const slots = [...form.weekly_schedule[day]];
    slots[idx] = value;
    setForm((s) => ({
      ...s,
      weekly_schedule: { ...s.weekly_schedule, [day]: slots },
    }));
  };

  const removeSlot = (day, idx) => {
    const slots = form.weekly_schedule[day].filter((_, i) => i !== idx);
    setForm((s) => ({
      ...s,
      weekly_schedule: { ...s.weekly_schedule, [day]: slots },
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.first_name) return alert("First name is required");

    const payload = {
      ...form,
      experienceYears: Number(form.experienceYears || 0),
      consultationFee: Number(form.consultationFee || 0),
      rating: Number(form.rating || 4.5),
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto">
      <form
        onSubmit={submit}
        className="bg-white rounded-lg w-full max-w-3xl p-6"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Add Doctor</h3>
          <button onClick={onClose} type="button" className="text-gray-500">
            Close
          </button>
        </div>

        {/* BASIC DETAILS */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <input value={form.first_name} onChange={(e)=>update("first_name", e.target.value)} placeholder="First name" className="border p-2 rounded" required />
          <input value={form.last_name} onChange={(e)=>update("last_name", e.target.value)} placeholder="Last name" className="border p-2 rounded" />
          <input value={form.title} onChange={(e)=>update("title", e.target.value)} placeholder="Title" className="border p-2 rounded" />
          <input value={form.department} onChange={(e)=>update("department", e.target.value)} placeholder="Department" className="border p-2 rounded" />
          <input value={form.specialty} onChange={(e)=>update("specialty", e.target.value)} placeholder="Specialty" className="border p-2 rounded" />
          <input value={form.qualification} onChange={(e)=>update("qualification", e.target.value)} placeholder="Qualification" className="border p-2 rounded" />
          <input type="number" value={form.experienceYears} onChange={(e)=>update("experienceYears", e.target.value)} placeholder="Experience years" className="border p-2 rounded" />
          <input value={form.contact_number} onChange={(e)=>update("contact_number", e.target.value)} placeholder="Contact number" className="border p-2 rounded" />
          <input type="number" value={form.consultationFee} onChange={(e)=>update("consultationFee", e.target.value)} placeholder="Consultation fee" className="border p-2 rounded" />
          <input type="number" step="0.1" value={form.rating} onChange={(e)=>update("rating", e.target.value)} placeholder="Rating" className="border p-2 rounded" />
        </div>

        {/* WEEKLY SCHEDULE */}
        <h4 className="font-semibold mb-2">Weekly Schedule</h4>

        <div className="grid grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2">
          {DAYS.map((day) => (
            <div key={day} className="border rounded p-2">
              <div className="flex justify-between items-center mb-1">
                <span className="capitalize font-medium">{day}</span>
                <button
                  type="button"
                  onClick={() => addSlot(day)}
                  className="text-xs text-indigo-600"
                >
                  + Add slot
                </button>
              </div>

              {form.weekly_schedule[day].map((slot, idx) => (
                <div key={idx} className="flex gap-2 mb-1">
                  <input
                    value={slot}
                    onChange={(e) => updateSlot(day, idx, e.target.value)}
                    placeholder="e.g. 10:00 AM - 12:00 PM"
                    className="border p-1 rounded w-full text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeSlot(day, idx)}
                    className="text-red-500 text-xs"
                  >
                    ✕
                  </button>
                </div>
              ))}

              {form.weekly_schedule[day].length === 0 && (
                <p className="text-xs text-gray-400">No slots</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
