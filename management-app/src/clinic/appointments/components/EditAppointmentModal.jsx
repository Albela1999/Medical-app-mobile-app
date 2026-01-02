import React, { useState } from "react";

export default function EditAppointmentModal({ data, onClose, onSave }) {
  const [form, setForm] = useState({ ...data });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center">
      <div className="bg-white w-[420px] p-6 rounded-xl shadow-xl animate-scale">

        <h2 className="text-lg font-semibold mb-4">Edit Appointment</h2>

        <div className="space-y-3">

          <Input label="Patient ID" name="patientId" value={form.patientId} onChange={handle} />
          <Input label="Doctor ID" name="doctorId" value={form.doctorId} onChange={handle} />

          <Input type="date" label="Date" name="appointmentDate" value={form.appointmentDate} onChange={handle} />

          <Input type="time" label="Time" name="appointmentTime" value={form.appointmentTime} onChange={handle} />

          <Input label="Department" name="department" value={form.department} onChange={handle} />

          <Input label="Payment Mode" name="paymentMode" value={form.paymentMode} onChange={handle} />

          <Input label="Fees" type="number" name="fees" value={form.fees} onChange={handle} />

        </div>

        <div className="flex justify-end space-x-3 mt-5">
          <button className="px-4 py-2 bg-gray-200 rounded-lg" onClick={onClose}>
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            onClick={() => onSave(form)}
          >
            Update
          </button>
        </div>

      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-600 mb-1">{label}</label>
      <input
        {...props}
        className="border p-2 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>
  );
}
